import { expect, test } from '@playwright/test';
import {
  assertNoBrokenVisibleImages,
  attachErrorCollector,
  blockCriterionImages,
  closeCaseModal,
  expectImageLoaded,
  expectNoHorizontalOverflow,
  expectUrlParams,
  getActiveListId,
  getDirectoryCards,
  getDiscCounter,
  getShelfSpines,
  getVisibleGridListIds,
  gotoApp,
  KNOWN_CATALOG_FACTS,
  openDiscByFilmId,
  openFirstDisc,
  selectListFromGrid,
  selectListFromRail,
  switchCaseView,
  switchShelfMode,
  type ErrorCollector,
} from './helpers';

test.describe('Tier 4: Realistic End-User Application Scenarios (Desktop)', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page);
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('Scenario 1: Cinephile browsing Bong Joon Ho Closet Picks physically on the shelf', async ({
    page,
  }) => {
    const requestedScripts: string[] = [];
    page.on('request', (req) => {
      if (req.resourceType() === 'script') {
        requestedScripts.push(req.url());
      }
    });

    await gotoApp(page);

    // 1. Inspect archive match-count, initial 18-card bootstrap, and verify full archive chunk is NOT eagerly downloaded
    await expect(page.getByTestId('match-count')).toContainText(
      String(KNOWN_CATALOG_FACTS.totalLists)
    );
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.gridPageSize);
    expect(
      requestedScripts.some((url) => url.includes('criterion-catalog')),
      'Full 713-list criterion-catalog chunk must NOT load eagerly on initial / visit'
    ).toBe(false);

    // 2. Select Bong Joon Ho's Closet Picks and verify official + Vimeo links & 11 spines
    await selectListFromGrid(page, 'closet-530');
    await expect(page.getByTestId('active-list-title')).toContainText(/Bong Joon Ho/i);
    await expect(page.getByTestId('active-list-official-link')).toHaveAttribute(
      'href',
      /criterion\.com/i
    );
    await expect(page.getByTestId('active-list-vimeo-link')).toHaveAttribute('href', /vimeo\.com/i);
    await expect(getShelfSpines(page)).toHaveCount(11);

    // 3. Hover multiple spines and verify physical pull-out + ShelfPeekBar updates
    const tessSpine = page.getByTestId('disc-spine-film-28594');
    await tessSpine.scrollIntoViewIfNeeded();
    await tessSpine.hover();
    await expect(tessSpine).toHaveAttribute('data-pulled', 'true');
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Tess/i);

    const throneSpine = page.getByTestId('disc-spine-film-735');
    await throneSpine.scrollIntoViewIfNeeded();
    await throneSpine.hover();
    await expect(throneSpine).toHaveAttribute('data-pulled', 'true');
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Throne of Blood/i);

    // 4. Hover back to Tess and open via ShelfPeekBar CTA
    await tessSpine.hover();
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Tess/i);
    await page.getByTestId('shelf-peek-open-btn').click();

    // 5. Inspect Front Cover, live official artwork, and details panel
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-28594');
    await expect(modal).toHaveAttribute('data-case-view', 'front');

    await expectImageLoaded(page.getByTestId('case-poster-img'));
    const detailsPanel = page.getByTestId('film-details-panel');
    await expect(detailsPanel).toContainText(/Roman Polanski/i);
    await expect(detailsPanel).toContainText('697');

    // 6. Flip to Back Cover and inspect synopsis, specs, and SVG barcode
    await switchCaseView(page, 'back');
    await expect(page.getByTestId('case-back-synopsis')).toContainText(/Tess|Hardy|Polanski/i);
    await expect(page.getByTestId('case-back-specs')).toBeVisible();
    expect(await page.getByTestId('case-back-barcode').locator('rect').count()).toBeGreaterThanOrEqual(10);

    // 7. Open Case Spread and spin the Optical Disc
    await switchCaseView(page, 'open');
    await expect(page.getByTestId('case-booklet')).toBeVisible();
    const disc = page.getByTestId('case-optical-disc');
    await disc.click();
    await expect(disc).toHaveAttribute('data-spinning', 'true');

    // 8. Step sequentially through Tokyo Story (2/11) and Throne of Blood (3/11)
    await page.getByTestId('case-next-disc-btn').click();
    await expect(modal).toHaveAttribute('data-film-id', 'film-284');
    await expect(modal).toHaveAttribute('data-case-view', 'front');
    expect(await getDiscCounter(page)).toEqual({ current: 2, total: 11 });

    await page.getByTestId('case-next-disc-btn').click();
    await expect(modal).toHaveAttribute('data-film-id', 'film-735');
    await expect(modal).toHaveAttribute('data-case-view', 'front');
    expect(await getDiscCounter(page)).toEqual({ current: 3, total: 11 });

    await closeCaseModal(page, 'button');
  });

  test('Scenario 2: Reading Martin Scorsese Top 10 verbatim essays inside the Open Case Booklet', async ({
    page,
  }) => {
    await gotoApp(page);

    // 1. Filter specifically for Criterion Top 10 lists
    await page.getByTestId('filter-type-top-10').click();
    await expect(page.getByTestId('match-count')).toContainText(
      String(KNOWN_CATALOG_FACTS.top10Count)
    );
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.gridPageSize);

    // 2. Activate Martin Scorsese's Top 10 (no Vimeo link, 10 ranked picks)
    await selectListFromGrid(page, 'top10-214');
    await expect(page.getByTestId('active-list-title')).toContainText(/Martin Scorsese/i);
    await expect(page.getByTestId('active-list-vimeo-link')).toHaveCount(0);
    await expect(getShelfSpines(page)).toHaveCount(10);

    // 3. Open Rank #1 (Paisan) and inspect official Criterion link
    await openDiscByFilmId(page, 'film-2415');
    expect(await getDiscCounter(page)).toEqual({ current: 1, total: 10 });
    const officialLink = page.getByTestId('film-official-link');
    await expect(officialLink).toHaveAttribute('href', /^https:\/\/www\.criterion\.com\/films\//i);
    await expect(officialLink).toHaveAttribute('target', '_blank');

    // 4. Open case booklet to read Scorsese's verbatim Paisan essay
    await switchCaseView(page, 'open');
    const quoteEl = page.getByTestId('case-booklet-quote');
    await expect(quoteEl).toBeVisible();
    const paisanQuote = (await quoteEl.textContent())?.trim() || '';
    expect(paisanQuote).toMatch(/Voyage to Italy|Italian cinema|Rossellini/i);

    // 5. Step forward to Rank #2 (The Red Shoes) and read distinct verbatim essay
    await page.getByTestId('case-next-disc-btn').click();
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-film-id', 'film-233');
    expect(await getDiscCounter(page)).toEqual({ current: 2, total: 10 });

    await switchCaseView(page, 'open');
    const redShoesQuote = (await quoteEl.textContent())?.trim() || '';
    expect(redShoesQuote).not.toBe(paisanQuote);
    expect(redShoesQuote).toMatch(/said and written|picture over the years|once a year|greatest/i);

    // 6. Verify external Criterion link attributes
    await expect(officialLink).toHaveAttribute('target', '_blank');
    const rel = (await officialLink.getAttribute('rel')) || '';
    expect(rel).toMatch(/noopener/i);

    await closeCaseModal(page, 'button');
  });

  test('Scenario 3: Cross-director cinema discovery via Also Picked By jumps on 8½', async ({
    page,
  }) => {
    await gotoApp(page);

    // 1. Select Willem Dafoe's Closet Picks (12 picks) and open 8½
    await selectListFromGrid(page, 'closet-618');
    await expect(getShelfSpines(page)).toHaveCount(12);
    await openDiscByFilmId(page, 'film-150');

    await expect(page.getByTestId('film-details-panel')).toContainText(/Federico Fellini/i);
    await expect(page.getByTestId('also-picked-by-top10-214')).toBeVisible();
    await expect(page.getByTestId('also-picked-by-closet-823')).toBeVisible();

    // 2. Jump directly to Martin Scorsese's Top 10 list
    await page.getByTestId('also-picked-by-top10-214').click();
    await expect(page.getByTestId('disc-case-modal')).toHaveCount(0);
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'top10-214'
    );

    // Open 8½ on Scorsese's shelf and verify full two-paragraph verbatim note
    await openDiscByFilmId(page, 'film-150');
    expect(await getDiscCounter(page)).toEqual({ current: 8, total: 10 });

    await switchCaseView(page, 'open');
    await expect(page.getByTestId('case-booklet-quote')).toContainText(/Fellini|La dolce vita/i);

    await expect(page.getByTestId('also-picked-by-top10-214')).toHaveCount(0);
    await expect(page.getByTestId('also-picked-by-closet-618')).toBeVisible();
    await expect(page.getByTestId('also-picked-by-closet-823')).toBeVisible();

    // 3. Jump directly to Michael Cera's Closet Picks (9 picks)
    await page.getByTestId('also-picked-by-closet-823').click();
    await expect(page.getByTestId('disc-case-modal')).toHaveCount(0);
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-823'
    );
    await expectUrlParams(page, { list: 'closet-823', film: null });

    // 4. Verify Michael Cera's 9-disc shelf containing 8½
    await expect(page.getByTestId('active-list-title')).toContainText(/Michael Cera/i);
    await expect(getShelfSpines(page)).toHaveCount(9);
    await expect(page.getByTestId('disc-spine-film-150')).toBeVisible();
  });

  test('Scenario 5: Keyboard-only power user navigates shelf, 3D modal, focus trap, and Escape focus restore', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    // 1. Focus first spine and navigate right twice
    const spines = getShelfSpines(page);
    const totalSpines = await spines.count();
    expect(totalSpines).toBe(11);

    await spines.first().scrollIntoViewIfNeeded();
    await spines.first().focus();
    await expect(spines.first()).toBeFocused();

    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    const thirdSpine = spines.nth(2);
    await expect(thirdSpine).toBeFocused();
    await expect(thirdSpine).toHaveAttribute('data-pulled', 'true');
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Throne of Blood/i);

    // 2. End jumps to last spine, Home jumps back to first
    await page.keyboard.press('End');
    await expect(spines.nth(totalSpines - 1)).toBeFocused();
    await page.keyboard.press('Home');
    await expect(spines.first()).toBeFocused();

    // 3. Move to 2nd spine and open via Enter
    await page.keyboard.press('ArrowRight');
    const secondSpine = spines.nth(1);
    await expect(secondSpine).toBeFocused();
    const secondFilmId = await secondSpine.getAttribute('data-film-id');
    expect(secondFilmId).toBe('film-284');

    await page.keyboard.press('Enter');
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-284');
    await expect(modal).toHaveAttribute('data-case-view', 'front');

    // 4. Switch 3D views via keyboard shortcuts (2 -> back, 3 -> open, 1 -> front)
    await page.keyboard.press('2');
    await expect(modal).toHaveAttribute('data-case-view', 'back');
    await page.keyboard.press('3');
    await expect(modal).toHaveAttribute('data-case-view', 'open');
    await page.keyboard.press('1');
    await expect(modal).toHaveAttribute('data-case-view', 'front');

    // 5. Step discs via ArrowRight -> Pick #3, ArrowLeft -> Pick #2
    await page.keyboard.press('ArrowRight');
    await expect(modal).toHaveAttribute('data-film-id', 'film-735');
    expect(await getDiscCounter(page)).toEqual({ current: 3, total: 11 });

    await page.keyboard.press('ArrowLeft');
    await expect(modal).toHaveAttribute('data-film-id', 'film-284');
    expect(await getDiscCounter(page)).toEqual({ current: 2, total: 11 });

    // 6. Verify forward Tab and reverse Shift+Tab stay trapped inside modal
    await expect
      .poll(() =>
        page.evaluate(() => {
          const m = document.querySelector('[data-testid="disc-case-modal"]');
          return Boolean(m && document.activeElement && m.contains(document.activeElement));
        })
      )
      .toBe(true);

    for (let i = 0; i < 15; i++) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() => {
        const m = document.querySelector('[data-testid="disc-case-modal"]');
        return Boolean(m && document.activeElement && m.contains(document.activeElement));
      });
      expect(inside, `Tab #${i + 1} escaped modal`).toBe(true);
    }
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press('Shift+Tab');
      const inside = await page.evaluate(() => {
        const m = document.querySelector('[data-testid="disc-case-modal"]');
        return Boolean(m && document.activeElement && m.contains(document.activeElement));
      });
      expect(inside, `Shift+Tab #${i + 1} escaped modal`).toBe(true);
    }

    // 7. Escape closes modal and restores focus to triggering spine
    await closeCaseModal(page, 'escape');
    await expect(page.getByTestId('disc-spine-film-284')).toBeFocused();
  });

  test('Scenario 7: Curatorial discovery via multi-facet sort, mini-spine direct launch, and quick-switch rail', async ({
    page,
  }) => {
    await gotoApp(page);

    // 1. Filter Closet Picks (439 lists) and sort by most picks (picks-desc)
    await page.getByTestId('filter-type-closet-picks').click();
    await expect(page.getByTestId('match-count')).toContainText(
      String(KNOWN_CATALOG_FACTS.closetPicksCount)
    );
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.gridPageSize);

    await page.getByTestId('sort-select').selectOption('picks-desc');
    const sortedIds = await getVisibleGridListIds(page);
    expect(sortedIds.length).toBe(KNOWN_CATALOG_FACTS.gridPageSize);

    // 2. Direct-launch a disc from the first sorted card's miniature spine strip
    const firstSortedId = sortedIds[0];
    const firstMiniSpine = page
      .locator(`[data-testid^="celebrity-card-mini-spine-${firstSortedId}-"]`)
      .first();
    await firstMiniSpine.scrollIntoViewIfNeeded();
    const miniTestId = await firstMiniSpine.getAttribute('data-testid');
    expect(miniTestId).toMatch(new RegExp(`^celebrity-card-mini-spine-${firstSortedId}-`));
    const launchedFilmId = (miniTestId as string).replace(
      new RegExp(`^celebrity-card-mini-spine-${firstSortedId}-`),
      ''
    );

    await firstMiniSpine.click();

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      firstSortedId
    );
    await expect(page.getByTestId('disc-case-modal')).toBeVisible();
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      launchedFilmId
    );
    await expectUrlParams(page, { list: firstSortedId, film: launchedFilmId });

    // 3. Close modal onto the sorted list's shelf
    await closeCaseModal(page, 'button');
    expect(await getShelfSpines(page).count()).toBeGreaterThanOrEqual(20);

    // 4. Hop to Sofia Coppola & Marc Jacobs via Quick-Switch Rail (20 discs)
    await selectListFromRail(page, 'closet-944');
    await expect(page.getByTestId('active-list-title')).toContainText(/Sofia Coppola/i);
    await expect(getShelfSpines(page)).toHaveCount(20);

    // 5. Reset filters back to full 713-list archive (paginated first page of 36)
    await page.getByTestId('reset-filters-btn').first().click();
    await expect(page.getByTestId('match-count')).toContainText(
      String(KNOWN_CATALOG_FACTS.totalLists)
    );
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.gridPageSize);
  });
});

