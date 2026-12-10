import dns from 'node:dns';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dns.setDefaultResultOrder('ipv4first');
net.setDefaultAutoSelectFamily(false);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

export const CRITERION_YOUTUBE_CHANNEL_ID = 'UCAP57cF-FSjJKzzXg7ntPlQ';
export const CRITERION_YOUTUBE_FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CRITERION_YOUTUBE_CHANNEL_ID}`;

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const PICKS_HEADER_RE =
  /^(?:.+?(?:['’]s|’|')\s+(?:picks|films)|the\s+(?:picks|films)|picks|selections)\s*:$/i;

export function decodeXmlEntities(str) {
  return String(str)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    );
}

export function normalizeMatchKey(value) {
  return String(value ?? '')
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/·/g, ' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/gi, 'l')
    .replace(/œ/gi, 'oe')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/gi, ' ')
    .trim()
    .toLowerCase();
}

export function formatDateLabel(isoDate) {
  const m = String(isoDate).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return isoDate;
  const monthIdx = Number(m[2]) - 1;
  const day = Number(m[3]);
  return `${MONTHS_SHORT[monthIdx] ?? m[2]} ${day}, ${m[1]}`;
}

export function parsePickLine(rawLine) {
  const cleaned = rawLine
    .replace(/^[-•*]\s*/, '')
    .replace(/\*+\s*$/, '')
    .trim();
  if (!cleaned) return null;

  // Pattern 1: TITLE (Director, 1997)
  const withDirYear = cleaned.match(/^(.+?)\s*\(([^()]+?),\s*(\d{4}(?:[–-]\d{4})?)\)$/);
  if (withDirYear) {
    return {
      raw: cleaned,
      title: withDirYear[1].trim(),
      director: withDirYear[2].trim(),
      year: withDirYear[3].trim(),
    };
  }

  // Pattern 2: TITLE (2000)
  const withYearOnly = cleaned.match(/^(.+?)\s*\((\d{4}(?:[–-]\d{4})?)\)$/);
  if (withYearOnly) {
    return {
      raw: cleaned,
      title: withYearOnly[1].trim(),
      director: null,
      year: withYearOnly[2].trim(),
    };
  }

  // Pattern 3: Box set / Eclipse set title without parenthetical
  return {
    raw: cleaned,
    title: cleaned,
    director: null,
    year: null,
  };
}

export function parseClosetDescription(rawDescription) {
  const text = decodeXmlEntities(rawDescription)
    .replace(/\r\n/g, '\n')
    .replace(/\u00a0/g, ' ')
    .trim();

  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  // First editorial paragraph (skipping Subscribe line)
  let introNote = '';
  for (const para of paragraphs) {
    if (/^subscribe to criterion/i.test(para)) continue;
    if (PICKS_HEADER_RE.test(para.split('\n')[0].trim())) break;
    introNote = para.replace(/\s+/g, ' ').trim();
    break;
  }

  // Official Criterion collection URL if present
  const collectionMatch = text.match(
    /https:\/\/www\.criterion\.com\/shop\/collection\/(\d+)-([a-z0-9-]+)/i,
  );
  const officialListUrl = collectionMatch
    ? `https://www.criterion.com/shop/collection/${collectionMatch[1]}-${collectionMatch[2]}`
    : null;
  const criterionId = collectionMatch ? Number(collectionMatch[1]) : null;

  // Extract picks block
  const lines = text.split('\n');
  const picks = [];
  let inPicksBlock = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (!inPicksBlock) {
      if (PICKS_HEADER_RE.test(trimmed)) {
        inPicksBlock = true;
      }
      continue;
    }
    if (!trimmed) {
      break;
    }
    if (/^(?:shop the picks|watch |subscribe|\*watch)/i.test(trimmed)) {
      break;
    }
    const parsed = parsePickLine(trimmed);
    if (parsed) {
      picks.push(parsed);
    }
  }

  return {
    introNote,
    officialListUrl,
    criterionId,
    picks,
  };
}

