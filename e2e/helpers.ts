import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Verified read-only catalog facts from PROJECT.md and official Criterion records.
 * Strictly opaque-box: ZERO imports from src/.
 */
export const KNOWN_CATALOG_FACTS = {
  totalLists: 713,
  closetPicksCount: 439,
  top10Count: 274,
  totalPicks: 6551,
  uniqueFilms: 1207,
  archiveClosetPicks: 439,
  archiveTop10Lists: 274,
  gridPageSize: 18,
} as const;

export interface ErrorCollector {
  pageErrors: string[];
  consoleErrors: string[];
  assertClean: () => void;
}

export interface ErrorCollectorOptions {
  allowNetworkResourceErrors?: boolean;
}

const NETWORK_ERROR_CONSOLE_PATTERN =
  /Failed to load resource|ERR_FAILED|ERR_NAME_NOT_RESOLVED|ERR_ABORTED|status of 404/i;

/**
 * Attaches fail-fast listeners for uncaught pageerror exceptions and console.error messages.
 * Even when allowNetworkResourceErrors is true (for offline CDN tests), uncaught pageerror
 * exceptions are NEVER suppressed.
 */
export function attachErrorCollector(
  page: Page,
  options: ErrorCollectorOptions = {}
): ErrorCollector {
  const { allowNetworkResourceErrors = false } = options;
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];

  page.on('pageerror', (err) => {
    pageErrors.push(err.message || String(err));
  });

  page.on('console', (msg) => {
    if (msg.type() !== 'error') {
      return;
    }
    const text = msg.text();
    if (allowNetworkResourceErrors && NETWORK_ERROR_CONSOLE_PATTERN.test(text)) {
      return;
    }
    consoleErrors.push(text);
  });

  return {
    pageErrors,
    consoleErrors,
    assertClean: () => {
      expect(pageErrors, 'Expected zero uncaught pageerror exceptions').toEqual([]);
      expect(consoleErrors, 'Expected zero unexpected console.error messages').toEqual([]);
    },
  };
}

/**
 * Navigates to the application root or deep-linked query string and waits for core landmarks.
 * Accepts '/', '/?list=...', or bare query strings like 'list=closet-530&film=film-28594'.
 */
export async function gotoApp(page: Page, queryOrPath = '/'): Promise<void> {
  let targetUrl: string;
  if (!queryOrPath || queryOrPath === '/') {
    targetUrl = '/';
  } else if (queryOrPath.startsWith('/')) {
    targetUrl = queryOrPath;
  } else if (queryOrPath.startsWith('?')) {
    targetUrl = `/${queryOrPath}`;
  } else {
    targetUrl = `/?${queryOrPath}`;
  }

  await page.goto(targetUrl, { waitUntil: 'domcontentloaded' });
  await expect(page.getByTestId('celebrity-rail')).toBeVisible();
  await expect(page.getByTestId('active-list-stage')).toBeVisible();

  const hasFilmParam = /[?&]film=/.test(targetUrl);
  if (!hasFilmParam) {
    await expect(page.getByTestId('celebrity-grid')).toBeVisible();
  }
}

export async function getActiveListId(page: Page): Promise<string> {
  const stage = page.getByTestId('active-list-stage');
  await expect(stage).toBeVisible();
  const listId = await stage.getAttribute('data-list-id');
  expect(listId, 'active-list-stage must expose a non-empty data-list-id').toBeTruthy();
  return listId as string;
}

export function getDirectoryCards(page: Page): Locator {
  return page.locator(
    '[data-testid="celebrity-grid"] [data-testid^="celebrity-card-"]:not([data-testid^="celebrity-card-mini-spine-"])'
  );
}

export async function getVisibleGridListIds(page: Page): Promise<string[]> {
  return getDirectoryCards(page).evaluateAll((els) =>
    els
      .map((el) => el.getAttribute('data-testid') || '')
      .filter(
        (id) => id.startsWith('celebrity-card-') && !id.startsWith('celebrity-card-mini-spine-')
      )
      .map((id) => id.replace(/^celebrity-card-/, ''))
  );
}

export function getShelfSpines(page: Page): Locator {
  return page.locator('[data-testid="physical-disc-shelf"] [data-testid^="disc-spine-"]');
}

const CANONICAL_LIST_ID_RE = /^(closet|top10)-\d+$/;

/**
 * Selects a celebrity pick list from the directory grid by canonical listId or display name pattern,
 * asserting stage, card, and rail synchronization.
 */
