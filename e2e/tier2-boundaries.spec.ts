import { expect, test } from '@playwright/test';
import {
  assertNoBrokenVisibleImages,
  attachErrorCollector,
  blockCriterionImages,
  closeCaseModal,
  expectImageLoaded,
  expectNoHorizontalOverflow,
  getActiveListId,
  getDirectoryCards,
  getDiscCounter,
  getShelfSpines,
  getVisibleGridListIds,
  gotoApp,
  KNOWN_CATALOG_FACTS,
  openDiscByFilmId,
  parseCssDurationsToSeconds,
  switchCaseView,
  switchShelfMode,
  type ErrorCollector,
} from './helpers';

test.describe('Suite 2A: Search Input Boundaries, Unicode, Spine # & Case-Insensitivity', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page);
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('T2-A01: Empty search and whitespace-only strings keep full catalog', async ({ page }) => {
    await gotoApp(page);
    const searchInput = page.getByTestId('search-input');

    for (const query of ['', '   ', '\t  ']) {
      await searchInput.fill(query);
      await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
      await expect(page.getByTestId('empty-filter-state')).toBeHidden();
      await expect(page.getByTestId('match-count')).toContainText(
        String(KNOWN_CATALOG_FACTS.totalLists)
      );
    }
  });

  test('T2-A02: Leading and trailing whitespace around valid query still matches', async ({
    page,
  }) => {
    await gotoApp(page);

    await page.getByTestId('search-input').fill('   Bong Joon Ho   ');
    await expect(page.getByTestId('celebrity-card-closet-530')).toBeVisible();
    await expect(getDirectoryCards(page)).toHaveCount(1);
    await expect(page.getByTestId('match-count')).toContainText('1');
  });

  test('T2-A03: Special regex metacharacters do not crash search engine', async ({ page }) => {
    await gotoApp(page);

    await page.getByTestId('search-input').fill('.*+?^${}()|[]\\');
    await expect(page.getByTestId('empty-filter-state')).toBeVisible();
    await expect(getDirectoryCards(page)).toHaveCount(0);
    await expect(page.getByTestId('match-count')).toContainText('0');
  });

  test('T2-A04: HTML / XSS payload in search input is safely escaped', async ({ page }) => {
    const dialogs: string[] = [];
    page.on('dialog', async (dialog) => {
      dialogs.push(dialog.message());
      await dialog.dismiss();
    });

    await gotoApp(page);

    await page
      .getByTestId('search-input')
      .fill('<img src=x onerror=window.__xss=1><script>alert(1)</script>');

    const xssFlag = await page.evaluate(
      () => (window as unknown as { __xss?: unknown }).__xss
    );
    expect(xssFlag).toBeUndefined();
    expect(dialogs).toEqual([]);

    await expect(page.getByTestId('empty-filter-state')).toBeVisible();
    await page.getByTestId('reset-filters-btn').first().click();
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
  });

  test('T2-A05: Unicode fraction title 8½ matches all 3 lists containing Fellini 8½', async ({
    page,
  }) => {
    await gotoApp(page);

    await page.getByTestId('search-input').fill('8½');
    await expect
      .poll(async () => (await getVisibleGridListIds(page)).sort())
      .toEqual(['closet-618', 'closet-823', 'top10-214']);
    await expect(page.getByTestId('match-count')).toContainText('3');
  });

  test('T2-A06: Diacritics and non-ASCII titles/directors match accurately', async ({ page }) => {
    await gotoApp(page);
    const searchInput = page.getByTestId('search-input');

    await searchInput.fill('La Ciénaga');
    await expect(page.getByTestId('celebrity-card-closet-470')).toBeVisible();

    await searchInput.fill('Häxan');
    await expect(page.getByTestId('celebrity-card-closet-486')).toBeVisible();

    await searchInput.fill('François Truffaut');
    await expect(page.getByTestId('celebrity-card-closet-645')).toBeVisible();
    await expect(page.getByTestId('celebrity-card-closet-634')).toBeVisible();

    await searchInput.fill('WALL·E');
    await expect(page.getByTestId('celebrity-card-closet-823')).toBeVisible();
  });

  test('T2-A07: Spine # queries match both bare number and #-prefixed format plus empty state', async ({
    page,
  }) => {
    await gotoApp(page);
    const searchInput = page.getByTestId('search-input');

    // Verified deep-checked spine numbers from official Criterion catalog
    for (const q of ['697', '#697']) {
      await searchInput.fill(q);
      await expect(page.getByTestId('celebrity-card-closet-530')).toBeVisible();
      await expect(page.getByTestId('celebrity-card-closet-647')).toBeVisible();
    }

    for (const q of ['587', '#587']) {
      await searchInput.fill(q);
      await expect(page.getByTestId('celebrity-card-closet-470')).toBeVisible();
      await expect(page.getByTestId('celebrity-card-closet-771')).toBeVisible();
    }

    for (const q of ['2', '#2']) {
      await searchInput.fill(q);
      await expect(page.getByTestId('celebrity-card-closet-771')).toBeVisible();
    }

    // Also dynamically discover a live spine number from the active shelf
    await searchInput.fill('');
    const activeListId = await getActiveListId(page);
    const liveSpineNum = await getShelfSpines(page).evaluateAll((els) => {
      for (const el of els) {
        const num = (el.getAttribute('data-spine-number') || '').trim();
        if (/^\d+$/.test(num)) {
          return num;
        }
      }
      return null;
    });
    expect(liveSpineNum, 'Expected at least one numbered spine on active shelf').toBeTruthy();

    for (const q of [liveSpineNum as string, `#${liveSpineNum}`]) {
      await searchInput.fill(q);
      await expect(page.getByTestId(`celebrity-card-${activeListId}`)).toBeVisible();
    }

    // Non-existent spine number triggers clean empty state
    await searchInput.fill('#99999');
    await expect(page.getByTestId('empty-filter-state')).toBeVisible();
    await expect(page.getByTestId('match-count')).toContainText('0');
  });

  test('T2-A08: Case-insensitivity across celebrity names and film titles', async ({ page }) => {
    await gotoApp(page);
    const searchInput = page.getByTestId('search-input');

    await searchInput.fill('bong joon ho');
    await expect.poll(() => getVisibleGridListIds(page)).toEqual(['closet-530']);
    const lowerBong = await getVisibleGridListIds(page);

    await searchInput.fill('BONG JOON HO');
    await expect.poll(() => getVisibleGridListIds(page)).toEqual(lowerBong);

    await searchInput.fill('BoNg JoOn Ho');
    await expect.poll(() => getVisibleGridListIds(page)).toEqual(lowerBong);

    await searchInput.fill('SEVEN SAMURAI');
    await expect
      .poll(async () => {
        const ids = await getVisibleGridListIds(page);
        return ids.includes('closet-771') && ids.length < KNOWN_CATALOG_FACTS.totalLists;
      })
      .toBe(true);
    const upperFilm = await getVisibleGridListIds(page);

    await searchInput.fill('seven samurai');
    await expect.poll(() => getVisibleGridListIds(page)).toEqual(upperFilm);
  });

  test('T2-A09: Empty state reset-filters-btn clears search and active facets simultaneously', async ({
    page,
  }) => {
    await gotoApp(page);

    await page.getByTestId('filter-type-top-10').click();
    await page.getByTestId('search-input').fill('zzzz_no_such_film_999');
    await expect(page.getByTestId('empty-filter-state')).toBeVisible();

    await page.getByTestId('reset-filters-btn').first().click();
    await expect(page.getByTestId('empty-filter-state')).toBeHidden();
    await expect(page.getByTestId('search-input')).toHaveValue('');
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
  });
});

