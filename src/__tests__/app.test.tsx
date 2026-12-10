import '@testing-library/jest-dom/vitest';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { CATALOG, getListById, getResolvedPicks } from '../data';
import {
  __resetCatalogLoaderForTests,
  getCachedFullCatalog,
} from '../data/catalogLookup';
import {
  DEFAULT_FILTER_STATE,
  filterAndSortLists,
} from '../utils/searchFilter';

const TOTAL_LISTS = CATALOG.lists.length;
const TOTAL_TOP10_LISTS = CATALOG.lists.filter(
  (l) => l.listType === 'top-10',
).length;

if (
  typeof window !== 'undefined' &&
  typeof window.PointerEvent === 'undefined'
) {
  class JsdomPointerEvent extends MouseEvent {
    readonly pointerId: number;
    readonly pointerType: string;

    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 0;
      this.pointerType = init.pointerType ?? '';
    }
  }
  Object.defineProperty(window, 'PointerEvent', {
    writable: true,
    configurable: true,
    value: JsdomPointerEvent,
  });
}

function getSearchParams(): URLSearchParams {
  return new URLSearchParams(window.location.search);
}

beforeEach(() => {
  __resetCatalogLoaderForTests();
  window.history.replaceState(null, '', '/');
  document.body.style.overflow = '';
});

afterEach(() => {
  cleanup();
  __resetCatalogLoaderForTests();
  window.history.replaceState(null, '', '/');
  document.body.style.overflow = '';
  vi.restoreAllMocks();
});

