import { expect, test } from '@playwright/test';
import {
  assertNoBrokenVisibleImages,
  attachErrorCollector,
  closeCaseModal,
  expectImageLoaded,
  expectNoHorizontalOverflow,
  expectUrlParams,
  getActiveListId,
  getDirectoryCards,
  getDiscCounter,
  getShelfSpines,
  getUrlParams,
  getVisibleGridListIds,
  gotoApp,
  KNOWN_CATALOG_FACTS,
  openDiscByFilmId,
  selectListFromGrid,
  selectListFromRail,
  switchCaseView,
  switchShelfMode,
  type ErrorCollector,
} from './helpers';

let collector: ErrorCollector;

test.beforeEach(async ({ page }) => {
  collector = attachErrorCollector(page);
});

test.afterEach(async () => {
  collector.assertClean();
});

test.describe('Suite 1A: Masthead, Live Metrics & Initial Catalog Load (F01, F12)', () => {
  test('T1-A01: Renders editorial masthead and gallery header without console errors', async ({
    page,
  }) => {
    await gotoApp(page);

    const header = page.getByTestId('gallery-header');
    await expect(header).toBeVisible();
    const headerText = (await header.textContent())?.trim() || '';
    expect(headerText.length).toBeGreaterThan(5);

    const brandMarkCount = await header.locator('svg, h1').count();
    expect(brandMarkCount).toBeGreaterThan(0);
  });

  test('T1-A02: Displays live catalog metrics in collection-stats', async ({ page }) => {
    await gotoApp(page);

    const stats = page.getByTestId('collection-stats');
    await expect(stats).toBeVisible();
    const statsText = (await stats.textContent()) || '';
    expect(statsText).toContain(String(KNOWN_CATALOG_FACTS.totalLists));
    expect(statsText).toContain(String(KNOWN_CATALOG_FACTS.uniqueFilms));
  });

  test('T1-A03: Bootstraps initial catalog with all 18 celebrity lists and active shelf above the fold', async ({
    page,
  }) => {
    await gotoApp(page);

    const cards = getDirectoryCards(page);
    await expect(cards).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);

    const closetCards = page.locator(
      '[data-testid="celebrity-grid"] [data-testid^="celebrity-card-"]:not([data-testid^="celebrity-card-mini-spine-"])[data-list-type="closet-picks"]'
    );
    const top10Cards = page.locator(
      '[data-testid="celebrity-grid"] [data-testid^="celebrity-card-"]:not([data-testid^="celebrity-card-mini-spine-"])[data-list-type="top-10"]'
    );
    await expect(closetCards).toHaveCount(KNOWN_CATALOG_FACTS.closetPicksCount);
    await expect(top10Cards).toHaveCount(KNOWN_CATALOG_FACTS.top10Count);

    await expect(page.getByTestId('match-count')).toContainText(
      String(KNOWN_CATALOG_FACTS.totalLists)
    );

    const stage = page.getByTestId('active-list-stage');
    await expect(stage).toBeVisible();
    await expect(stage).toHaveAttribute('data-shelf-mode', 'spines');
    const activeId = await getActiveListId(page);
    expect(activeId).toMatch(/^(closet|top10)-\d+$/);
  });

  test('T1-A04: Initial active list is synchronized across rail, grid card, and stage', async ({
    page,
  }) => {
    await gotoApp(page);

    const activeId = await getActiveListId(page);
    await expect(page.getByTestId(`celebrity-rail-item-${activeId}`)).toHaveAttribute(
      'data-active',
      'true'
    );
    await expect(page.getByTestId(`celebrity-card-${activeId}`)).toHaveAttribute(
      'data-active',
      'true'
    );

    await expect(
      page.locator('[data-testid="celebrity-rail"] [data-testid^="celebrity-rail-item-"][data-active="true"]')
    ).toHaveCount(1);
    await expect(
      page.locator(
        '[data-testid="celebrity-grid"] [data-testid^="celebrity-card-"]:not([data-testid^="celebrity-card-mini-spine-"])[data-active="true"]'
      )
    ).toHaveCount(1);
  });

  test('T1-A05: Live official Criterion portrait and cover assets render cleanly on initial view', async ({
    page,
  }) => {
    await gotoApp(page);

    const firstCardImg = getDirectoryCards(page).first().locator('img').first();
    const imgInfo = await expectImageLoaded(firstCardImg);
    expect(imgInfo.naturalWidth).toBeGreaterThan(0);

    const referrerPolicy = await firstCardImg.evaluate(
      (el) => (el as HTMLImageElement).referrerPolicy
    );
    expect(referrerPolicy).toBe('no-referrer');

    await expect
      .poll(
        async () =>
          page.evaluate(() => {
            const imgs = Array.from(
              document.querySelectorAll(
                '[data-testid="celebrity-grid"] img, [data-testid="active-list-stage"] img'
              )
            ) as HTMLImageElement[];
            return imgs.filter((img) => img.complete && img.naturalWidth > 0).length;
          }),
        { timeout: 15_000, message: 'Expected visible Criterion images to load cleanly' }
      )
      .toBeGreaterThanOrEqual(3);

    await assertNoBrokenVisibleImages(page, '[data-testid="active-list-stage"]');
    await assertNoBrokenVisibleImages(page, '[data-testid="celebrity-grid"]');
  });
});