test.describe('Suite 2B: Duo Celebrities & Repeat-Guest Identity', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page);
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('T2-B01: Duo celebrity list matches either individual person (Sofia Coppola & Marc Jacobs)', async ({
    page,
  }) => {
    await gotoApp(page);
    const searchInput = page.getByTestId('search-input');

    await searchInput.fill('Sofia Coppola');
    await expect(page.getByTestId('celebrity-card-closet-944')).toBeVisible();

    await page.getByTestId('search-clear-btn').click();
    await searchInput.fill('Marc Jacobs');
    await expect(page.getByTestId('celebrity-card-closet-944')).toBeVisible();
    await expect(getDirectoryCards(page)).toHaveCount(1);
  });

  test('T2-B02: Duo celebrity lists match second co-guest (Blanchett/Field and Maya/Ethan Hawke)', async ({
    page,
  }) => {
    await gotoApp(page);
    const searchInput = page.getByTestId('search-input');

    for (const [query, expectedListId] of [
      ['Todd Field', 'closet-486'],
      ['Cate Blanchett', 'closet-486'],
      ['Maya', 'closet-647'],
      ['Ethan Hawke', 'closet-647'],
    ] as const) {
      await searchInput.fill(query);
      await expect(page.getByTestId(`celebrity-card-${expectedListId}`)).toBeVisible();
    }
  });

  test('T2-B03: Repeat guest Christopher Nolan appears as two distinct lists without ID collision', async ({
    page,
  }) => {
    await gotoApp(page);

    await page.getByTestId('search-input').fill('Christopher Nolan');
    await expect(getDirectoryCards(page)).toHaveCount(2);

    const closetCard = page.getByTestId('celebrity-card-closet-984');
    const top10Card = page.getByTestId('celebrity-card-top10-191');
    await expect(closetCard).toHaveAttribute('data-list-type', 'closet-picks');
    await expect(top10Card).toHaveAttribute('data-list-type', 'top-10');

    await closetCard.click();
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-984'
    );
    await expect(getShelfSpines(page)).toHaveCount(16);

    await top10Card.click();
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'top10-191'
    );
    await expect(getShelfSpines(page)).toHaveCount(9);
  });

  test('T2-B04: Non-standard Top 10 lengths (9 picks Nolan, 12 picks Wes Anderson with ties and empty notes)', async ({
    page,
  }) => {
    await gotoApp(page, 'list=top10-191');
    await expect(getShelfSpines(page)).toHaveCount(9);

    await gotoApp(page, 'list=top10-115');
    await expect(getShelfSpines(page)).toHaveCount(12);

    await openDiscByFilmId(page, 'film-1428');
    await switchCaseView(page, 'open');

    const modalText = (await page.getByTestId('disc-case-modal').textContent()) || '';
    expect(modalText).not.toMatch(/\bundefined\b/i);
    expect(modalText).not.toMatch(/\bNaN\b/);
    await expect(page.getByTestId('case-booklet')).toBeVisible();
  });
});