export async function selectListFromGrid(
  page: Page,
  listIdOrName: string | RegExp
): Promise<string> {
  let card: Locator;
  let resolvedListId: string;

  if (typeof listIdOrName === 'string' && CANONICAL_LIST_ID_RE.test(listIdOrName)) {
    resolvedListId = listIdOrName;
    card = page.getByTestId(`celebrity-card-${resolvedListId}`);
  } else {
    card = getDirectoryCards(page).filter({ hasText: listIdOrName }).first();
    await expect(card).toBeVisible();
    const testId = await card.getAttribute('data-testid');
    expect(testId, 'Matched celebrity card must have data-testid').toMatch(/^celebrity-card-/);
    resolvedListId = (testId as string).replace(/^celebrity-card-/, '');
  }

  await card.scrollIntoViewIfNeeded();
  await card.click();

  await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
    'data-list-id',
    resolvedListId
  );
  await expect(page.getByTestId(`celebrity-card-${resolvedListId}`)).toHaveAttribute(
    'data-active',
    'true'
  );
  await expect(page.getByTestId(`celebrity-rail-item-${resolvedListId}`)).toHaveAttribute(
    'data-active',
    'true'
  );

  return resolvedListId;
}

/**
 * Selects a celebrity pick list via the horizontal quick-switch rail.
 */
export async function selectListFromRail(page: Page, listId: string): Promise<void> {
  const railItem = page.getByTestId(`celebrity-rail-item-${listId}`);
  await railItem.scrollIntoViewIfNeeded();
  await railItem.click();

  await expect(page.getByTestId('active-list-stage')).toHaveAttribute('data-list-id', listId);
  await expect(railItem).toHaveAttribute('data-active', 'true');

  const gridCard = page.getByTestId(`celebrity-card-${listId}`);
  if ((await gridCard.count()) > 0) {
    await expect(gridCard).toHaveAttribute('data-active', 'true');
  }
}

export async function switchShelfMode(
  page: Page,
  mode: 'spines' | 'covers'
): Promise<void> {
  const btn = page.getByTestId(
    mode === 'spines' ? 'shelf-mode-spines-btn' : 'shelf-mode-covers-btn'
  );
  await btn.scrollIntoViewIfNeeded();
  await btn.click();

  await expect(page.getByTestId('active-list-stage')).toHaveAttribute('data-shelf-mode', mode);
  if (mode === 'spines') {
    await expect(page.getByTestId('physical-disc-shelf')).toBeVisible();
  } else {
    await expect(page.getByTestId('cover-rack-grid')).toBeVisible();
  }
}

/**
 * Opens the first disc in the active shelf (supports both Spines and Covers modes)
 * and returns the opened filmId.
 */
export async function openFirstDisc(page: Page): Promise<string> {
  const shelfMode = await page
    .getByTestId('active-list-stage')
    .getAttribute('data-shelf-mode');

  const target =
    shelfMode === 'covers'
      ? page.locator('[data-testid="cover-rack-grid"] [data-testid^="cover-rack-card-"]').first()
      : getShelfSpines(page).first();

  await target.scrollIntoViewIfNeeded();
  await target.click();

  const modal = page.getByTestId('disc-case-modal');
  await expect(modal).toBeVisible();
  await expect(modal).toHaveAttribute('data-case-view', 'front');

  const filmId = await modal.getAttribute('data-film-id');
  expect(filmId, 'Opened disc-case-modal must expose data-film-id').toBeTruthy();
  return filmId as string;
}

/**
 * Scrolls to and clicks a specific disc spine (or cover rack card in covers mode) by filmId.
 */
export async function openDiscByFilmId(page: Page, filmId: string): Promise<void> {
  const shelfMode = await page
    .getByTestId('active-list-stage')
    .getAttribute('data-shelf-mode');

  const target =
    shelfMode === 'covers'
      ? page.getByTestId(`cover-rack-card-${filmId}`)
      : page.getByTestId(`disc-spine-${filmId}`);

  await target.scrollIntoViewIfNeeded();
  await target.click();

  const modal = page.getByTestId('disc-case-modal');
  await expect(modal).toBeVisible();
  await expect(modal).toHaveAttribute('data-film-id', filmId);
}

/**
 * Switches the 3D Case Viewer view mode and verifies modal + 3D case contract attributes
 * and active face visibility without asserting hiddenness on CSS 3D backfaced elements.
 */
export async function switchCaseView(
  page: Page,
  view: 'front' | 'back' | 'open'
): Promise<void> {
  const btn = page.getByTestId(`case-view-${view}-btn`);
  await btn.click();

  await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-case-view', view);
  await expect(page.getByTestId('criterion-case-3d')).toHaveAttribute('data-view', view);

  if (view === 'front') {
    await expect(page.getByTestId('case-front-face')).toBeVisible();
  } else if (view === 'back') {
    await expect(page.getByTestId('case-back-face')).toBeVisible();
  } else {
    await expect(page.getByTestId('case-open-spread')).toBeVisible();
  }
}

export async function closeCaseModal(
  page: Page,
  method: 'button' | 'escape' = 'button'
): Promise<void> {
  if (method === 'escape') {
    await page.keyboard.press('Escape');
  } else {
    await page.getByTestId('case-close-btn').click();
  }
  await expect(page.getByTestId('disc-case-modal')).toBeHidden();
}