test.describe('Suite 1B: Instant Search, Multi-Facet Filter & Sort (F02)', () => {
  test('T1-B01: Search by celebrity name filters directory and updates match-count', async ({
    page,
  }) => {
    await gotoApp(page);

    await page.getByTestId('search-input').fill('Bong Joon Ho');

    await expect(page.getByTestId('celebrity-card-closet-530')).toBeVisible();
    await expect(getDirectoryCards(page)).toHaveCount(1);
    await expect(page.getByTestId('match-count')).toContainText('1');
    await expect(page.getByTestId('search-clear-btn')).toBeVisible();
  });

  test('T1-B02: Search by film title finds all celebrity lists containing that film', async ({
    page,
  }) => {
    await gotoApp(page);

    await page.getByTestId('search-input').fill('The Red Shoes');

    await expect(page.getByTestId('celebrity-card-closet-645')).toBeVisible();
    await expect(page.getByTestId('celebrity-card-top10-214')).toBeVisible();

    await expect
      .poll(() => getDirectoryCards(page).count())
      .toBeLessThan(KNOWN_CATALOG_FACTS.totalLists);
    const visibleCount = await getDirectoryCards(page).count();
    expect(visibleCount).toBeGreaterThanOrEqual(2);
    await expect(page.getByTestId('match-count')).toContainText(String(visibleCount));
  });

  test('T1-B03: Search by director name finds matching celebrity lists', async ({ page }) => {
    await gotoApp(page);

    await page.getByTestId('search-input').fill('Akira Kurosawa');

    const expectedLists = [
      'closet-530',
      'closet-470',
      'closet-634',
      'closet-771',
      'closet-666',
    ];
    for (const listId of expectedLists) {
      await expect(page.getByTestId(`celebrity-card-${listId}`)).toBeVisible();
    }
    await expect(getDirectoryCards(page)).toHaveCount(5);
  });

  test('T1-B04: Search clear button clears query and restores all 18 lists', async ({ page }) => {
    await gotoApp(page);

    const searchInput = page.getByTestId('search-input');
    await searchInput.fill('Scorsese');
    await expect
      .poll(() => getDirectoryCards(page).count())
      .toBeLessThan(KNOWN_CATALOG_FACTS.totalLists);
    expect(await getDirectoryCards(page).count()).toBeGreaterThanOrEqual(1);

    await page.getByTestId('search-clear-btn').click();

    await expect(searchInput).toHaveValue('');
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
    await expect(page.getByTestId('match-count')).toContainText(
      String(KNOWN_CATALOG_FACTS.totalLists)
    );
  });

  test('T1-B05: List type filter pills toggle Closet Picks, Top 10, and All', async ({ page }) => {
    await gotoApp(page);

    await page.getByTestId('filter-type-top-10').click();
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.top10Count);
    await expect(page.getByTestId('celebrity-card-top10-214')).toBeVisible();
    await expect(page.getByTestId('celebrity-card-top10-115')).toBeVisible();
    await expect(page.getByTestId('celebrity-card-top10-191')).toBeVisible();
    const top10Types = await getDirectoryCards(page).evaluateAll((els) =>
      els.map((el) => el.getAttribute('data-list-type'))
    );
    expect(top10Types.every((t) => t === 'top-10')).toBe(true);

    await page.getByTestId('filter-type-closet-picks').click();
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.closetPicksCount);
    const closetTypes = await getDirectoryCards(page).evaluateAll((els) =>
      els.map((el) => el.getAttribute('data-list-type'))
    );
    expect(closetTypes.every((t) => t === 'closet-picks')).toBe(true);

    await page.getByTestId('filter-type-all').click();
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
  });

  test('T1-B06: Role filter pills filter by celebrity role and filter-role-all restores', async ({
    page,
  }) => {
    await gotoApp(page);

    await expect(page.getByTestId('filter-role-all')).toBeVisible();
    await expect(page.getByTestId('filter-role-director')).toBeVisible();

    const nonAllRolePills = page.locator(
      '[data-testid^="filter-role-"]:not([data-testid="filter-role-all"])'
    );
    const rolePillCount = await nonAllRolePills.count();
    expect(rolePillCount).toBeGreaterThanOrEqual(2);

    await nonAllRolePills.first().click();
    await expect
      .poll(() => getDirectoryCards(page).count())
      .toBeLessThan(KNOWN_CATALOG_FACTS.totalLists);
    const filteredCount = await getDirectoryCards(page).count();
    expect(filteredCount).toBeGreaterThanOrEqual(1);
    await expect(page.getByTestId('match-count')).toContainText(String(filteredCount));

    await page.getByTestId('filter-role-all').click();
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
  });

  test('T1-B07: Sort selector reorders directory for picks-desc, name-asc, and reset-filters-btn resets', async ({
    page,
  }) => {
    await gotoApp(page);

    const sortSelect = page.getByTestId('sort-select');
    await sortSelect.selectOption('picks-desc');
    await expect
      .poll(async () => (await getVisibleGridListIds(page)).slice(0, 2))
      .toEqual(['closet-944', 'closet-470']);

    await sortSelect.selectOption('name-asc');
    await expect
      .poll(async () => {
        const ids = await getVisibleGridListIds(page);
        return [ids[0], ids[ids.length - 1]];
      })
      .toEqual(['closet-666', 'closet-634']);

    await page.getByTestId('filter-type-closet-picks').click();
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.closetPicksCount);

    await page.getByTestId('reset-filters-btn').first().click();
    await expect(sortSelect).toHaveValue('featured');
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
  });
});