test.describe('Suite 2C: First/Last Disc Stepping & First/Last Celebrity List Boundaries', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page);
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('T2-C01: First disc boundary in Case Viewer (Pick 1 / 11)', async ({ page }) => {
    await gotoApp(page, 'list=closet-530&film=film-28594');
    expect(await getDiscCounter(page)).toEqual({ current: 1, total: 11 });

    const prevBtn = page.getByTestId('case-prev-disc-btn');
    const isDisabled = await prevBtn.isDisabled();

    if (isDisabled) {
      await expect(prevBtn).toBeDisabled();
      await page.keyboard.press('ArrowLeft');
      await expect(page.getByTestId('disc-case-modal')).toHaveAttribute(
        'data-film-id',
        'film-28594'
      );
      expect(await getDiscCounter(page)).toEqual({ current: 1, total: 11 });
    } else {
      await prevBtn.click();
      await expect(page.getByTestId('disc-case-modal')).toHaveAttribute(
        'data-film-id',
        'film-28051'
      );
      expect(await getDiscCounter(page)).toEqual({ current: 11, total: 11 });

      await page.getByTestId('case-next-disc-btn').click();
      await expect(page.getByTestId('disc-case-modal')).toHaveAttribute(
        'data-film-id',
        'film-28594'
      );
      expect(await getDiscCounter(page)).toEqual({ current: 1, total: 11 });
    }
  });

  test('T2-C02: Last disc boundary in Case Viewer (Pick 11 / 11)', async ({ page }) => {
    await gotoApp(page, 'list=closet-530&film=film-28051');
    expect(await getDiscCounter(page)).toEqual({ current: 11, total: 11 });

    const nextBtn = page.getByTestId('case-next-disc-btn');
    const isDisabled = await nextBtn.isDisabled();

    if (isDisabled) {
      await expect(nextBtn).toBeDisabled();
      await page.keyboard.press('ArrowRight');
      await expect(page.getByTestId('disc-case-modal')).toHaveAttribute(
        'data-film-id',
        'film-28051'
      );
      expect(await getDiscCounter(page)).toEqual({ current: 11, total: 11 });
    } else {
      await nextBtn.click();
      await expect(page.getByTestId('disc-case-modal')).toHaveAttribute(
        'data-film-id',
        'film-28594'
      );
      expect(await getDiscCounter(page)).toEqual({ current: 1, total: 11 });

      await page.getByTestId('case-prev-disc-btn').click();
      await expect(page.getByTestId('disc-case-modal')).toHaveAttribute(
        'data-film-id',
        'film-28051'
      );
      expect(await getDiscCounter(page)).toEqual({ current: 11, total: 11 });
    }
  });

  test('T2-C03: First and last celebrity list boundaries (prev-list-btn / next-list-btn)', async ({
    page,
  }) => {
    await gotoApp(page);

    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
    const allIds = await getVisibleGridListIds(page);
    expect(allIds).toHaveLength(KNOWN_CATALOG_FACTS.totalLists);
    const firstId = allIds[0];
    const lastId = allIds[allIds.length - 1];

    // Activate first list and test prev-list-btn boundary
    await page.getByTestId(`celebrity-card-${firstId}`).click();
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute('data-list-id', firstId);

    const prevListBtn = page.getByTestId('prev-list-btn');
    if (await prevListBtn.isDisabled()) {
      await expect(prevListBtn).toBeDisabled();
      expect(await getActiveListId(page)).toBe(firstId);
    } else {
      await prevListBtn.click();
      await expect(page.getByTestId('active-list-stage')).toHaveAttribute('data-list-id', lastId);
      const wrappedId = await getActiveListId(page);
      expect(wrappedId).not.toBe(firstId);
      expect(wrappedId).toBe(lastId);
      await expect(page.getByTestId(`celebrity-rail-item-${wrappedId}`)).toHaveAttribute(
        'data-active',
        'true'
      );
    }

    // Activate last list and test next-list-btn boundary
    const lastCard = page.getByTestId(`celebrity-card-${lastId}`);
    await lastCard.scrollIntoViewIfNeeded();
    await lastCard.click();
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute('data-list-id', lastId);

    const nextListBtn = page.getByTestId('next-list-btn');
    if (await nextListBtn.isDisabled()) {
      await expect(nextListBtn).toBeDisabled();
      expect(await getActiveListId(page)).toBe(lastId);
    } else {
      await nextListBtn.click();
      await expect(page.getByTestId('active-list-stage')).toHaveAttribute('data-list-id', firstId);
      const wrappedId = await getActiveListId(page);
      expect(wrappedId).not.toBe(lastId);
      expect(wrappedId).toBe(firstId);
      await expect(page.getByTestId(`celebrity-rail-item-${wrappedId}`)).toHaveAttribute(
        'data-active',
        'true'
      );
    }
  });

  test('T2-C04: Single-result filtered list boundary', async ({ page }) => {
    await gotoApp(page);

    await page.getByTestId('search-input').fill('Ayo Edebiri');
    await expect(getDirectoryCards(page)).toHaveCount(1);
    await page.getByTestId('celebrity-card-closet-666').click();
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-666'
    );

    const prevBtn = page.getByTestId('prev-list-btn');
    const nextBtn = page.getByTestId('next-list-btn');

    if (await prevBtn.isDisabled()) {
      await expect(prevBtn).toBeDisabled();
      expect(await getActiveListId(page)).toBe('closet-666');
    } else {
      await prevBtn.click();
      expect(await getActiveListId(page)).toMatch(/^(closet|top10)-\d+$/);
    }

    if (await nextBtn.isDisabled()) {
      await expect(nextBtn).toBeDisabled();
    } else {
      await nextBtn.click();
      expect(await getActiveListId(page)).toMatch(/^(closet|top10)-\d+$/);
    }
  });
});

