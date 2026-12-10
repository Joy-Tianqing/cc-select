import { expect, test } from '@playwright/test';
import {
  attachErrorCollector,
  closeCaseModal,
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

/**
 * Read-only verified Closet Picks metadata from verified_catalog_spec.md.
 * Strictly opaque-box: ZERO imports from src/.
 */
const CLOSET_LIST_META: Readonly<
  Record<string, { readonly pickCount: number; readonly name: string }>
> = {
  'closet-944': { pickCount: 20, name: 'Sofia Coppola & Marc Jacobs' },
  'closet-470': { pickCount: 17, name: 'Barry Jenkins' },
  'closet-984': { pickCount: 16, name: 'Christopher Nolan' },
  'closet-486': { pickCount: 16, name: 'Cate Blanchett and Todd Field' },
  'closet-652': { pickCount: 15, name: 'Ryusuke Hamaguchi' },
  'closet-618': { pickCount: 12, name: 'Willem Dafoe' },
  'closet-575': { pickCount: 12, name: 'Park Chan-wook' },
  'closet-647': { pickCount: 12, name: 'Maya and Ethan Hawke' },
  'closet-530': { pickCount: 11, name: 'Bong Joon Ho' },
  'closet-634': { pickCount: 11, name: 'Wim Wenders' },
  'closet-823': { pickCount: 9, name: 'Michael Cera' },
  'closet-645': { pickCount: 8, name: 'Guillermo del Toro' },
  'closet-887': { pickCount: 7, name: 'Edgar Wright' },
  'closet-771': { pickCount: 7, name: 'Denis Villeneuve' },
  'closet-666': { pickCount: 7, name: 'Ayo Edebiri' },
};

/**
 * Overlap-safe search queries covering all 15 Closet Picks lists.
 * Ordered with unique queries first; Guillermo del Toro and Wim Wenders are placed
 * after lists whose film directors overlap with them so every non-empty subset
 * resolves deterministically to a single match.
 */
const CLOSET_SEARCH_QUERIES: ReadonlyArray<readonly [string, string]> = [
  ['closet-530', 'Bong Joon Ho'],
  ['closet-470', 'Barry Jenkins'],
  ['closet-771', 'Denis Villeneuve'],
  ['closet-652', 'Ryusuke Hamaguchi'],
  ['closet-984', 'Christopher Nolan'],
  ['closet-887', 'Edgar Wright'],
  ['closet-575', 'Park Chan-wook'],
  ['closet-944', 'Marc Jacobs'],
  ['closet-486', 'Todd Field'],
  ['closet-647', 'Ethan Hawke'],
  ['closet-666', 'Ayo Edebiri'],
  ['closet-618', 'Willem Dafoe'],
  ['closet-823', 'Michael Cera'],
  ['closet-645', 'Guillermo del Toro'], // overlap-safe after closet-530 & closet-618
  ['closet-634', 'Wim Wenders'], // overlap-safe after closet-652 & closet-647
];

let collector: ErrorCollector;

test.beforeEach(async ({ page }) => {
  collector = attachErrorCollector(page);
});

test.afterEach(async () => {
  collector.assertClean();
});

test.describe('Tier 3: Cross-Feature Pairwise Combinations', () => {
  test('T3.1: Search + ListType + Role + Sort + 1-Click Reset compose cleanly', async ({
    page,
  }) => {
    await gotoApp(page);
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
    await expect(page.getByTestId('match-count')).toContainText(
      String(KNOWN_CATALOG_FACTS.totalLists)
    );

    // 1. Filter by Closet Picks and verify genuine sort reordering on the full 15-list set
    await page.getByTestId('filter-type-closet-picks').click();
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.closetPicksCount);
    const closetTypes = await getDirectoryCards(page).evaluateAll((els) =>
      els.map((el) => el.getAttribute('data-list-type'))
    );
    expect(closetTypes.every((t) => t === 'closet-picks')).toBe(true);

    const sortSelect = page.getByTestId('sort-select');
    await sortSelect.selectOption('picks-desc');
    await expect(sortSelect).toHaveValue('picks-desc');
    await expect
      .poll(async () => (await getVisibleGridListIds(page))[0])
      .toBe('closet-944');
    const closetPicksDescOrder = await getVisibleGridListIds(page);
    expect(closetPicksDescOrder).toHaveLength(KNOWN_CATALOG_FACTS.closetPicksCount);

    await sortSelect.selectOption('name-asc');
    await expect(sortSelect).toHaveValue('name-asc');
    await expect
      .poll(async () => (await getVisibleGridListIds(page))[0])
      .toBe('closet-666');
    const closetNameAscOrder = await getVisibleGridListIds(page);
    expect(closetNameAscOrder).toHaveLength(KNOWN_CATALOG_FACTS.closetPicksCount);
    expect(closetNameAscOrder).not.toEqual(closetPicksDescOrder);

    await sortSelect.selectOption('featured');
    await expect(sortSelect).toHaveValue('featured');

    // 2. Intersect with Director role filter (verified contract in PROJECT.md)
    const directorPill = page.getByTestId('filter-role-director');
    await expect(directorPill).toBeVisible();
    await directorPill.click();

    await expect
      .poll(() => getDirectoryCards(page).count())
      .toBeLessThan(KNOWN_CATALOG_FACTS.closetPicksCount);
    const roleFilteredCount = await getDirectoryCards(page).count();
    expect(roleFilteredCount).toBeGreaterThanOrEqual(1);
    expect(roleFilteredCount).toBeLessThan(KNOWN_CATALOG_FACTS.closetPicksCount);
    await expect(page.getByTestId('match-count')).toContainText(String(roleFilteredCount));

    // 3. Apply Sort picks-desc then name-asc on the role-filtered subset and verify exact sort invariants
    await sortSelect.selectOption('picks-desc');
    await expect(sortSelect).toHaveValue('picks-desc');
    await expect
      .poll(async () => {
        const ids = await getVisibleGridListIds(page);
        if (ids.length !== roleFilteredCount) {
          return false;
        }
        if (!ids.every((id) => Object.prototype.hasOwnProperty.call(CLOSET_LIST_META, id))) {
          return false;
        }
        for (let i = 0; i < ids.length - 1; i += 1) {
          if (CLOSET_LIST_META[ids[i]].pickCount < CLOSET_LIST_META[ids[i + 1]].pickCount) {
            return false;
          }
        }
        return true;
      })
      .toBe(true);
    const picksDescOrder = await getVisibleGridListIds(page);
    expect(picksDescOrder).toHaveLength(roleFilteredCount);

    const expectedNameAscOrder = [...picksDescOrder].sort((a, b) =>
      CLOSET_LIST_META[a].name.localeCompare(CLOSET_LIST_META[b].name)
    );
    await sortSelect.selectOption('name-asc');
    await expect(sortSelect).toHaveValue('name-asc');
    await expect
      .poll(() => getVisibleGridListIds(page))
      .toEqual(expectedNameAscOrder);
    const nameAscOrder = await getVisibleGridListIds(page);
    expect(nameAscOrder).toHaveLength(roleFilteredCount);
    expect([...picksDescOrder].sort()).toEqual([...nameAscOrder].sort());

    // 4. Safe 4-way intersection (Closet Picks ∩ Director ∩ Sort ∩ Search)
    const searchInput = page.getByTestId('search-input');
    const matchedEntry = CLOSET_SEARCH_QUERIES.find(([id]) => nameAscOrder.includes(id));
    expect(
      matchedEntry,
      `Expected at least one Closet Picks ID in role-filtered order [${nameAscOrder.join(', ')}]`
    ).not.toBeUndefined();
    const [targetListId, searchQuery] = matchedEntry!;

    await searchInput.fill(searchQuery);
    await expect(getDirectoryCards(page)).toHaveCount(1);
    await expect(page.getByTestId(`celebrity-card-${targetListId}`)).toBeVisible();
    await expect(page.getByTestId('match-count')).toContainText('1');

    // 5. Repeat guest across list types: reset role to All, search 'Nolan' under Closet Picks -> Top 10
    await page.getByTestId('filter-role-all').click();
    await searchInput.fill('Nolan');
    await expect(getDirectoryCards(page)).toHaveCount(1);
    const nolanCloset = page.getByTestId('celebrity-card-closet-984');
    await expect(nolanCloset).toBeVisible();
    await expect(nolanCloset).toHaveAttribute('data-list-type', 'closet-picks');
    await expect(page.getByTestId('match-count')).toContainText('1');

    await page.getByTestId('filter-type-top-10').click();
    await expect(getDirectoryCards(page)).toHaveCount(1);
    const nolanTop10 = page.getByTestId('celebrity-card-top10-191');
    await expect(nolanTop10).toBeVisible();
    await expect(nolanTop10).toHaveAttribute('data-list-type', 'top-10');
    await expect(page.getByTestId('match-count')).toContainText('1');

    // 6. 1-Click Reset clears every facet, query, and sort
    await page.getByTestId('reset-filters-btn').first().click();
    await expect(searchInput).toHaveValue('');
    await expect(sortSelect).toHaveValue('featured');
    await expect(getDirectoryCards(page)).toHaveCount(KNOWN_CATALOG_FACTS.totalLists);
    await expect(page.getByTestId('match-count')).toContainText(
      String(KNOWN_CATALOG_FACTS.totalLists)
    );
  });

  test('T3.2: 3-Surface Celebrity Sync across Directory Card, Quick-Switch Rail, and Mini-Spine', async ({
    page,
  }) => {
    await gotoApp(page);

    // 1. Select Guillermo del Toro via Directory Card
    await selectListFromGrid(page, 'closet-645');
    await expect(page.getByTestId('active-list-title')).toContainText(/Guillermo del Toro/i);
    await expectUrlParams(page, { list: 'closet-645', film: null });

    // 2. Switch to Martin Scorsese via Quick-Switch Rail
    await selectListFromRail(page, 'top10-214');
    await expect(page.getByTestId('celebrity-card-closet-645')).toHaveAttribute(
      'data-active',
      'false'
    );
    await expect(page.getByTestId('celebrity-rail-item-closet-645')).toHaveAttribute(
      'data-active',
      'false'
    );
    await expect(page.getByTestId('celebrity-card-top10-214')).toHaveAttribute(
      'data-active',
      'true'
    );
    await expect(page.getByTestId('active-list-title')).toContainText(/Martin Scorsese/i);
    await expectUrlParams(page, { list: 'top10-214', film: null });

    // 3. Click a miniature spine inside Bong Joon Ho's card to switch list AND open modal
    const miniSpine = page
      .locator('[data-testid^="celebrity-card-mini-spine-closet-530-"]')
      .first();
    await miniSpine.scrollIntoViewIfNeeded();
    const miniTestId = await miniSpine.getAttribute('data-testid');
    expect(miniTestId).toMatch(/^celebrity-card-mini-spine-closet-530-/);
    const filmId = (miniTestId as string).replace(/^celebrity-card-mini-spine-closet-530-/, '');

    await miniSpine.click();

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-530'
    );
    await expect(page.getByTestId('celebrity-card-closet-530')).toHaveAttribute(
      'data-active',
      'true'
    );
    await expect(page.getByTestId('celebrity-rail-item-closet-530')).toHaveAttribute(
      'data-active',
      'true'
    );
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', filmId);
    await expectUrlParams(page, { list: 'closet-530', film: filmId });
  });

  test('T3.3: Shelf Spines <-> Covers toggle persists across list switches and case opening', async ({
    page,
  }) => {
    await gotoApp(page);

    const initialListId = await getActiveListId(page);
    const initialCount = await getShelfSpines(page).count();
    expect(initialCount).toBeGreaterThanOrEqual(7);

    // Toggle to Covers mode on initial list
    await switchShelfMode(page, 'covers');
    expect(await getActiveListId(page)).toBe(initialListId);
    await expect(
      page.locator('[data-testid="cover-rack-grid"] [data-testid^="cover-rack-card-"]')
    ).toHaveCount(initialCount);

    // Switch to Denis Villeneuve while staying in Covers mode
    await selectListFromRail(page, 'closet-771');
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-shelf-mode',
      'covers'
    );
    await expect(
      page.locator('[data-testid="cover-rack-grid"] [data-testid^="cover-rack-card-"]')
    ).toHaveCount(7);
    await expect(page.getByTestId('cover-rack-card-film-165')).toBeVisible();

    // Open Seven Samurai from Covers grid and close
    await openDiscByFilmId(page, 'film-165');
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-case-view', 'front');
    await closeCaseModal(page, 'button');

    // Toggle back to Spines mode and open Seven Samurai from 3D spine
    await switchShelfMode(page, 'spines');
    await expect(getShelfSpines(page)).toHaveCount(7);
    await openDiscByFilmId(page, 'film-165');
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-case-view', 'front');
  });

  test('T3.4: Case 3D state machine (Front -> Back -> Open -> Spin) + Next/Prev stepping view reset', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-530');

    await openDiscByFilmId(page, 'film-28594');
    expect(await getDiscCounter(page)).toEqual({ current: 1, total: 11 });
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-case-view', 'front');
    await expectUrlParams(page, { list: 'closet-530', film: 'film-28594' });

    // Back view verification
    await switchCaseView(page, 'back');
    await expect(page.getByTestId('case-back-synopsis')).toBeVisible();
    await expect(page.getByTestId('case-back-features')).toBeVisible();
    await expect(page.getByTestId('case-back-specs')).toBeVisible();
    await expect(page.getByTestId('case-back-barcode')).toBeVisible();

    // Open view + spin optical disc
    await switchCaseView(page, 'open');
    await expect(page.getByTestId('case-booklet')).toBeVisible();
    const disc = page.getByTestId('case-optical-disc');
    await expect(disc).toBeVisible();
    await disc.click();
    await expect(disc).toHaveAttribute('data-spinning', 'true');

    // Next disc resets view to front and updates URL + counter
    await page.getByTestId('case-next-disc-btn').click();
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toHaveAttribute('data-film-id', 'film-284');
    await expect(modal).toHaveAttribute('data-case-view', 'front');
    await expect(page.getByTestId('criterion-case-3d')).toHaveAttribute('data-view', 'front');
    expect(await getDiscCounter(page)).toEqual({ current: 2, total: 11 });
    await expectUrlParams(page, { list: 'closet-530', film: 'film-284' });

    // Switch to back on Pick #2, then step Prev back to Pick #1 (view resets to front)
    await switchCaseView(page, 'back');
    await page.getByTestId('case-prev-disc-btn').click();
    await expect(modal).toHaveAttribute('data-film-id', 'film-28594');
    await expect(modal).toHaveAttribute('data-case-view', 'front');
    await expect(page.getByTestId('criterion-case-3d')).toHaveAttribute('data-view', 'front');
    expect(await getDiscCounter(page)).toEqual({ current: 1, total: 11 });
    await expectUrlParams(page, { list: 'closet-530', film: 'film-28594' });
  });

  test('T3.5: Also Picked By cross-list jump from Case Viewer updates list, booklet quote, URL, and shelf', async ({
    page,
  }) => {
    await gotoApp(page, 'list=closet-618');
    await openDiscByFilmId(page, 'film-150');

    const crossPills = page.locator('[data-testid^="also-picked-by-"]');
    await expect(crossPills).toHaveCount(2);
    await expect(page.getByTestId('also-picked-by-top10-214')).toBeVisible();
    await expect(page.getByTestId('also-picked-by-closet-823')).toBeVisible();

    // Jump to Martin Scorsese's Top 10 keeping 8½ open
    await page.getByTestId('also-picked-by-top10-214').click();

    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'top10-214'
    );
    await expect(page.getByTestId('disc-case-modal')).toHaveAttribute('data-film-id', 'film-150');
    expect(await getDiscCounter(page)).toEqual({ current: 8, total: 10 });
    await expectUrlParams(page, { list: 'top10-214', film: 'film-150' });

    await expect(page.getByTestId('film-details-panel')).toContainText(/Fellini|La dolce vita/i);
    await switchCaseView(page, 'open');
    await expect(page.getByTestId('case-booklet-quote')).toContainText(/Fellini|La dolce vita/i);

    await closeCaseModal(page, 'button');
    await expect(page.getByTestId('active-list-title')).toContainText(/Martin Scorsese/i);
    await expect(page.getByTestId('celebrity-rail-item-top10-214')).toHaveAttribute(
      'data-active',
      'true'
    );
    await expect(page.getByTestId('celebrity-card-top10-214')).toHaveAttribute(
      'data-active',
      'true'
    );
  });

  test('T3.6: URL deep-link reload preservation and close-modal param cleanup', async ({
    page,
  }) => {
    await gotoApp(page);
    await selectListFromGrid(page, 'closet-645');
    await openDiscByFilmId(page, 'film-233');

    await expectUrlParams(page, { list: 'closet-645', film: 'film-233' });

    // Reload #1 preserves both active list and open modal
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-645'
    );
    const modal = page.getByTestId('disc-case-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-film-id', 'film-233');
    await expect(modal).toHaveAttribute('data-case-view', 'front');
    await expect(page.getByTestId('film-details-panel')).toContainText(/The Red Shoes/i);

    // Closing modal removes film param while preserving list param
    await closeCaseModal(page, 'button');
    await expectUrlParams(page, { list: 'closet-645', film: null });

    // Reload #2 keeps Guillermo del Toro active with modal closed
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-645'
    );
    await expect(page.getByTestId('disc-case-modal')).toHaveCount(0);
  });

  test('T3.7: Active search filter retention across Prev/Next list switching and modal inspection', async ({
    page,
  }) => {
    await gotoApp(page);

    const searchInput = page.getByTestId('search-input');
    await searchInput.fill('Kurosawa');
    await expect
      .poll(async () => {
        const count = await getDirectoryCards(page).count();
        return count >= 5 && count < KNOWN_CATALOG_FACTS.totalLists;
      })
      .toBe(true);
    const filteredIds = await getVisibleGridListIds(page);
    expect(filteredIds.length).toBeGreaterThanOrEqual(5);
    expect(filteredIds.length).toBeLessThan(KNOWN_CATALOG_FACTS.totalLists);

    // Activate first filtered list
    const listA = await selectListFromGrid(page, filteredIds[0]);

    // Step to next list and verify search filter remains intact
    await page.getByTestId('next-list-btn').click();
    await expect(page.getByTestId('active-list-stage')).not.toHaveAttribute('data-list-id', listA);
    const listB = await getActiveListId(page);
    expect(listB).not.toBe(listA);
    await expect(searchInput).toHaveValue('Kurosawa');
    await expect(getDirectoryCards(page)).toHaveCount(filteredIds.length);

    // Open a disc on listB, flip to back, close modal
    await openFirstDisc(page);
    await switchCaseView(page, 'back');
    await closeCaseModal(page, 'button');

    // Verify search filter, match count, and active listB are all preserved
    await expect(searchInput).toHaveValue('Kurosawa');
    await expect(getDirectoryCards(page)).toHaveCount(filteredIds.length);
    await expect(page.getByTestId('match-count')).toContainText(String(filteredIds.length));
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute('data-list-id', listB);

    // Step Prev back to listA while search filter stays active
    await page.getByTestId('prev-list-btn').click();
    await expect(page.getByTestId('active-list-stage')).toHaveAttribute('data-list-id', listA);
    await expect(searchInput).toHaveValue('Kurosawa');
  });
});
