import { execFileSync } from 'node:child_process';
import dns from 'node:dns';
import http2 from 'node:http2';
import https from 'node:https';
import net from 'node:net';
import { createServer } from 'vite';

// Force IPv4-first DNS resolution and disable Node 22 Happy Eyeballs auto-selection
// so images.criterion.com requests never race unreachable IPv6 routes.
dns.setDefaultResultOrder('ipv4first');
net.setDefaultAutoSelectFamily(false);

const USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const ACCEPT_HEADER = 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8';
const CONCURRENCY = Math.max(1, Number(process.env.VERIFY_CONCURRENCY ?? 5));
const MAX_RETRIES = 3;
const TIMEOUT_MS = 15_000;
const INCLUDE_S3 = process.argv.includes('--include-s3');
const CHANGED_ONLY = process.argv.includes('--changed');

function getBaseRef() {
  const idx = process.argv.indexOf('--base');
  if (idx !== -1 && process.argv[idx + 1]) {
    return process.argv[idx + 1];
  }
  if (process.env.GITHUB_BASE_REF) {
    return `origin/${process.env.GITHUB_BASE_REF}`;
  }
  return 'HEAD';
}

const PRIMARY_CDN_RE =
  /^https:\/\/images\.criterion\.com\/.+\.(?:jpe?g|png|webp)$/i;
const S3_MIRROR_RE =
  /^https:\/\/s3\.amazonaws\.com\/criterion-production\/.+\.(?:jpe?g|png|webp)$/i;
const ANY_OFFICIAL_URL_GLOBAL_RE =
  /https:\/\/(?:images\.criterion\.com|s3\.amazonaws\.com\/criterion-production)\/[^"'\s)]+\.(?:jpe?g|png|webp)/gi;

function collectBaselineUrls(baseRef) {
  const baseline = new Set();
  const candidates = ['src/data/films.ts', 'src/data/celebrityLists.ts'];
  for (const relPath of candidates) {
    try {
      const content = execFileSync('git', ['show', `${baseRef}:${relPath}`], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
        maxBuffer: 20 * 1024 * 1024,
      });
      const matches = content.match(ANY_OFFICIAL_URL_GLOBAL_RE) ?? [];
      for (const m of matches) {
        baseline.add(m);
      }
    } catch {
      // File may not exist at baseRef (e.g. initial commit); skip gracefully
    }
  }
  return baseline;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function addUrl(urlSources, categoryCounts, category, url, sourceRef, pattern) {
  if (typeof url !== 'string' || !pattern.test(url)) {
    throw new Error(
      `Invalid image URL in ${sourceRef}: ${JSON.stringify(url)}`,
    );
  }
  categoryCounts[category] = (categoryCounts[category] ?? 0) + 1;
  const refs = urlSources.get(url);
  if (refs) {
    refs.push(sourceRef);
  } else {
    urlSources.set(url, [sourceRef]);
  }
}

function usesHttp1(hostname) {
  return (
    hostname === 's3.amazonaws.com' ||
    hostname.endsWith('.s3.amazonaws.com')
  );
}

class OriginH2Pool {
  constructor() {
    this.sessions = new Map();
    this.httpsAgent = new https.Agent({
      keepAlive: true,
      maxSockets: CONCURRENCY,
    });
  }

  getSession(origin) {
    const existing = this.sessions.get(origin);
    if (existing && !existing.closed && !existing.destroyed) {
      return existing;
    }

    const session = http2.connect(origin);
    session.on('error', () => {
      if (this.sessions.get(origin) === session) {
        this.sessions.delete(origin);
      }
    });
    session.on('close', () => {
      if (this.sessions.get(origin) === session) {
        this.sessions.delete(origin);
      }
    });
    session.on('goaway', () => {
      if (this.sessions.get(origin) === session) {
        this.sessions.delete(origin);
      }
    });

    this.sessions.set(origin, session);
    return session;
  }

  requestHttp1(parsed, method) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const req = https.request(
        {
          protocol: parsed.protocol,
          hostname: parsed.hostname,
          port: parsed.port || 443,
          path: `${parsed.pathname}${parsed.search}`,
          method,
          family: 4,
          agent: this.httpsAgent,
          headers: {
            'user-agent': USER_AGENT,
            accept: ACCEPT_HEADER,
          },
        },
        (res) => {
          if (settled) {
            res.destroy();
            return;
          }
          settled = true;
          clearTimeout(timer);
          const status = Number(res.statusCode ?? 0);
          const contentType = String(res.headers['content-type'] ?? '');
          // Abort remaining body bytes immediately on GET fallback after headers arrive
          if (method === 'GET') {
            res.destroy();
          } else {
            res.resume();
          }
          resolve({ status, contentType });
        },
      );

      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          const timeoutErr = new Error(`Timeout after ${TIMEOUT_MS}ms`);
          req.destroy(timeoutErr);
          reject(timeoutErr);
        }
      }, TIMEOUT_MS);

      req.on('error', (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(err);
        }
      });

      req.end();
    });
  }

  request(urlString, method) {
    const parsed = new URL(urlString);
    if (usesHttp1(parsed.hostname)) {
      return this.requestHttp1(parsed, method);
    }

    const session = this.getSession(parsed.origin);

    return new Promise((resolve, reject) => {
      let settled = false;
      const req = session.request({
        ':method': method,
        ':path': `${parsed.pathname}${parsed.search}`,
        'user-agent': USER_AGENT,
        accept: ACCEPT_HEADER,
      });

      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          req.close(http2.constants.NGHTTP2_CANCEL);
          reject(new Error(`Timeout after ${TIMEOUT_MS}ms`));
        }
      }, TIMEOUT_MS);

      req.on('response', (headers) => {
        if (settled) {
          return;
        }
        settled = true;
        clearTimeout(timer);
        const status = Number(headers[':status'] ?? 0);
        const contentType = String(headers['content-type'] ?? '');
        // Cancel remaining body bytes immediately on GET fallback after headers arrive
        if (method === 'GET') {
          req.close(http2.constants.NGHTTP2_NO_ERROR);
        } else {
          req.resume();
        }
        resolve({ status, contentType });
      });

      req.on('error', (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(err);
        }
      });

      req.end();
    });
  }

  closeAll() {
    for (const session of this.sessions.values()) {
      if (!session.closed && !session.destroyed) {
        session.close();
      }
    }
    this.sessions.clear();
    this.httpsAgent.destroy();
  }
}