test.describe('Scenario 4: Mobile Touch Visitor (390x844)', () => {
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

  test('Mobile touch visitor searches Kurosawa, taps shelf & covers, and inspects 3D case without overflow', async ({
    page,
  }) => {
    await gotoApp(page);
    await expectNoHorizontalOverflow(page);

    // 1. Search "Kurosawa" on mobile
    await page.getByTestId('search-input').fill('Kurosawa');
    await expect
      .poll(async () => {
        const count = await getDirectoryCards(page).count();
        return count >= 5 && count < KNOWN_CATALOG_FACTS.totalLists;
      })
      .toBe(true);
    await expectNoHorizontalOverflow(page);

    // 2. Tap Denis Villeneuve's card
    const villeneuveCard = page.getByTestId('celebrity-card-closet-771');
    await villeneuveCard.scrollIntoViewIfNeeded();
    await villeneuveCard.tap();
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-771'
    );
    await expect(getShelfSpines(page)).toHaveCount(7);

    // 3. Mobile tap-to-peek -> tap-to-open on Seven Samurai
    const sevenSamuraiSpine = page.getByTestId('disc-spine-film-165');
    await sevenSamuraiSpine.scrollIntoViewIfNeeded();
    await sevenSamuraiSpine.tap();
    await expect(sevenSamuraiSpine).toHaveAttribute('data-pulled', 'true');
    await expect(page.getByTestId('shelf-peek-title')).toContainText(/Seven Samurai/i);

    const modal = page.getByTestId('disc-case-modal');
    if ((await modal.count()) === 0) {
      await sevenSamuraiSpine.tap();
    }
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-165');
    await expectNoHorizontalOverflow(page);

    // 4. Inspect Back and Open views on mobile
    await page.getByTestId('case-view-back-btn').tap();
    await expect(page.getByTestId('case-back-face')).toBeVisible();
    await expectNoHorizontalOverflow(page);

    await page.getByTestId('case-view-open-btn').tap();
    await expect(page.getByTestId('case-open-spread')).toBeVisible();
    await expectNoHorizontalOverflow(page);

    await page.getByTestId('case-close-btn').tap();
    await expect(modal).toBeHidden();

    // 5. Switch to Covers mode and tap a cover card directly
    await page.getByTestId('shelf-mode-covers-btn').tap();
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-shelf-mode',
      'covers'
    );
    await expect(page.getByTestId('cover-rack-grid')).toBeVisible();
    await expectNoHorizontalOverflow(page);

    const coverCard = page.getByTestId('cover-rack-card-boxset-844');
    await coverCard.scrollIntoViewIfNeeded();
    await coverCard.tap();
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'boxset-844');
    await expectNoHorizontalOverflow(page);

    await page.getByTestId('case-close-btn').tap();
    await expect(modal).toBeHidden();
  });
});