export function extractCelebrityName(videoTitle) {
  const cleanTitle = decodeXmlEntities(videoTitle).trim();
  const match = cleanTitle.match(/^(.+?)(?:['’]s|’|')\s+(?:Mobile\s+)?Closet Picks$/i);
  if (match) {
    return match[1].trim();
  }
  return cleanTitle.replace(/\s*(?:Mobile\s+)?Closet Picks\s*$/i, '').trim();
}

export function splitCelebrityNames(displayName) {
  const parts = displayName
    .split(/\s*(?:&|\band\b|,)\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [displayName];
}

export function parseYouTubeAtomFeed(xml) {
  const entries = [];
  const matches = xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g);

  for (const match of matches) {
    const block = match[1];
    const videoId = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim() ?? '';
    const title = decodeXmlEntities(
      block.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() ?? '',
    );
    const link = block.match(/<link rel="alternate" href="([^"]+)"/)?.[1]?.trim() ?? '';
    const published = block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? '';
    const thumbnailUrl =
      block.match(/<media:thumbnail url="([^"]+)"/)?.[1]?.trim() ?? '';
    const description =
      block.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] ?? '';

    // Filter strictly to full-length Closet Picks episodes (exclude Shorts and trailers)
    if (!videoId || link.includes('/shorts/')) continue;
    if (!/closet picks/i.test(title)) continue;
    // Exclude "My Criterion Mobile Closet Picks" / promotional shorts or clips
    if (/^(?:my|our)\s+criterion\s+mobile\s+closet/i.test(title)) continue;

    const publishedAt = published.slice(0, 10);
    const publishedYear = Number(publishedAt.slice(0, 4));
    const celebrityName = extractCelebrityName(title);
    const parsedDesc = parseClosetDescription(description);

    entries.push({
      videoId,
      youtubeUrl: `https://www.youtube.com/watch?v=${videoId}`,
      title,
      celebrityName,
      celebrityNames: splitCelebrityNames(celebrityName),
      publishedAt,
      publishedYear,
      dateLabel: formatDateLabel(publishedAt),
      isMobileCloset: /mobile closet/i.test(title),
      thumbnailUrl,
      ...parsedDesc,
    });
  }

  return entries;
}

export function buildFilmMatcher(filmsById, aliases = {}) {
  const byExactTitle = new Map();
  const byTitleAndDirector = new Map();
  const byAlias = new Map();

  for (const [aliasKey, filmId] of Object.entries(aliases)) {
    if (filmsById[filmId]) {
      byAlias.set(normalizeMatchKey(aliasKey), filmId);
    }
  }

  for (const film of Object.values(filmsById)) {
    const normTitle = normalizeMatchKey(film.title);
    const normDir = normalizeMatchKey(film.director);

    if (!byExactTitle.has(normTitle)) {
      byExactTitle.set(normTitle, []);
    }
    byExactTitle.get(normTitle).push(film);

    byTitleAndDirector.set(`${normTitle}::${normDir}`, film.id);

    if (film.originalTitle) {
      const normOrig = normalizeMatchKey(film.originalTitle);
      if (!byExactTitle.has(normOrig)) {
        byExactTitle.set(normOrig, []);
      }
      byExactTitle.get(normOrig).push(film);
    }
  }

  return function matchPick(pick) {
    const normTitle = normalizeMatchKey(pick.title);
    const normDir = normalizeMatchKey(pick.director ?? '');

    if (byAlias.has(normTitle)) {
      return { filmId: byAlias.get(normTitle), matchType: 'alias' };
    }

    if (normDir && byTitleAndDirector.has(`${normTitle}::${normDir}`)) {
      return {
        filmId: byTitleAndDirector.get(`${normTitle}::${normDir}`),
        matchType: 'title+director',
      };
    }

    const candidates = byExactTitle.get(normTitle) ?? [];
    if (candidates.length === 1) {
      // Guard against same-title remakes when director & year both disagree
      const only = candidates[0];
      if (pick.year && only.year && String(only.year) !== String(pick.year)) {
        const dirOverlap =
          normDir &&
          normalizeMatchKey(only.director).includes(normDir.split(' ').pop() ?? '');
        if (!dirOverlap) {
          return { filmId: null, matchType: 'unmatched' };
        }
      }
      return { filmId: only.id, matchType: 'title' };
    }

    if (candidates.length > 1) {
      // Disambiguate by director last name or year
      const dirLast = normDir.split(' ').pop() ?? '';
      const matched = candidates.find(
        (c) =>
          (dirLast && normalizeMatchKey(c.director).includes(dirLast)) ||
          (pick.year && c.year && String(c.year) === String(pick.year)),
      );
      if (matched) {
        return { filmId: matched.id, matchType: 'disambiguated' };
      }
    }

    return { filmId: null, matchType: 'unmatched' };
  };
}

export function isAlreadyCataloged(entry, existingLists) {
  const normName = normalizeMatchKey(entry.celebrityName);
  return existingLists.some((list) => {
    if (entry.videoId && list.sourceFeedId === entry.videoId) return true;
    if (entry.youtubeUrl && list.youtubeUrl === entry.youtubeUrl) return true;
    if (entry.criterionId && list.listType === 'closet-picks' && list.criterionId === entry.criterionId) {
      return true;
    }
    if (
      list.listType === 'closet-picks' &&
      normalizeMatchKey(list.celebrityName) === normName &&
      list.publishedYear === entry.publishedYear
    ) {
      return true;
    }
    return false;
  });
}