export async function getDiscCounter(
  page: Page
): Promise<{ current: number; total: number }> {
  const counterEl = page.getByTestId('case-disc-counter');
  await expect(counterEl).toBeVisible();
  const text = (await counterEl.textContent()) || '';
  const match = text.match(/(\d+)\s*\/\s*(\d+)/);
  expect(match, `case-disc-counter "${text}" must contain "X / Y" format`).not.toBeNull();
  return {
    current: Number(match![1]),
    total: Number(match![2]),
  };
}

export function getUrlParams(page: Page): { list: string | null; film: string | null } {
  const params = new URL(page.url()).searchParams;
  return {
    list: params.get('list'),
    film: params.get('film'),
  };
}

export async function expectUrlParams(
  page: Page,
  expected: { list: string | null; film: string | null }
): Promise<void> {
  await expect.poll(() => getUrlParams(page)).toEqual(expected);
}

export async function expectNoHorizontalOverflow(
  page: Page,
  tolerancePx = 1
): Promise<void> {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(
    metrics.scrollWidth,
    `Horizontal overflow detected: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
  ).toBeLessThanOrEqual(metrics.innerWidth + tolerancePx);
}

export async function expectImageLoaded(
  img: Locator,
  timeout = 15_000
): Promise<{ naturalWidth: number; naturalHeight: number; src: string }> {
  await img.scrollIntoViewIfNeeded({ timeout });
  await expect(img).toBeVisible({ timeout });

  await expect
    .poll(
      async () =>
        img.evaluate((el) => {
          const image = el as HTMLImageElement;
          return image.complete && image.naturalWidth > 0;
        }),
      { timeout, message: 'Expected image to finish loading with naturalWidth > 0' }
    )
    .toBe(true);

  return img.evaluate((el) => {
    const image = el as HTMLImageElement;
    return {
      naturalWidth: image.naturalWidth,
      naturalHeight: image.naturalHeight,
      src: image.currentSrc || image.src,
    };
  });
}

/**
 * Verifies that no visibly rendered <img> inside rootSelector has finished loading in a broken state.
 */
export async function assertNoBrokenVisibleImages(
  page: Page,
  rootSelector = 'body'
): Promise<void> {
  const broken = await page.locator(rootSelector).evaluate((root) => {
    const imgs = Array.from(root.querySelectorAll('img'));
    const brokenList: string[] = [];
    for (const img of imgs) {
      const style = window.getComputedStyle(img);
      const rect = img.getBoundingClientRect();
      const isRendered =
        style.display !== 'none' &&
        style.visibility !== 'hidden' &&
        Number(style.opacity) > 0 &&
        rect.width > 0 &&
        rect.height > 0;
      if (isRendered && img.complete && img.naturalWidth === 0) {
        brokenList.push(img.getAttribute('src') || '<missing src>');
      }
    }
    return brokenList;
  });

  expect(broken, `Broken visible <img> elements found inside "${rootSelector}"`).toEqual([]);
}

export type CriterionImageBlockMode = 'primary-only' | 'all-cdns' | 'http-404';

const PRIMARY_CDN_RE = /^https?:\/\/images\.criterion\.com\//i;
const S3_MIRROR_CDN_RE =
  /^https?:\/\/(?:s3\.amazonaws\.com\/criterion-production|criterion-production\.s3\.amazonaws\.com)\//i;

/**
 * Intercepts Criterion image CDN requests before navigation:
 * - 'primary-only': aborts images.criterion.com only (allows S3 mirror recovery).
 * - 'all-cdns': aborts BOTH images.criterion.com AND s3.amazonaws.com/criterion-production.
 * - 'http-404': returns HTTP 404 from BOTH CDNs.
 */
export async function blockCriterionImages(
  page: Page,
  mode: CriterionImageBlockMode
): Promise<void> {
  if (mode === 'primary-only') {
    await page.route(PRIMARY_CDN_RE, (route) => route.abort('failed'));
    return;
  }

  const handler =
    mode === 'http-404'
      ? (route: { fulfill: (opts: { status: number; contentType: string; body: string }) => Promise<void> }) =>
          route.fulfill({ status: 404, contentType: 'text/plain', body: 'Not Found' })
      : (route: { abort: (errorCode?: string) => Promise<void> }) => route.abort('failed');

  await page.route(PRIMARY_CDN_RE, handler);
  await page.route(S3_MIRROR_CDN_RE, handler);
}

/**
 * Parses comma-separated CSS transition/animation duration strings (e.g. "0s, 10ms") into seconds.
 */
export function parseCssDurationsToSeconds(raw: string): number[] {
  if (!raw || !raw.trim() || raw.trim() === 'none') {
    return [0];
  }
  return raw
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((token) => {
      if (token.endsWith('ms')) {
        return Number.parseFloat(token.slice(0, -2)) / 1000;
      }
      if (token.endsWith('s')) {
        return Number.parseFloat(token.slice(0, -1));
      }
      return Number.parseFloat(token);
    });
}