test.describe('Suite 2D: Box Sets (box-22mm), Unnumbered Eclipse & PNG Portraits', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page);
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('T2-D01: Box Set renders physically wider spine than standard 14mm film and opens valid 3D case', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-470');

    const boxsetSpine = page.getByTestId('disc-spine-boxset-844');
    const standardSpine = page.getByTestId('disc-spine-film-216');

    await boxsetSpine.scrollIntoViewIfNeeded();
    const boxsetRect = await boxsetSpine.boundingBox();
    await standardSpine.scrollIntoViewIfNeeded();
    const standardRect = await standardSpine.boundingBox();

    expect(boxsetRect).not.toBeNull();
    expect(standardRect).not.toBeNull();
    expect(
      boxsetRect!.width,
      `Expected Box Set width (${boxsetRect!.width}px) > standard 14mm film width (${standardRect!.width}px)`
    ).toBeGreaterThan(standardRect!.width);

    await openDiscByFilmId(page, 'boxset-844');
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-film-id', 'boxset-844');

    await switchCaseView(page, 'back');
    await expect(page.getByTestId('case-back-specs')).toBeVisible();
    const barCount = await page.getByTestId('case-back-barcode').locator('rect').count();
    expect(barCount).toBeGreaterThanOrEqual(10);

    await switchCaseView(page, 'open');
    await expect(page.getByTestId('case-open-spread')).toBeVisible();
  });

  test('T2-D02: Unnumbered Eclipse release renders cleanly without null/undefined/NaN and generates SVG barcode', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    let eclipseSpine = page.getByTestId('disc-spine-boxset-720');
    if ((await eclipseSpine.count()) === 0) {
      eclipseSpine = getShelfSpines(page).filter({ hasText: /Eclipse Series 21/i }).first();
    }
    await eclipseSpine.scrollIntoViewIfNeeded();
    await expect(eclipseSpine).toBeVisible();

    const spineAttr = await eclipseSpine.getAttribute('data-spine-number');
    expect(!spineAttr || spineAttr === '' || spineAttr === 'null').toBe(true);

    await eclipseSpine.hover();
    const spineText = (await eclipseSpine.textContent()) || '';
    const peekText = (await page.getByTestId('shelf-peek-bar').textContent()) || '';
    for (const txt of [spineText, peekText]) {
      expect(txt).not.toMatch(/\b(null|undefined|NaN)\b/i);
      expect(txt).not.toContain('#null');
    }

    await eclipseSpine.click();
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();

    const detailsText = (await page.getByTestId('film-details-panel').textContent()) || '';
    expect(detailsText).not.toMatch(/\b(null|undefined|NaN)\b/i);
    expect(detailsText).not.toContain('#null');

    await switchCaseView(page, 'back');
    const backText = (await page.getByTestId('case-back-face').textContent()) || '';
    expect(backText).not.toMatch(/\b(null|undefined|NaN)\b/i);
    expect(backText).not.toContain('#null');

    const barCount = await page.getByTestId('case-back-barcode').locator('rect').count();
    expect(barCount).toBeGreaterThanOrEqual(10);

    await switchCaseView(page, 'open');
    const bookletText = (await page.getByTestId('case-booklet').textContent()) || '';
    expect(bookletText).not.toMatch(/\b(null|undefined|NaN)\b/i);
    expect(bookletText).not.toContain('#null');
  });

  test('T2-D03: Non-JPEG .png official portrait (closet-652 Ryusuke Hamaguchi) loads cleanly', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-652');

    const card = page.getByTestId('celebrity-card-closet-652');
    await card.scrollIntoViewIfNeeded();
    const portrait = card.locator('img').first();
    const info = await expectImageLoaded(portrait);

    expect(info.src).toMatch(/\.png(\?|$)/i);
    expect(info.naturalWidth).toBeGreaterThan(0);
  });
});