async function probeOnce(pool, url) {
  let { status, contentType } = await pool.request(url, 'HEAD');

  // Fall back to GET if HEAD is disallowed or omits content-type
  if (
    status === 405 ||
    status === 501 ||
    status === 403 ||
    (status === 200 && !contentType)
  ) {
    ({ status, contentType } = await pool.request(url, 'GET'));
  }

  const okStatus = status === 200;
  const okType = contentType.toLowerCase().startsWith('image/');

  return {
    ok: okStatus && okType,
    status,
    contentType,
    retryable: status === 429 || status >= 500,
  };
}

async function verifyUrl(pool, url) {
  let lastError = null;
  let lastResult = null;

  for (let attempt = 1; attempt <= MAX_RETRIES + 1; attempt += 1) {
    try {
      const result = await probeOnce(pool, url);
      if (result.ok) {
        return {
          url,
          ok: true,
          status: result.status,
          contentType: result.contentType,
        };
      }
      lastResult = result;
      if (!result.retryable || attempt > MAX_RETRIES) {
        return {
          url,
          ok: false,
          status: result.status,
          contentType: result.contentType,
          error: `HTTP ${result.status} (content-type: ${result.contentType || 'missing'})`,
        };
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt > MAX_RETRIES) {
        return {
          url,
          ok: false,
          status: 0,
          contentType: '',
          error: lastError,
        };
      }
    }

    await sleep(400 * attempt);
  }

  return {
    url,
    ok: false,
    status: lastResult?.status ?? 0,
    contentType: lastResult?.contentType ?? '',
    error: lastError ?? 'Unknown verification error',
  };
}

async function loadLiveCatalog() {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
  });

  try {
    const mod = await server.ssrLoadModule('/src/data/index.ts');
    return mod.CATALOG;
  } finally {
    await server.close();
  }
}