export function slugify(text) {
  return normalizeMatchKey(text).replace(/\s+/g, '-');
}

export function buildDraftObject(entry, matchedPicks) {
  const id = entry.criterionId
    ? `closet-${entry.criterionId}`
    : `closet-draft-${slugify(entry.celebrityName)}-${entry.publishedYear}`;

  return {
    _draftStatus: {
      discoveredAt: new Date().toISOString().slice(0, 10),
      source: 'youtube-atom-feed',
      matchedFilmsCount: matchedPicks.filter((p) => p.filmId !== null).length,
      unmatchedFilmsCount: matchedPicks.filter((p) => p.filmId === null).length,
      missingFields: [
        ...(!entry.criterionId ? ['criterionId', 'officialListUrl'] : []),
        'celebrityNameZh',
        'role',
        'roleZh',
        'portraitUrl (official images.criterion.com URL)',
        ...matchedPicks
          .filter((p) => p.filmId === null)
          .map((p) => `film metadata + official posterUrl for "${p.raw}"`),
      ],
    },
    id,
    criterionId: entry.criterionId ?? 0,
    listType: 'closet-picks',
    ...(entry.isMobileCloset ? { isMobileCloset: true } : {}),
    celebrityName: entry.celebrityName,
    celebrityNames: entry.celebrityNames,
    celebrityNameZh: '',
    role: 'Director',
    roleZh: '导演',
    listTitle: entry.title,
    dateLabel: entry.dateLabel,
    publishedYear: entry.publishedYear,
    publishedAt: entry.publishedAt,
    addedAt: new Date().toISOString().slice(0, 10),
    portraitUrl: '',
    portraitFallbackS3Url: '',
    youtubeUrl: entry.youtubeUrl,
    sourceFeedId: entry.videoId,
    introNote: entry.introNote,
    officialListUrl:
      entry.officialListUrl ??
      `https://www.criterion.com/shop/collection/TODO-${slugify(entry.celebrityName)}-s-closet-picks`,
    picks: matchedPicks.map((p, idx) => ({
      order: idx + 1,
      filmId: p.filmId ?? `TODO_UNMATCHED:${p.raw}`,
    })),
  };
}