test.describe('Suite 2E: Offline / Blocked CDN Image Fallback Resilience', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page, { allowNetworkResourceErrors: true });
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('T2-E01: Blocking ALL Criterion image CDNs triggers case-poster-fallback with zero broken images', async ({
    page,
  }) => {
    await blockCriterionImages(page, 'all-cdns');
    await gotoApp(page, 'list=closet-530&film=film-28594');

    const fallback = page.getByTestId('case-poster-fallback');
    await expect(fallback).toBeVisible();
    await expect(fallback).toContainText(/Tess/i);
    await expect(fallback).toContainText(/Roman Polanski/i);

    await assertNoBrokenVisibleImages(page, '[data-testid="disc-case-modal"]');
  });

  test('T2-E02: Blocking ONLY images.criterion.com recovers gracefully via S3 mirror or fallback', async ({
    page,
  }) => {
    await blockCriterionImages(page, 'primary-only');
    await gotoApp(page, 'list=closet-530&film=film-28594');

    await expect
      .poll(
        async () => {
          const fallbackVisible = await page.getByTestId('case-poster-fallback').isVisible();
          if (fallbackVisible) {
            return 'fallback';
          }
          const img = page.getByTestId('case-poster-img');
          if ((await img.count()) > 0) {
            const loaded = await img.evaluate((el) => {
              const image = el as HTMLImageElement;
              return image.complete && image.naturalWidth > 0 && /s3\.amazonaws\.com/i.test(image.currentSrc || image.src);
            });
            if (loaded) {
              return 's3-recovered';
            }
          }
          return 'pending';
        },
        { timeout: 15_000, message: 'Expected S3 mirror recovery or typographic fallback' }
      )
      .toMatch(/^(s3-recovered|fallback)$/);

    await assertNoBrokenVisibleImages(page, '[data-testid="case-front-face"]');
  });

  test('T2-E03: HTTP 404 responses from both CDNs trigger case-poster-fallback without hanging', async ({
    page,
  }) => {
    await blockCriterionImages(page, 'http-404');
    await gotoApp(page, 'list=closet-771&film=film-165');

    const fallback = page.getByTestId('case-poster-fallback');
    await expect(fallback).toBeVisible();
    await expect(fallback).toContainText(/Seven Samurai/i);

    await assertNoBrokenVisibleImages(page, '[data-testid="disc-case-modal"]');
  });
});