async function main() {
  const startedAt = Date.now();
  const catalog = await loadLiveCatalog();

  if (
    !catalog ||
    !Array.isArray(catalog.lists) ||
    catalog.lists.length === 0 ||
    !catalog.filmsById ||
    Object.keys(catalog.filmsById).length === 0
  ) {
    throw new Error('Compiled CATALOG is empty or malformed.');
  }

  const urlSources = new Map();
  const categoryCounts = {
    posterUrl: 0,
    posterMediumUrl: 0,
    posterSmallUrl: 0,
    portraitUrl: 0,
    supportStillUrl: 0,
  };

  for (const film of Object.values(catalog.filmsById)) {
    addUrl(
      urlSources,
      categoryCounts,
      'posterUrl',
      film.posterUrl,
      `${film.id}.posterUrl`,
      PRIMARY_CDN_RE,
    );
    addUrl(
      urlSources,
      categoryCounts,
      'posterMediumUrl',
      film.posterMediumUrl,
      `${film.id}.posterMediumUrl`,
      PRIMARY_CDN_RE,
    );
    addUrl(
      urlSources,
      categoryCounts,
      'posterSmallUrl',
      film.posterSmallUrl,
      `${film.id}.posterSmallUrl`,
      PRIMARY_CDN_RE,
    );

    if (film.supportStillUrl) {
      addUrl(
        urlSources,
        categoryCounts,
        'supportStillUrl',
        film.supportStillUrl,
        `${film.id}.supportStillUrl`,
        PRIMARY_CDN_RE,
      );
    }

    if (INCLUDE_S3) {
      addUrl(
        urlSources,
        categoryCounts,
        'posterFallbackS3Url',
        film.posterFallbackS3Url,
        `${film.id}.posterFallbackS3Url`,
        S3_MIRROR_RE,
      );
    }
  }

  for (const list of catalog.lists) {
    addUrl(
      urlSources,
      categoryCounts,
      'portraitUrl',
      list.portraitUrl,
      `${list.id}.portraitUrl`,
      PRIMARY_CDN_RE,
    );

    if (INCLUDE_S3) {
      addUrl(
        urlSources,
        categoryCounts,
        'portraitFallbackS3Url',
        list.portraitFallbackS3Url,
        `${list.id}.portraitFallbackS3Url`,
        S3_MIRROR_RE,
      );
    }
  }

  let urls = Array.from(urlSources.keys());
  const totalCatalogUrls = urls.length;

  if (CHANGED_ONLY) {
    const baseRef = getBaseRef();
    const baselineUrls = collectBaselineUrls(baseRef);
    urls = urls.filter((u) => !baselineUrls.has(u));
    console.log(
      `[verify:assets] Incremental mode (--changed vs ${baseRef}): ${urls.length} new/changed of ${totalCatalogUrls} total URLs.`,
    );
    if (urls.length === 0) {
      console.log(
        `[verify:assets] PASS: 0 new/changed official image URLs to verify.`,
      );
      return;
    }
  }

  const fieldTotalsParts = [
    `posterUrl=${categoryCounts.posterUrl}`,
    `posterMediumUrl=${categoryCounts.posterMediumUrl}`,
    `posterSmallUrl=${categoryCounts.posterSmallUrl}`,
    `portraitUrl=${categoryCounts.portraitUrl}`,
    `supportStillUrl=${categoryCounts.supportStillUrl}`,
  ];
  if (INCLUDE_S3) {
    fieldTotalsParts.push(
      `posterFallbackS3Url=${categoryCounts.posterFallbackS3Url ?? 0}`,
      `portraitFallbackS3Url=${categoryCounts.portraitFallbackS3Url ?? 0}`,
    );
  }
  const transportLabel = INCLUDE_S3
    ? 'HTTP/2 (CDN) + HTTP/1.1 (S3) IPv4'
    : 'HTTP/2 IPv4';

  console.log(
    `[verify:assets] Loaded live CATALOG: ${catalog.lists.length} lists, ${Object.keys(catalog.filmsById).length} unique editions.`,
  );
  console.log(`[verify:assets] Field totals: ${fieldTotalsParts.join(', ')}`);
  console.log(
    `[verify:assets] Verifying ${urls.length} unique official image URLs over ${transportLabel} (concurrency=${CONCURRENCY}, maxRetries=${MAX_RETRIES})...`,
  );

  const pool = new OriginH2Pool();
  let nextIndex = 0;
  let completed = 0;
  const failures = [];

  try {
    async function worker() {
      while (true) {
        const idx = nextIndex;
        nextIndex += 1;
        if (idx >= urls.length) {
          return;
        }

        const url = urls[idx];
        const result = await verifyUrl(pool, url);
        completed += 1;

        if (!result.ok) {
          failures.push({
            ...result,
            refs: urlSources.get(url) ?? [],
          });
        }

        if (completed % 100 === 0 || completed === urls.length) {
          console.log(
            `[verify:assets] Progress: ${completed}/${urls.length} checked (${failures.length} failed)`,
          );
        }
      }
    }

    await Promise.all(
      Array.from({ length: Math.min(CONCURRENCY, urls.length) }, () => worker()),
    );
  } finally {
    pool.closeAll();
  }

  const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(2);
  const passed = urls.length - failures.length;

  if (failures.length > 0) {
    console.error(
      `[verify:assets] FAIL: ${failures.length} of ${urls.length} URLs failed (${elapsedSec}s):`,
    );
    for (const fail of failures) {
      console.error(
        `  - ${fail.url}\n    error: ${fail.error}\n    refs: ${fail.refs.join(', ')}`,
      );
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `[verify:assets] PASS: ${passed}/${urls.length} verified HTTP 200 image/* in ${elapsedSec}s`,
  );
}

main().catch((err) => {
  console.error('[verify:assets] Fatal error:', err);
  process.exitCode = 1;
});