test.describe('Suite 1C: Celebrity Browser — Rail, Grid & Mini-Spines (F03, F04)', () => {
  test('T1-C01: Clicking a celebrity-card switches the Active Stage to that list', async ({
    page,
  }) => {
    await gotoApp(page);

    await selectListFromGrid(page, 'closet-470');
    await expect(page.getByTestId('active-list-title')).toContainText(/Barry Jenkins/i);
    await expect(getShelfSpines(page)).toHaveCount(17);
  });

  test('T1-C02: Clicking a celebrity-rail-item switches the Active Stage immediately', async ({
    page,
  }) => {
    await gotoApp(page);

    await selectListFromRail(page, 'top10-214');
    await expect(page.getByTestId('active-list-title')).toContainText(/Martin Scorsese/i);
    await expect(getShelfSpines(page)).toHaveCount(10);
  });

  test('T1-C03: Clicking a mini-spine switches list AND opens that disc 3D case', async ({
    page,
  }) => {
    await gotoApp(page);

    const miniSpine = page
      .locator('[data-testid^="celebrity-card-mini-spine-closet-771-"]')
      .first();
    await miniSpine.scrollIntoViewIfNeeded();
    await expect(miniSpine).toBeVisible();

    const testId = await miniSpine.getAttribute('data-testid');
    expect(testId).toMatch(/^celebrity-card-mini-spine-closet-771-/);
    const filmId = (testId as string).replace(/^celebrity-card-mini-spine-closet-771-/, '');

    await miniSpine.click();

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-771'
    );
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', filmId);
    await expect(modal).toHaveAttribute('data-case-view', 'front');
  });

  test('T1-C04: Celebrity cards render official metadata and mini-spine strips', async ({
    page,
  }) => {
    await gotoApp(page);

    const bongCard = page.getByTestId('celebrity-card-closet-530');
    await expect(bongCard).toBeVisible();
    await expect(bongCard).toContainText(/Bong Joon Ho/i);
    await expect(bongCard).toContainText('11');
    expect(
      await bongCard.locator('[data-testid^="celebrity-card-mini-spine-closet-530-"]').count()
    ).toBeGreaterThanOrEqual(1);
    expect(await bongCard.locator('img').count()).toBeGreaterThanOrEqual(1);

    const scorseseCard = page.getByTestId('celebrity-card-top10-214');
    await expect(scorseseCard).toBeVisible();
    await expect(scorseseCard).toContainText(/Martin Scorsese/i);
    await expect(scorseseCard).toContainText('10');
    expect(
      await scorseseCard
        .locator('[data-testid^="celebrity-card-mini-spine-top10-214-"]')
        .count()
    ).toBeGreaterThanOrEqual(1);
  });

  test('T1-C05: Active stage next-list-btn and prev-list-btn navigate sequentially', async ({
    page,
  }) => {
    await gotoApp(page);

    const id0 = await getActiveListId(page);
    await page.getByTestId('next-list-btn').click();

    await expect(page.getByTestId('active-list-stage')).not.toHaveAttribute('data-list-id', id0);
    const id1 = await getActiveListId(page);
    expect(id1).not.toBe(id0);
    await expect(page.getByTestId(`celebrity-rail-item-${id1}`)).toHaveAttribute(
      'data-active',
      'true'
    );

    await page.getByTestId('prev-list-btn').click();
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute('data-list-id', id0);
  });

  test('T1-C06: Active stage official links match list type (Vimeo on Closet Picks only)', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    const officialLink = page.getByTestId('active-list-official-link');
    await expect(officialLink).toBeVisible();
    await expect(officialLink).toHaveAttribute(
      'href',
      /^https:\/\/www\.criterion\.com\/shop\/collection\/530/i
    );
    await expect(officialLink).toHaveAttribute('target', '_blank');

    const vimeoLink = page.getByTestId('active-list-vimeo-link');
    await expect(vimeoLink).toBeVisible();
    await expect(vimeoLink).toHaveAttribute('href', /^https:\/\/vimeo\.com\/769120341$/);

    await selectListFromGrid(page, 'top10-214');
    await expect(officialLink).toHaveAttribute(
      'href',
      /^https:\/\/www\.criterion\.com\/current\/top-10-lists\/214/i
    );
    await expect(page.getByTestId('active-list-vimeo-link')).toHaveCount(0);
  });
});