test.describe('Suite 2F: Invalid & Malformed URL Query Parameters', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page);
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('T2-F01: Both list and film invalid falls back cleanly to a valid default list', async ({
    page,
  }) => {
    await gotoApp(page, 'list=nonexistent&film=bad');

    const activeId = await getActiveListId(page);
    const gridIds = await getVisibleGridListIds(page);
    expect(gridIds).toContain(activeId);
    await expect(page.getByTestId('disc-case-modal')).toHaveCount(0);
  });

  test('T2-F02: Valid list with invalid film honors list and keeps modal closed', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530&film=wrong');

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-530'
    );
    await expect(page.getByTestId('disc-case-modal')).toHaveCount(0);
  });

  test('T2-F03: Mismatched valid film not belonging to list and XSS-encoded params fail safely', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530&film=film-165');
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-530'
    );

    const modalCount = await page.getByTestId('disc-case-modal').count();
    if (modalCount > 0) {
      const counter = await getDiscCounter(page);
      expect(counter.current).toBeGreaterThanOrEqual(1);
      expect(counter.current).toBeLessThanOrEqual(counter.total);
    }

    await gotoApp(page, 'list=%3Cscript%3E&film=123');
    const activeId = await getActiveListId(page);
    expect(activeId).toMatch(/^(closet|top10)-\d+$/);
    await expect(page.getByTestId('disc-case-modal')).toHaveCount(0);
  });
});

test.describe('Suite 2G: prefers-reduced-motion: reduce Emulation', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page);
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('T2-G01: Shelf pull-out, modal views, and optical disc toggle work under reduced motion', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoApp(page, 'list=closet-530');

    const spine = page.getByTestId('disc-spine-film-28594');
    await spine.scrollIntoViewIfNeeded();
    await spine.hover();
    await expect(spine).toHaveAttribute('data-pulled', 'true');

    await spine.click();
    await expect(page.getByTestId('disc-case-modal')).toBeVisible();

    await switchCaseView(page, 'back');
    await switchCaseView(page, 'open');

    const disc = page.getByTestId('case-optical-disc');
    await disc.click();
    await expect(disc).toHaveAttribute('data-spinning', 'true');
  });

  test('T2-G02: CSS transition and animation durations respect prefers-reduced-motion override', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await gotoApp(page, 'list=closet-530');

    const spine = page.getByTestId('disc-spine-film-28594');
    await spine.scrollIntoViewIfNeeded();
    await spine.hover();
    await expect(spine).toHaveAttribute('data-pulled', 'true');

    const spineTiming = await spine.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        transitionDuration: style.transitionDuration,
        animationDuration: style.animationDuration,
      };
    });

    for (const d of parseCssDurationsToSeconds(spineTiming.transitionDuration)) {
      expect(d, `Expected spine transitionDuration <= 0.05s, got ${spineTiming.transitionDuration}`).toBeLessThanOrEqual(0.05);
    }
    for (const d of parseCssDurationsToSeconds(spineTiming.animationDuration)) {
      expect(d, `Expected spine animationDuration <= 0.05s, got ${spineTiming.animationDuration}`).toBeLessThanOrEqual(0.05);
    }

    await spine.click();
    const case3d = page.getByTestId('criterion-case-3d');
    await expect(case3d).toBeVisible();

    const caseTiming = await case3d.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        transitionDuration: style.transitionDuration,
        animationDuration: style.animationDuration,
      };
    });

    for (const d of parseCssDurationsToSeconds(caseTiming.transitionDuration)) {
      expect(d, `Expected case3d transitionDuration <= 0.05s, got ${caseTiming.transitionDuration}`).toBeLessThanOrEqual(0.05);
    }
    for (const d of parseCssDurationsToSeconds(caseTiming.animationDuration)) {
      expect(d, `Expected case3d animationDuration <= 0.05s, got ${caseTiming.animationDuration}`).toBeLessThanOrEqual(0.05);
    }
  });
});