export function renderSyncReportMarkdown(discoveries, syncedAt) {
  const lines = [
    `# Criterion Closet Picks 自动巡检同步报告 (${syncedAt})`,
    '',
    `本次从 Criterion 官方 YouTube Atom Feed 发现 **${discoveries.length}** 份尚未入库的新 Closet Picks：`,
    '',
  ];

  for (const item of discoveries) {
    const matched = item.matchedPicks.filter((p) => p.filmId !== null);
    const unmatched = item.matchedPicks.filter((p) => p.filmId === null);
    const ratio = `${matched.length}/${item.matchedPicks.length}`;
    lines.push(`## ${item.entry.title} (${item.entry.publishedAt})`);
    lines.push('');
    lines.push(`- **YouTube**: ${item.entry.youtubeUrl}`);
    lines.push(
      `- **Criterion 官方页**: ${item.entry.officialListUrl ?? '_待补全_'}`,
    );
    lines.push(`- **影片主库命中率**: **${ratio}**`);
    lines.push(`- **草稿文件**: \`${item.draftRelPath}\``);
    lines.push('');
    lines.push('### 补全与上线 Checklist');
    lines.push(`- [ ] 核对中文名 \`celebrityNameZh\` 与身份标签 \`role\` / \`roleZh\``);
    lines.push(
      `- [ ] 补齐官方 \`images.criterion.com\` 肖像 URL（\`portraitUrl\` 与 \`portraitFallbackS3Url\`）`,
    );
    if (!item.entry.criterionId) {
      lines.push(`- [ ] 补齐官网 \`criterionId\` 与 \`officialListUrl\``);
    }
    for (const p of unmatched) {
      lines.push(
        `- [ ] 补齐新影片元数据到草稿的 \`newFilms\` 或 \`src/data/films.ts\`：\`${p.raw}\`（含官方封面 URL、中文译名、书脊配色）`,
      );
    }
    if (matched.length > 0) {
      lines.push('');
      lines.push(
        `已自动复用主库影片（${matched.length} 部）：${matched.map((p) => `\`${p.filmId}\` (${p.title})`).join('、')}`,
      );
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('### 完成补全后的标准合并步骤');
  lines.push('1. 补全草稿 JSON 中缺失的 `portraitUrl` / `celebrityNameZh` / `role` /（如有）`newFilms`。');
  lines.push('2. 运行 `npm run catalog:apply data/drafts/<id>.json` 自动合入全量库并同步更新 `featured.ts` 与 `meta.ts`（同时删除草稿）。');
  lines.push('3. 运行 `npm run typecheck && npm test && npm run verify:assets:changed`。');
  lines.push('4. 标记 PR 为 Ready for Review 并合并，`.github/workflows/deploy.yml` 将自动构建发布到 GitHub Pages。');
  lines.push('');

  return lines.join('\n');
}

async function loadLocalCatalogData() {
  const { createServer } = await import('vite');
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
  });

  try {
    const mod = await server.ssrLoadModule('/src/data/fullCatalog.ts');
    const fullCatalog = mod.FULL_CATALOG;
    const aliasesPath = path.join(ROOT_DIR, 'data', 'aliases.json');
    const aliases = fs.existsSync(aliasesPath)
      ? JSON.parse(fs.readFileSync(aliasesPath, 'utf8'))
      : {};
    return {
      filmsById: fullCatalog.filmsById,
      aliases,
      existingLists: fullCatalog.lists,
    };
  } finally {
    await server.close();
  }
}

async function fetchFeedXml(feedUrl) {
  const res = await fetch(feedUrl, {
    headers: {
      'user-agent': 'cc-select-sync-bot/1.0 (+https://github.com/Joy-Tianqing/cc-select)',
      accept: 'application/atom+xml, application/xml, text/xml;q=0.9',
    },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    throw new Error(`YouTube Atom feed returned HTTP ${res.status}`);
  }
  return res.text();
}

async function main() {
  const writeDrafts = process.argv.includes('--write-drafts');
  const jsonOutput = process.argv.includes('--json');

  const { filmsById, aliases, existingLists } = await loadLocalCatalogData();
  const matchPick = buildFilmMatcher(filmsById, aliases);

  const xml = await fetchFeedXml(CRITERION_YOUTUBE_FEED_URL);
  const feedEntries = parseYouTubeAtomFeed(xml);
  const newEntries = feedEntries.filter(
    (entry) => !isAlreadyCataloged(entry, existingLists),
  );

  const syncedAt = new Date().toISOString().slice(0, 10);
  const discoveries = newEntries.map((entry) => {
    const matchedPicks = entry.picks.map((pick) => ({
      ...pick,
      ...matchPick(pick),
    }));
    const draft = buildDraftObject(entry, matchedPicks);
    const draftFileName = `${draft.id}.json`;
    const draftRelPath = path.join('data', 'drafts', draftFileName);
    return { entry, matchedPicks, draft, draftRelPath };
  });

  if (writeDrafts && discoveries.length > 0) {
    const draftsDir = path.join(ROOT_DIR, 'data', 'drafts');
    fs.mkdirSync(draftsDir, { recursive: true });
    for (const item of discoveries) {
      fs.writeFileSync(
        path.join(ROOT_DIR, item.draftRelPath),
        JSON.stringify(item.draft, null, 2) + '\n',
        'utf8',
      );
    }
    const reportMd = renderSyncReportMarkdown(discoveries, syncedAt);
    fs.writeFileSync(
      path.join(ROOT_DIR, 'data', 'sync-report.md'),
      reportMd,
      'utf8',
    );
  }

  if (jsonOutput) {
    console.log(
      JSON.stringify(
        {
          syncedAt,
          feedEntriesCount: feedEntries.length,
          newDiscoveriesCount: discoveries.length,
          discoveries: discoveries.map((d) => ({
            id: d.draft.id,
            title: d.entry.title,
            publishedAt: d.entry.publishedAt,
            youtubeUrl: d.entry.youtubeUrl,
            officialListUrl: d.entry.officialListUrl,
            matchedCount: d.matchedPicks.filter((p) => p.filmId !== null).length,
            totalPicks: d.matchedPicks.length,
            picks: d.matchedPicks,
          })),
        },
        null,
        2,
      ),
    );
    return;
  }

  console.log(
    `[catalog:sync] Scanned ${feedEntries.length} Closet Picks in YouTube Atom feed; found ${discoveries.length} new list(s).`,
  );
  for (const item of discoveries) {
    const matchedCount = item.matchedPicks.filter((p) => p.filmId !== null).length;
    console.log(
      `  - ${item.entry.publishedAt} | ${item.entry.title} | matched ${matchedCount}/${item.matchedPicks.length} | ${item.entry.officialListUrl ?? item.entry.youtubeUrl}`,
    );
    for (const p of item.matchedPicks) {
      const tag = p.filmId ? `MATCH(${p.filmId})` : 'NEW_FILM';
      console.log(`      [${tag}] ${p.raw}`);
    }
  }
  if (writeDrafts && discoveries.length > 0) {
    console.log(
      `[catalog:sync] Wrote ${discoveries.length} draft(s) to data/drafts/ and PR report to data/sync-report.md.`,
    );
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((err) => {
    console.error('[catalog:sync] Fatal error:', err);
    process.exitCode = 1;
  });
}