test.describe('Suite 1D: Active Stage & Tactile Physical Disc Shelf (F04, F05, F06)', () => {
  test('T1-D01: Physical disc shelf renders upright 3D spines for every pick in active list', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    await expect(page.getByTestId('physical-disc-shelf')).toBeVisible();
    await expect(getShelfSpines(page)).toHaveCount(11);

    const tessSpine = page.getByTestId('disc-spine-film-28594');
    await expect(tessSpine).toBeVisible();
    await expect(tessSpine).toHaveAttribute('data-film-id', 'film-28594');
    await expect(tessSpine).toHaveAttribute('data-spine-number', '697');
  });

  test('T1-D02: Hovering a disc spine pulls it out and updates shelf-peek-bar', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    const tokyoSpine = page.getByTestId('disc-spine-film-284');
    await tokyoSpine.scrollIntoViewIfNeeded();
    await tokyoSpine.hover();

    await expect(tokyoSpine).toHaveAttribute('data-pulled', 'true');
    await expect(page.getByTestId('shelf-peek-bar')).toBeVisible();
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Tokyo Story/i);
  });

  test('T1-D03: Clicking shelf-peek-open-btn opens the 3D Case Modal for the peeked disc', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    const throneSpine = page.getByTestId('disc-spine-film-735');
    await throneSpine.scrollIntoViewIfNeeded();
    await throneSpine.hover();
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Throne of Blood/i);

    await page.getByTestId('shelf-peek-open-btn').click();

    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-735');
    await expect(modal).toHaveAttribute('data-case-view', 'front');
  });

  test('T1-D04: Clicking a disc spine directly opens its 3D Case Modal and marks data-selected', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    await openDiscByFilmId(page, 'film-28594');
    await expect(page.getByTestId('disc-spine-film-28594')).toHaveAttribute(
      'data-selected',
      'true'
    );
  });

  test('T1-D05: Keyboard navigation on physical-disc-shelf (ArrowRight, End, Home, Enter)', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    const firstSpine = page.getByTestId('disc-spine-film-28594');
    await firstSpine.scrollIntoViewIfNeeded();
    await firstSpine.focus();
    await expect(firstSpine).toBeFocused();

    await page.keyboard.press('ArrowRight');
    const secondSpine = page.getByTestId('disc-spine-film-284');
    await expect(secondSpine).toBeFocused();
    await expect(secondSpine).toHaveAttribute('data-pulled', 'true');
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Tokyo Story/i);

    await page.keyboard.press('End');
    const lastSpine = page.getByTestId('disc-spine-film-28051');
    await expect(lastSpine).toBeFocused();

    await page.keyboard.press('Home');
    await expect(firstSpine).toBeFocused();

    await page.keyboard.press('Enter');
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-28594');
  });

  test('T1-D06: Toggling Shelf Mode switches cleanly between Spines and Covers', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-771');

    await switchShelfMode(page, 'covers');
    const coverCards = page.locator(
      '[data-testid="cover-rack-grid"] [data-testid^="cover-rack-card-"]'
    );
    await expect(coverCards).toHaveCount(7);
    await expect(page.getByTestId('cover-rack-card-film-165')).toHaveAttribute(
      'data-film-id',
      'film-165'
    );
    await expect(page.getByTestId('physical-disc-shelf')).toBeHidden();

    await switchShelfMode(page, 'spines');
    await expect(getShelfSpines(page)).toHaveCount(7);
    await expect(page.getByTestId('cover-rack-grid')).toBeHidden();
  });

  test('T1-D07: Clicking a card in CoverRackGrid opens the corresponding 3D Case Modal', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-771');

    await switchShelfMode(page, 'covers');
    await openDiscByFilmId(page, 'film-165');

    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-case-view', 'front');
    await expect(page.getByTestId('film-details-panel')).toContainText(/Seven Samurai/i);
  });
});