test.describe('Suite 2H: Mobile Viewport (390x844, Touch)', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });

  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page);
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('T2-H01: Mobile tap-to-peek then tap-to-open interaction on PhysicalDiscShelf', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    const tokyoSpine = page.getByTestId('disc-spine-film-284');
    await tokyoSpine.scrollIntoViewIfNeeded();

    // Tap #1: pulls spine out and updates shelf-peek-bar without opening modal yet
    await tokyoSpine.tap();
    await expect(tokyoSpine).toHaveAttribute('data-pulled', 'true');
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Tokyo Story/i);
    await expect(page.getByTestId('disc-case-modal')).toHaveCount(0);

    // Tap #2 on the same pulled spine opens its 3D Case Modal
    await tokyoSpine.tap();
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-284');

    await closeCaseModal(page, 'button');

    // Verify tapping shelf-peek-open-btn after Tap #1 on another spine also opens modal
    const throneSpine = page.getByTestId('disc-spine-film-735');
    await throneSpine.scrollIntoViewIfNeeded();
    await throneSpine.tap();
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Throne of Blood/i);
    await page.getByTestId('shelf-peek-open-btn').tap();

    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-735');
  });

  test('T2-H02: Zero horizontal overflow on mobile 390x844 across directory, spines, covers, and modal', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');
    await expectNoHorizontalOverflow(page);

    await switchShelfMode(page, 'covers');
    await expectNoHorizontalOverflow(page);

    await page.getByTestId('cover-rack-card-film-28594').scrollIntoViewIfNeeded();
    await page.getByTestId('cover-rack-card-film-28594').tap();
    await expect(page.getByTestId('disc-case-modal')).toBeVisible();
    await expectNoHorizontalOverflow(page);

    // Verify key modal controls stay within mobile viewport X bounds [0, 390]
    for (const testId of [
      'case-close-btn',
      'case-view-front-btn',
      'case-view-back-btn',
      'case-view-open-btn',
    ]) {
      const box = await page.getByTestId(testId).boundingBox();
      expect(box, `Expected boundingBox for ${testId}`).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(-1);
      expect(box!.x + box!.width).toBeLessThanOrEqual(391);
    }

    await switchCaseView(page, 'back');
    await expectNoHorizontalOverflow(page);

    await switchCaseView(page, 'open');
    await expectNoHorizontalOverflow(page);
  });

  test('T2-H03: Mobile CaseOpenSpread keeps both case-booklet and case-optical-disc accessible', async ({
    page,
  }) => {
    await gotoApp(page, 'list=top10-214&film=film-233');

    await page.getByTestId('case-view-open-btn').tap();
    await expect(page.getByTestId('case-open-spread')).toBeVisible();

    const booklet = page.getByTestId('case-booklet');
    await booklet.scrollIntoViewIfNeeded();
    await expect(booklet).toBeVisible();
    await expect(page.getByTestId('case-booklet-quote')).toBeVisible();

    const disc = page.getByTestId('case-optical-disc');
    await disc.scrollIntoViewIfNeeded();
    await expect(disc).toBeVisible();

    const discBox = await disc.boundingBox();
    expect(discBox).not.toBeNull();
    expect(discBox!.x).toBeGreaterThanOrEqual(-1);
    expect(discBox!.x + discBox!.width).toBeLessThanOrEqual(391);

    await disc.tap();
    await expect(disc).toHaveAttribute('data-spinning', 'true');
  });
});