test.describe('Scenario 6: Deep-Link Sharing + Offline Criterion CDN Resilience', () => {
  let collector: ErrorCollector;

  test.beforeEach(async ({ page }) => {
    collector = attachErrorCollector(page, { allowNetworkResourceErrors: true });
  });

  test.afterEach(async () => {
    collector.assertClean();
  });

  test('Shared deep-link degrades gracefully to Swiss-Criterion fallback when all CDNs are offline', async ({
    page,
  }) => {
    // 1. Block both images.criterion.com AND s3.amazonaws.com/criterion-production
    await blockCriterionImages(page, 'all-cdns');

    // 2. Navigate directly to shared deep link for Bong Joon Ho -> Tess
    await gotoApp(page, 'list=closet-530&film=film-28594');

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-530'
    );
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-28594');

    // 3. Swiss-Criterion typographic cover fallback renders with zero broken visible images
    const fallback = page.getByTestId('case-poster-fallback');
    await expect(fallback).toBeVisible();
    await expect(fallback).toContainText(/Tess/i);
    await assertNoBrokenVisibleImages(page, '[data-testid="case-front-face"]');

    // 4. Flip to Back and Open views — all metadata & interactive disc still work offline
    await switchCaseView(page, 'back');
    await expect(page.getByTestId('case-back-synopsis')).toBeVisible();
    await expect(page.getByTestId('case-back-barcode')).toBeVisible();

    await switchCaseView(page, 'open');
    await expect(page.getByTestId('case-booklet')).toBeVisible();
    await page.getByTestId('case-optical-disc').click();
    await expect(page.getByTestId('case-optical-disc')).toHaveAttribute('data-spinning', 'true');

    // 5. Close modal, toggle Covers mode, switch list, and open another disc offline
    await closeCaseModal(page, 'button');
    await switchShelfMode(page, 'covers');
    await selectListFromGrid(page, 'closet-771');
    expect(await getActiveListId(page)).toBe('closet-771');

    const secondFilmId = await openFirstDisc(page);
    expect(secondFilmId).toBeTruthy();
    await expect(page.getByTestId('case-poster-fallback')).toBeVisible();
    await assertNoBrokenVisibleImages(page, '[data-testid="case-front-face"]');
  });
});