test.describe('Suite 1E: Interactive 3D Scanavo Case Viewer (F07, F08, F09)', () => {
  test('T1-E01: Case Viewer opens in front view with accessible dialog semantics and official cover', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-771&film=film-165');

    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('role', 'dialog');
    await expect(modal).toHaveAttribute('aria-modal', 'true');
    await expect(modal).toHaveAttribute('data-film-id', 'film-165');
    await expect(modal).toHaveAttribute('data-case-view', 'front');
    await expect(page.getByTestId('criterion-case-3d')).toHaveAttribute('data-view', 'front');
    await expect(page.getByTestId('case-front-face')).toBeVisible();

    const posterInfo = await expectImageLoaded(page.getByTestId('case-poster-img'));
    const ratio = posterInfo.naturalWidth / posterInfo.naturalHeight;
    expect(ratio).toBeGreaterThanOrEqual(0.75);
    expect(ratio).toBeLessThanOrEqual(0.86);
  });

  test('T1-E02: Authentic top-right edition sticker renders on 4K UHD editions', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-771&film=film-165');

    const frontFace = page.getByTestId('case-front-face');
    const sticker = page.getByTestId('case-edition-sticker');
    await expect(frontFace).toBeVisible();
    await expect(sticker).toBeVisible();

    const faceBox = await frontFace.boundingBox();
    const stickerBox = await sticker.boundingBox();
    expect(faceBox).not.toBeNull();
    expect(stickerBox).not.toBeNull();

    const stickerCenterX = stickerBox!.x + stickerBox!.width / 2;
    const stickerCenterY = stickerBox!.y + stickerBox!.height / 2;
    const faceMidX = faceBox!.x + faceBox!.width / 2;
    const faceMidY = faceBox!.y + faceBox!.height / 2;

    expect(stickerCenterX).toBeGreaterThan(faceMidX);
    expect(stickerCenterY).toBeLessThan(faceMidY);
  });

  test('T1-E03: Switching to back view flips 3D case and reveals synopsis, features, specs, and SVG barcode', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-771&film=film-165');

    await switchCaseView(page, 'back');

    const synopsis = page.getByTestId('case-back-synopsis');
    await expect(synopsis).toBeVisible();
    expect(((await synopsis.textContent()) || '').trim().length).toBeGreaterThan(20);

    await expect(page.getByTestId('case-back-features')).toBeVisible();
    const specs = page.getByTestId('case-back-specs');
    await expect(specs).toBeVisible();
    await expect(specs).toContainText(/1954|Japan|207/i);

    const barcode = page.getByTestId('case-back-barcode');
    await expect(barcode).toBeVisible();
    const barCount = await barcode.locator('rect').count();
    expect(barCount).toBeGreaterThanOrEqual(10);
  });

  test('T1-E04: Switching to open view reveals hinged Scanavo spread with Booklet and Optical Disc', async ({
    page,
  }) => {
    await gotoApp(page, 'list=top10-214&film=film-233');

    await switchCaseView(page, 'open');

    await expect(page.getByTestId('case-booklet')).toBeVisible();
    const quote = page.getByTestId('case-booklet-quote');
    await expect(quote).toBeVisible();
    await expect(quote).toContainText(/said and written|picture over the years|once a year|greatest/i);

    const disc = page.getByTestId('case-optical-disc');
    await expect(disc).toBeVisible();
    await expect(disc).toHaveAttribute('data-spinning', 'false');
  });

  test('T1-E05: Clicking case-optical-disc toggles spinning state', async ({ page }) => {
    await gotoApp(page, 'list=top10-214&film=film-233');

    await switchCaseView(page, 'open');
    const disc = page.getByTestId('case-optical-disc');
    await expect(disc).toHaveAttribute('data-spinning', 'false');

    await disc.click();
    await expect(disc).toHaveAttribute('data-spinning', 'true');

    await disc.click();
    await expect(disc).toHaveAttribute('data-spinning', 'false');
  });

  test('T1-E06: Modal keyboard shortcuts switch case views (1/F, 2/B, 3/O)', async ({ page }) => {
    await gotoApp(page, 'list=closet-771&film=film-165');

    const modal = page.getByTestId('disc-case-modal');
    const case3d = page.getByTestId('criterion-case-3d');

    const sequence: Array<{ key: string; expected: 'front' | 'back' | 'open' }> = [
      { key: '2', expected: 'back' },
      { key: '3', expected: 'open' },
      { key: '1', expected: 'front' },
      { key: 'b', expected: 'back' },
      { key: 'o', expected: 'open' },
      { key: 'f', expected: 'front' },
    ];

    for (const step of sequence) {
      await page.keyboard.press(step.key);
      await expect(modal).toHaveAttribute('data-case-view', step.expected);
      await expect(case3d).toHaveAttribute('data-view', step.expected);
    }
  });

  test('T1-E07: Clicking case-close-btn closes the 3D Case Viewer modal cleanly', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    await openDiscByFilmId(page, 'film-28594');
    await closeCaseModal(page, 'button');
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-530'
    );
  });
});