test.describe('Suite 2I: Keyboard Accessibility, Modal Focus Trap & Focus Restoration', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page);
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('T2-I01: Escape closes modal and restores focus to exact triggering disc-spine', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    const spine = page.getByTestId('disc-spine-film-284');
    await spine.scrollIntoViewIfNeeded();
    await spine.focus();
    await expect(spine).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(page.getByTestId('disc-case-modal')).toBeVisible();
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-film-id', 'film-284');

    await closeCaseModal(page, 'escape');

    await expect(page.getByTestId('disc-spine-film-284')).toBeFocused();
  });

  test('T2-I02: Tab forward focus trap never escapes disc-case-modal', async ({ page }) => {
    await gotoApp(page, 'list=closet-530&film=film-28594');
    await expect(page.getByTestId('disc-case-modal')).toBeVisible();

    await expect
      .poll(() =>
        page.evaluate(() => {
          const modal = document.querySelector('[data-testid="disc-case-modal"]');
          return Boolean(modal && document.activeElement && modal.contains(document.activeElement));
        })
      )
      .toBe(true);

    const visitedIds = new Set<string>();
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press('Tab');
      const focusState = await page.evaluate(() => {
        const modal = document.querySelector('[data-testid="disc-case-modal"]');
        const active = document.activeElement as HTMLElement | null;
        return {
          contained: Boolean(modal && active && modal.contains(active)),
          descriptor:
            active?.getAttribute('data-testid') ||
            `${active?.tagName || 'NONE'}:${(active?.textContent || '').trim().slice(0, 24)}`,
        };
      });
      expect(focusState.contained, `Tab #${i + 1} escaped disc-case-modal`).toBe(true);
      visitedIds.add(focusState.descriptor);
    }

    expect(visitedIds.size).toBeGreaterThanOrEqual(4);
  });

  test('T2-I03: Shift+Tab reverse focus trap wraps cleanly inside disc-case-modal', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530&film=film-28594');
    await expect(page.getByTestId('disc-case-modal')).toBeVisible();

    await expect
      .poll(() =>
        page.evaluate(() => {
          const modal = document.querySelector('[data-testid="disc-case-modal"]');
          return Boolean(modal && document.activeElement && modal.contains(document.activeElement));
        })
      )
      .toBe(true);

    const visitedIds = new Set<string>();
    for (let i = 0; i < 15; i++) {
      await page.keyboard.press('Shift+Tab');
      const focusState = await page.evaluate(() => {
        const modal = document.querySelector('[data-testid="disc-case-modal"]');
        const active = document.activeElement as HTMLElement | null;
        return {
          contained: Boolean(modal && active && modal.contains(active)),
          descriptor:
            active?.getAttribute('data-testid') ||
            `${active?.tagName || 'NONE'}:${(active?.textContent || '').trim().slice(0, 24)}`,
        };
      });
      expect(focusState.contained, `Shift+Tab #${i + 1} escaped disc-case-modal`).toBe(true);
      visitedIds.add(focusState.descriptor);
    }

    expect(visitedIds.size).toBeGreaterThanOrEqual(4);
  });

  test('T2-I04: Shelf keyboard navigation clamping and Space key to open modal', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-771');

    const firstSpine = getShelfSpines(page).first();
    await firstSpine.scrollIntoViewIfNeeded();
    await firstSpine.focus();

    await page.keyboard.press('ArrowLeft');
    const staysInShelfAtStart = await page.evaluate(() => {
      const shelf = document.querySelector('[data-testid="physical-disc-shelf"]');
      return Boolean(shelf && document.activeElement && shelf.contains(document.activeElement));
    });
    expect(staysInShelfAtStart).toBe(true);

    await page.keyboard.press('End');
    await page.keyboard.press('ArrowRight');
    const focusedFilmId = await page.evaluate(() => {
      const shelf = document.querySelector('[data-testid="physical-disc-shelf"]');
      const active = document.activeElement as HTMLElement | null;
      if (!shelf || !active || !shelf.contains(active)) {
        return null;
      }
      return active.getAttribute('data-film-id');
    });
    expect(focusedFilmId).toBeTruthy();

    await page.keyboard.press('Space');
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', focusedFilmId as string);
  });
});