describe('App full integration', () => {
  it('1. bootstraps lightweight featured catalog first and lazily loads full 713-list archive on demand', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    expect(screen.queryByTestId('gallery-header')).not.toBeInTheDocument();
    // Full 713-list archive MUST NOT be loaded eagerly on initial '/' render
    expect(getCachedFullCatalog()).toBeNull();

    const rail = screen.getByTestId('celebrity-rail');
    const railItems = within(rail).getAllByTestId(/^celebrity-rail-item-/);
    expect(railItems).toHaveLength(18);
    expect(screen.getByTestId('celebrity-rail-browse-all')).toBeInTheDocument();
    expect(
      rail.querySelectorAll('[data-active="true"]'),
    ).toHaveLength(1);
    expect(screen.getByTestId('celebrity-rail-item-closet-530')).toHaveAttribute(
      'data-active',
      'true',
    );

    const stage = screen.getByTestId('active-list-stage');
    expect(stage).toHaveAttribute('data-list-id', 'closet-530');
    expect(stage).toHaveAttribute('data-shelf-mode', 'spines');
    expect(within(stage).getAllByTestId(/^disc-spine-/)).toHaveLength(11);

    const grid = screen.getByTestId('celebrity-grid');
    const cards = grid.querySelectorAll(
      '[data-testid^="celebrity-card-"]:not([data-testid^="celebrity-card-mini-spine-"])',
    );
    expect(cards).toHaveLength(18);
    expect(screen.getByTestId('grid-load-more-btn')).toBeInTheDocument();
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_LISTS} / ${TOTAL_LISTS}`,
    );
    expect(grid.querySelectorAll('[data-active="true"]')).toHaveLength(1);
    expect(screen.getByTestId('celebrity-card-closet-530')).toHaveAttribute(
      'data-active',
      'true',
    );

    expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
    expect(window.location.search).toBe('');

    // Clicking Load More lazily fetches full archive and appends the next 24 cards (18 -> 42)
    await user.click(screen.getByTestId('grid-load-more-btn'));
    await waitFor(() => {
      const nextCards = screen
        .getByTestId('celebrity-grid')
        .querySelectorAll(
          '[data-testid^="celebrity-card-"]:not([data-testid^="celebrity-card-mini-spine-"])',
        );
      expect(nextCards).toHaveLength(42);
    });
    expect(getCachedFullCatalog()).not.toBeNull();
  });

  it('2. hydrates valid ?list= and ?list=&film= deep links (plus film-only lookup)', async () => {
    window.history.replaceState(null, '', '/?list=closet-645');
    const { unmount } = render(<App />);

    const stageA = screen.getByTestId('active-list-stage');
    expect(stageA).toHaveAttribute('data-list-id', 'closet-645');
    expect(within(stageA).getAllByTestId(/^disc-spine-/)).toHaveLength(8);
    expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
    expect(screen.getByTestId('celebrity-rail-item-closet-645')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(screen.getByTestId('celebrity-card-closet-645')).toHaveAttribute(
      'data-active',
      'true',
    );
    unmount();

    window.history.replaceState(null, '', '/?list=closet-771&film=film-165');
    const second = render(<App />);

    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-771',
    );
    const modal = await screen.findByTestId('disc-case-modal', undefined, {
      timeout: 5000,
    });
    expect(modal).toHaveAttribute('data-film-id', 'film-165');
    expect(modal).toHaveAttribute('data-case-view', 'front');
    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('7 / 7');
    expect(screen.getByTestId('disc-spine-film-165')).toHaveAttribute(
      'data-selected',
      'true',
    );
    second.unmount();

    // Film-only deep-link resolves owner list and sanitizes URL to include list
    window.history.replaceState(null, '', '/?film=film-165');
    render(<App />);
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-771',
    );
    expect(await screen.findByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      'film-165',
    );
    expect(getSearchParams().get('list')).toBe('closet-771');
    expect(getSearchParams().get('film')).toBe('film-165');
  });

  it('3. sanitizes invalid, mismatched, and XSS URL parameters safely without crashing', async () => {
    const cases: Array<{ url: string; expectedList: string }> = [
      { url: '/?list=nonexistent&film=bad', expectedList: 'closet-530' },
      { url: '/?list=closet-530&film=wrong', expectedList: 'closet-530' },
      { url: '/?list=closet-530&film=film-165', expectedList: 'closet-530' },
      { url: '/?list=%3Cscript%3E&film=123', expectedList: 'closet-530' },
    ];

    for (const testCase of cases) {
      __resetCatalogLoaderForTests();
      window.history.replaceState(null, '', testCase.url);
      const { unmount } = render(<App />);

      await waitFor(() => {
        expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
          'data-list-id',
          testCase.expectedList,
        );
        const params = getSearchParams();
        expect(params.get('list')).toBe(testCase.expectedList);
        expect(params.get('film')).toBeNull();
      });
      expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
      unmount();
    }
  });

  it('4. synchronizes 3-surface celebrity switching across Grid Card, Rail, and Mini-Spine direct launch', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    // Grid Card click -> closet-645
    await user.click(screen.getByTestId('celebrity-card-closet-645'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-645',
    );
    expect(screen.getByTestId('celebrity-card-closet-645')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(screen.getByTestId('celebrity-rail-item-closet-645')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(getSearchParams().get('list')).toBe('closet-645');
    expect(getSearchParams().get('film')).toBeNull();

    // Rail click -> top10-214
    await user.click(screen.getByTestId('celebrity-rail-item-top10-214'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'top10-214',
    );
    expect(screen.getByTestId('celebrity-card-closet-645')).toHaveAttribute(
      'data-active',
      'false',
    );
    expect(screen.getByTestId('celebrity-rail-item-closet-645')).toHaveAttribute(
      'data-active',
      'false',
    );
    expect(screen.getByTestId('celebrity-card-top10-214')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(screen.getByTestId('celebrity-rail-item-top10-214')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(getSearchParams().get('list')).toBe('top10-214');

    // Mini-Spine click inside closet-530 -> switches shelf & launches modal directly
    const bongFirstFilm = getResolvedPicks(getListById('closet-530')!)[0].film.id;
    await user.click(
      screen.getByTestId(`celebrity-card-mini-spine-closet-530-${bongFirstFilm}`),
    );
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-530',
    );
    expect(screen.getByTestId('celebrity-rail-item-closet-530')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(screen.getByTestId('celebrity-card-closet-530')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(await screen.findByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      bongFirstFilm,
    );
    expect(getSearchParams().get('list')).toBe('closet-530');
    expect(getSearchParams().get('film')).toBe(bongFirstFilm);
  });

  it('5. keeps Active Stage & featured 18-item Rail resilient during empty filter state', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    await user.type(
      screen.getByTestId('search-input'),
      'zzzz-no-such-film-999',
    );

    expect(await screen.findByTestId('empty-filter-state')).toBeInTheDocument();
    expect(screen.queryByTestId('celebrity-grid')).not.toBeInTheDocument();
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `0 / ${TOTAL_LISTS}`,
    );

    // Active stage remains intact and Rail keeps the 18 featured lists
    const stage = screen.getByTestId('active-list-stage');
    expect(stage).toHaveAttribute('data-list-id', 'closet-530');
    expect(within(stage).getAllByTestId(/^disc-spine-/)).toHaveLength(11);
    expect(
      within(screen.getByTestId('celebrity-rail')).getAllByTestId(
        /^celebrity-rail-item-/,
      ),
    ).toHaveLength(18);

    // Rail switching works even when grid filter matches 0 lists
    await user.click(screen.getByTestId('celebrity-rail-item-top10-214'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'top10-214',
    );

    // Resetting filters restores catalog count while preserving top10-214 active
    await user.click(screen.getByTestId('empty-filter-reset-btn'));
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_LISTS} / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('celebrity-card-top10-214')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'top10-214',
    );
  });

  it('6. retains search filter across Prev/Next list switching and modal inspection', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    const expectedKurosawaCount = filterAndSortLists(
      CATALOG.lists,
      CATALOG.filmsById,
      { ...DEFAULT_FILTER_STATE, query: 'Kurosawa' },
    ).length;
    expect(expectedKurosawaCount).toBeGreaterThan(6);

    const searchInput = screen.getByTestId('search-input');
    await user.type(searchInput, 'Kurosawa');

    await waitFor(() => {
      expect(screen.getByTestId('match-count')).toHaveTextContent(
        `${expectedKurosawaCount} / ${TOTAL_LISTS}`,
      );
    });

    const grid = screen.getByTestId('celebrity-grid');
    const filteredCards = Array.from(
      grid.querySelectorAll<HTMLElement>(
        '[data-testid^="celebrity-card-"]:not([data-testid^="celebrity-card-mini-spine-"])',
      ),
    );
    expect(filteredCards).toHaveLength(Math.min(18, expectedKurosawaCount));

    const listA = filteredCards[0]
      .getAttribute('data-testid')!
      .replace('celebrity-card-', '');
    const listB = filteredCards[1]
      .getAttribute('data-testid')!
      .replace('celebrity-card-', '');

    await user.click(filteredCards[0]);
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      listA,
    );

    await user.click(screen.getByTestId('next-list-btn'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      listB,
    );

    // Open first disc on listB, flip to back, close modal
    const firstDiscOnB = within(
      screen.getByTestId('active-list-stage'),
    ).getAllByTestId(/^disc-spine-/)[0];
    await user.click(firstDiscOnB);
    await screen.findByTestId('disc-case-modal');
    await user.click(screen.getByTestId('case-3d-flip-stage'));
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-case-view',
      'back',
    );
    await user.click(screen.getByTestId('case-close-btn'));

    // Search filter and filtered grid remain untouched
    expect(searchInput).toHaveValue('Kurosawa');
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${expectedKurosawaCount} / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      listB,
    );

    // Stepping Prev returns cleanly to listA with search intact
    await user.click(screen.getByTestId('prev-list-btn'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      listA,
    );
    expect(searchInput).toHaveValue('Kurosawa');
  });

  it('7. enforces Prev/Next list boundaries on unfiltered edges and single-result filters', async () => {
    const user = userEvent.setup({ delay: null });
    const firstRender = render(<App />);

    // First list (closet-530)
    expect(screen.getByTestId('prev-list-btn')).toBeDisabled();
    expect(screen.getByTestId('next-list-btn')).toBeEnabled();

    // Single-result filter ('Ayo Edebiri' -> closet-666) disables both
    await user.type(screen.getByTestId('search-input'), 'Ayo Edebiri');
    await waitFor(() => {
      expect(screen.getByTestId('match-count')).toHaveTextContent(
        `1 / ${TOTAL_LISTS}`,
      );
    });
    await user.click(screen.getByTestId('celebrity-card-closet-666'));
    expect(screen.getByTestId('prev-list-btn')).toBeDisabled();
    expect(screen.getByTestId('next-list-btn')).toBeDisabled();
    firstRender.unmount();

    // Last list in CATALOG.lists hydrated via lazy deep-link disables Next and enables Prev
    __resetCatalogLoaderForTests();
    const lastListId = CATALOG.lists[CATALOG.lists.length - 1].id;
    window.history.replaceState(null, '', `/?list=${lastListId}`);
    render(<App />);
    await waitFor(() => {
      expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
        'data-list-id',
        lastListId,
      );
    });
    expect(screen.getByTestId('prev-list-btn')).toBeEnabled();
    expect(screen.getByTestId('next-list-btn')).toBeDisabled();
  });

  it('8. persists shelf mode (spines <-> covers) across list switches and modal cycles', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    await user.click(screen.getByTestId('shelf-mode-covers-btn'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-shelf-mode',
      'covers',
    );

    await user.click(screen.getByTestId('celebrity-rail-item-closet-771'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-shelf-mode',
      'covers',
    );
    const coverCards = within(screen.getByTestId('cover-rack-grid')).getAllByTestId(
      /^cover-rack-card-/,
    );
    expect(coverCards).toHaveLength(7);

    await user.click(screen.getByTestId('cover-rack-card-film-165'));
    const modal = await screen.findByTestId('disc-case-modal');
    expect(modal).toHaveAttribute('data-film-id', 'film-165');
    expect(modal).toHaveAttribute('data-case-view', 'front');

    await user.click(screen.getByTestId('case-close-btn'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-shelf-mode',
      'covers',
    );
    expect(screen.getByTestId('cover-rack-grid')).toBeInTheDocument();

    await user.click(screen.getByTestId('shelf-mode-spines-btn'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-shelf-mode',
      'spines',
    );
    expect(
      within(screen.getByTestId('physical-disc-shelf')).getAllByTestId(
        /^disc-spine-/,
      ),
    ).toHaveLength(7);
  });

  it('9. steps Prev/Next discs via buttons & arrow keys while syncing URL and resetting 3D view', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    const bongPicks = getResolvedPicks(getListById('closet-530')!);
    const firstId = bongPicks[0].film.id;
    const secondId = bongPicks[1].film.id;

    await user.click(screen.getByTestId(`disc-spine-${firstId}`));
    await screen.findByTestId('disc-case-modal');
    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('1 / 11');

    // Click 3D case to flip Front -> Back
    await user.click(screen.getByTestId('case-3d-flip-stage'));
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-case-view',
      'back',
    );

    // Next disc resets view to front, updates selection & URL
    await user.click(screen.getByTestId('case-next-disc-btn'));
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      secondId,
    );
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-case-view',
      'front',
    );
    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('2 / 11');
    expect(screen.getByTestId(`disc-spine-${secondId}`)).toHaveAttribute(
      'data-selected',
      'true',
    );
    expect(getSearchParams().get('film')).toBe(secondId);

    // Keyboard ArrowLeft steps back to Pick 1
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      firstId,
    );
    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('1 / 11');
    expect(getSearchParams().get('film')).toBe(firstId);
  });

  it('10. executes "Also Picked By" jump from modal, shelf peek bar, and cover rack directly to target celebrity list', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    await user.click(screen.getByTestId('celebrity-card-closet-618'));
    await user.click(screen.getByTestId('disc-spine-film-150'));
    await screen.findByTestId('disc-case-modal');

    // Jump from Willem Dafoe (closet-618) modal -> Martin Scorsese Top 10 (top10-214) list
    await user.click(screen.getByTestId('also-picked-by-top10-214'));
    expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'top10-214',
    );
    expect(getSearchParams().get('list')).toBe('top10-214');
    expect(getSearchParams().get('film')).toBeNull();
    expect(screen.getByTestId('celebrity-rail-item-top10-214')).toHaveAttribute(
      'data-active',
      'true',
    );

    // Focus/pull 8 1/2 spine on Scorsese's shelf -> ShelfPeekBar exposes jump pill to Michael Cera (closet-823)
    fireEvent.focus(screen.getByTestId('disc-spine-film-150'));
    await user.click(screen.getByTestId('peek-also-picked-closet-823'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-823',
    );
    expect(getSearchParams().get('list')).toBe('closet-823');
    expect(screen.getByTestId('celebrity-card-closet-823')).toHaveAttribute(
      'data-active',
      'true',
    );

    // Switch to Covers mode -> CoverRackGrid exposes jump pill back to Willem Dafoe (closet-618)
    await user.click(screen.getByTestId('shelf-mode-covers-btn'));
    await user.click(
      screen.getByTestId('cover-also-picked-film-150-closet-618'),
    );
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-618',
    );
    expect(getSearchParams().get('list')).toBe('closet-618');
  });

  it('11. handles "Also Picked By" jump into a list outside active grid filters without mutating filter state', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    await user.click(screen.getByTestId('filter-type-top-10'));
    await waitFor(() => {
      expect(screen.getByTestId('match-count')).toHaveTextContent(
        `${TOTAL_TOP10_LISTS} / ${TOTAL_LISTS}`,
      );
    });

    await user.click(screen.getByTestId('celebrity-card-top10-214'));
    await user.click(screen.getByTestId('disc-spine-film-150'));
    await screen.findByTestId('disc-case-modal');
    await user.click(screen.getByTestId('also-picked-by-closet-618'));

    expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-618',
    );
    expect(screen.getByTestId('celebrity-rail-item-closet-618')).toHaveAttribute(
      'data-active',
      'true',
    );

    // Filter state stays intact (still Top 10)
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_TOP10_LISTS} / ${TOTAL_LISTS}`,
    );

    // Prev/Next list stepping falls back cleanly to catalog.lists
    expect(screen.getByTestId('prev-list-btn')).toBeEnabled();
    expect(screen.getByTestId('next-list-btn')).toBeEnabled();
  });

  it('12. closes modal via Escape and backdrop click with URL cleanup and exact focus restoration', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    const secondSpine = screen.getByTestId('disc-spine-film-284');
    act(() => {
      secondSpine.focus();
    });
    await user.keyboard('{Enter}');

    expect(await screen.findByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      'film-284',
    );
    expect(secondSpine).toHaveAttribute('data-selected', 'true');
    expect(getSearchParams().get('film')).toBe('film-284');

    await user.keyboard('{Escape}');
    expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
    expect(getSearchParams().get('list')).toBe('closet-530');
    expect(getSearchParams().get('film')).toBeNull();
    expect(secondSpine).toHaveAttribute('data-selected', 'false');
    expect(document.activeElement).toBe(secondSpine);

    // Hover a spine, open via ShelfPeekBar CTA, close via backdrop self-click
    await user.hover(screen.getByTestId('disc-spine-film-735'));
    await user.click(screen.getByTestId('shelf-peek-open-btn'));
    expect(await screen.findByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      'film-735',
    );

    fireEvent.click(screen.getByTestId('disc-case-backdrop'));
    expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
    expect(getSearchParams().get('film')).toBeNull();
  });

  it('13. preserves unrelated query parameters and URL hash across App navigation', async () => {
    const user = userEvent.setup({ delay: null });
    window.history.replaceState(
      null,
      '',
      '/?utm=criterion&list=closet-530#shelf',
    );
    render(<App />);

    await user.click(screen.getByTestId('celebrity-card-closet-645'));
    expect(getSearchParams().get('utm')).toBe('criterion');
    expect(getSearchParams().get('list')).toBe('closet-645');
    expect(window.location.hash).toBe('#shelf');

    await user.click(screen.getByTestId('disc-spine-film-233'));
    await screen.findByTestId('disc-case-modal');
    expect(getSearchParams().get('utm')).toBe('criterion');
    expect(getSearchParams().get('list')).toBe('closet-645');
    expect(getSearchParams().get('film')).toBe('film-233');
    expect(window.location.hash).toBe('#shelf');

    await user.click(screen.getByTestId('case-close-btn'));
    expect(getSearchParams().get('utm')).toBe('criterion');
    expect(getSearchParams().get('list')).toBe('closet-645');
    expect(getSearchParams().get('film')).toBeNull();
    expect(window.location.hash).toBe('#shelf');
  });

  it('14. syncs active shelf and modal state on browser popstate events', async () => {
    render(<App />);
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-530',
    );

    act(() => {
      window.history.replaceState(null, '', '/?list=top10-214&film=film-150');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'top10-214',
    );
    expect(await screen.findByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      'film-150',
    );

    act(() => {
      window.history.replaceState(null, '', '/?list=closet-645');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-645',
    );
    expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
  });
});