test.describe('Suite 1F: Official Film Metadata Panel, Cross-Links & Disc Stepping (F10)', () => {
  test('T1-F01: film-details-panel displays official Criterion metadata and external link', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530&film=film-28594');

    const panel = page.getByTestId('film-details-panel');
    await expect(panel).toBeVisible();
    await expect(panel).toContainText(/Tess/i);
    await expect(panel).toContainText(/Roman Polanski/i);
    await expect(panel).toContainText('697');

    const link = page.getByTestId('film-official-link');
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute(
      'href',
      /^https:\/\/www\.criterion\.com\/films\/28594-tess/i
    );
    await expect(link).toHaveAttribute('target', '_blank');
  });

  test('T1-F02: Top 10 disc displays celebrity verbatim essay/quote in details panel and booklet', async ({
    page,
  }) => {
    await gotoApp(page, 'list=top10-214&film=film-150');

    await expect(page.getByTestId('film-details-panel')).toContainText(/Fellini|La dolce vita/i);

    await switchCaseView(page, 'open');
    const quote = page.getByTestId('case-booklet-quote');
    await expect(quote).toBeVisible();
    expect(((await quote.textContent()) || '').trim().length).toBeGreaterThan(20);
  });

  test('T1-F03: Also Picked By cross-list pills render for overlapping films and exclude current list', async ({
    page,
  }) => {
    await gotoApp(page, 'list=top10-214&film=film-150');

    await expect(page.getByTestId('also-picked-by-closet-618')).toBeVisible();
    await expect(page.getByTestId('also-picked-by-closet-823')).toBeVisible();
    await expect(page.getByTestId('also-picked-by-top10-214')).toHaveCount(0);
  });

  test('T1-F04: Clicking an also-picked-by pill jumps to that list keeping the same film open', async ({
    page,
  }) => {
    await gotoApp(page, 'list=top10-214&film=film-150');

    await page.getByTestId('also-picked-by-closet-618').click();

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-618'
    );
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-film-id', 'film-150');

    const counter = await getDiscCounter(page);
    expect(counter.total).toBe(12);
    expect(counter.current).toBeGreaterThanOrEqual(1);
    expect(counter.current).toBeLessThanOrEqual(12);

    await expect(page.getByTestId('also-picked-by-top10-214')).toBeVisible();
    await expect(page.getByTestId('also-picked-by-closet-618')).toHaveCount(0);

    await expectUrlParams(page, { list: 'closet-618', film: 'film-150' });
  });

  test('T1-F05: case-next-disc-btn and case-prev-disc-btn step through picks and update counter', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530&film=film-28594');

    expect(await getDiscCounter(page)).toEqual({ current: 1, total: 11 });

    await page.getByTestId('case-next-disc-btn').click();
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-film-id', 'film-284');
    expect(await getDiscCounter(page)).toEqual({ current: 2, total: 11 });

    await page.getByTestId('case-prev-disc-btn').click();
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-film-id', 'film-28594');
    expect(await getDiscCounter(page)).toEqual({ current: 1, total: 11 });
  });

  test('T1-F06: ArrowRight and ArrowLeft inside modal step discs and reset case view to front', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530&film=film-28594');

    await switchCaseView(page, 'back');

    await page.keyboard.press('ArrowRight');
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toHaveAttribute('data-film-id', 'film-284');
    await expect(modal).toHaveAttribute('data-case-view', 'front');
    await expect(page.getByTestId('criterion-case-3d')).toHaveAttribute('data-view', 'front');
    expect(await getDiscCounter(page)).toEqual({ current: 2, total: 11 });

    await page.keyboard.press('ArrowLeft');
    await expect(modal).toHaveAttribute('data-film-id', 'film-28594');
    expect(await getDiscCounter(page)).toEqual({ current: 1, total: 11 });
  });
});

test.describe('Suite 1G: URL Deep-Linking, Persistence & Core A11y (F11, F12)', () => {
  test('T1-G01: Deep-linking ?list=closet-645 opens Guillermo del Toro shelf with modal closed', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-645');

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-645'
    );
    await expect(page.getByTestId('disc-case-modal')).toHaveCount(0);
    await expect(getShelfSpines(page)).toHaveCount(8);
  });

  test('T1-G02: Deep-linking ?list=closet-771&film=film-165 opens Denis Villeneuve shelf with modal open', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-771&film=film-165');

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-771'
    );
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-165');
    await expect(modal).toHaveAttribute('data-case-view', 'front');
  });

  test('T1-G03: Switching list and opening/closing disc synchronizes window.location.search', async ({
    page,
  }) => {
    await gotoApp(page);

    await selectListFromGrid(page, 'closet-618');
    await expectUrlParams(page, { list: 'closet-618', film: null });

    await openDiscByFilmId(page, 'film-150');
    await expectUrlParams(page, { list: 'closet-618', film: 'film-150' });

    await closeCaseModal(page, 'button');
    await expectUrlParams(page, { list: 'closet-618', film: null });
  });

  test('T1-G04: Page reload preserves deep-linked list and open disc case', async ({ page }) => {
    await gotoApp(page, 'list=closet-530');
    await openDiscByFilmId(page, 'film-735');
    await expectUrlParams(page, { list: 'closet-530', film: 'film-735' });

    await page.reload({ waitUntil: 'domcontentloaded' });

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-530'
    );
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-735');
  });

  test('T1-G05: Pressing Escape closes the Case Viewer modal cleanly and removes film param', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    await openDiscByFilmId(page, 'film-28594');
    await closeCaseModal(page, 'escape');

    await expect.poll(() => getUrlParams(page).film).toBeNull();
  });

  test('T1-G06: Desktop viewport (1440x900) renders without horizontal overflow across shelf, covers, and modal', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await gotoApp(page, 'list=closet-530');
    await expectNoHorizontalOverflow(page);

    await switchShelfMode(page, 'covers');
    await expectNoHorizontalOverflow(page);

    await openDiscByFilmId(page, 'film-28594');
    await expectNoHorizontalOverflow(page);

    await switchCaseView(page, 'back');
    await expectNoHorizontalOverflow(page);

    await switchCaseView(page, 'open');
    await expectNoHorizontalOverflow(page);
  });
});
