import '@testing-library/jest-dom/vitest';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { CATALOG, getListById, getResolvedPicks } from '../data';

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
  window.history.replaceState(null, '', '/');
  document.body.style.overflow = '';
});

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
  document.body.style.overflow = '';
  vi.restoreAllMocks();
});

describe('App full integration', () => {
  it('1. bootstraps default state and synchronizes all 3 surfaces cleanly', () => {
    render(<App />);

    expect(screen.getByTestId('gallery-header')).toBeInTheDocument();
    const stats = screen.getByTestId('collection-stats');
    expect(stats).toHaveTextContent('18');
    expect(stats).toHaveTextContent('179');
    expect(stats).toHaveTextContent('211');

    const rail = screen.getByTestId('celebrity-rail');
    const railItems = within(rail).getAllByTestId(/^celebrity-rail-item-/);
    expect(railItems).toHaveLength(18);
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
    expect(grid.querySelectorAll('[data-active="true"]')).toHaveLength(1);
    expect(screen.getByTestId('celebrity-card-closet-530')).toHaveAttribute(
      'data-active',
      'true',
    );

    expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
    expect(window.location.search).toBe('');
  });

  it('2. hydrates valid ?list= and ?list=&film= deep links (plus film-only lookup)', () => {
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
    const modal = screen.getByTestId('disc-case-modal');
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
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      'film-165',
    );
    expect(getSearchParams().get('list')).toBe('closet-771');
    expect(getSearchParams().get('film')).toBe('film-165');
  });

  it('3. sanitizes invalid, mismatched, and XSS URL parameters safely without crashing', () => {
    const cases: Array<{ url: string; expectedList: string }> = [
      { url: '/?list=nonexistent&film=bad', expectedList: 'closet-530' },
      { url: '/?list=closet-530&film=wrong', expectedList: 'closet-530' },
      { url: '/?list=closet-530&film=film-165', expectedList: 'closet-530' },
      { url: '/?list=%3Cscript%3E&film=123', expectedList: 'closet-530' },
    ];

    for (const testCase of cases) {
      window.history.replaceState(null, '', testCase.url);
      const { unmount } = render(<App />);

      expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
        'data-list-id',
        testCase.expectedList,
      );
      expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();

      const params = getSearchParams();
      expect(params.get('list')).toBe(testCase.expectedList);
      expect(params.get('film')).toBeNull();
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
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      bongFirstFilm,
    );
    expect(getSearchParams().get('list')).toBe('closet-530');
    expect(getSearchParams().get('film')).toBe(bongFirstFilm);
  });

  it('5. keeps Active Stage & full 18-item Rail resilient during empty filter state', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    await user.type(
      screen.getByTestId('search-input'),
      'zzzz-no-such-film-999',
    );

    expect(screen.getByTestId('empty-filter-state')).toBeInTheDocument();
    expect(screen.queryByTestId('celebrity-grid')).not.toBeInTheDocument();
    expect(screen.getByTestId('match-count')).toHaveTextContent('0 / 18');

    // Active stage remains intact and Rail keeps all 18 lists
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

    // Resetting filters restores all 18 cards while preserving top10-214 active
    await user.click(screen.getByTestId('empty-filter-reset-btn'));
    expect(screen.getByTestId('match-count')).toHaveTextContent('18 / 18');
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

    const searchInput = screen.getByTestId('search-input');
    await user.type(searchInput, 'Kurosawa');

    const grid = screen.getByTestId('celebrity-grid');
    const filteredCards = Array.from(
      grid.querySelectorAll<HTMLElement>(
        '[data-testid^="celebrity-card-"]:not([data-testid^="celebrity-card-mini-spine-"])',
      ),
    );
    expect(filteredCards).toHaveLength(6);
    expect(screen.getByTestId('match-count')).toHaveTextContent('6 / 18');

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
    await user.click(screen.getByTestId('case-view-back-btn'));
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-case-view',
      'back',
    );
    await user.click(screen.getByTestId('case-close-btn'));

    // Search filter and filtered grid remain untouched
    expect(searchInput).toHaveValue('Kurosawa');
    expect(screen.getByTestId('match-count')).toHaveTextContent('6 / 18');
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
    render(<App />);

    // First list (closet-530)
    expect(screen.getByTestId('prev-list-btn')).toBeDisabled();
    expect(screen.getByTestId('next-list-btn')).toBeEnabled();

    // Last list in CATALOG.lists
    const lastListId = CATALOG.lists[CATALOG.lists.length - 1].id;
    await user.click(screen.getByTestId(`celebrity-card-${lastListId}`));
    expect(screen.getByTestId('prev-list-btn')).toBeEnabled();
    expect(screen.getByTestId('next-list-btn')).toBeDisabled();

    // Single-result filter ('Ayo Edebiri' -> closet-666) disables both
    await user.type(screen.getByTestId('search-input'), 'Ayo Edebiri');
    expect(screen.getByTestId('match-count')).toHaveTextContent('1 / 18');
    await user.click(screen.getByTestId('celebrity-card-closet-666'));
    expect(screen.getByTestId('prev-list-btn')).toBeDisabled();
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
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      'film-165',
    );
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-case-view',
      'front',
    );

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
    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('1 / 11');

    // Transition Front -> Back -> Open -> Spin
    await user.click(screen.getByTestId('case-view-back-btn'));
    await user.click(screen.getByTestId('case-view-open-btn'));
    await user.click(screen.getByTestId('case-optical-disc'));
    expect(screen.getByTestId('case-optical-disc')).toHaveAttribute(
      'data-spinning',
      'true',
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

  it('10. executes "Also Picked By" cross-list jump chain and restores focus on destination spine', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    await user.click(screen.getByTestId('celebrity-card-closet-618'));
    await user.click(screen.getByTestId('disc-spine-film-150'));

    // Jump from Willem Dafoe (closet-618) -> Martin Scorsese Top 10 (top10-214)
    await user.click(screen.getByTestId('also-picked-by-top10-214'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'top10-214',
    );
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      'film-150',
    );
    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('8 / 10');
    expect(
      screen.queryByTestId('also-picked-by-top10-214'),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId('also-picked-by-closet-618')).toBeInTheDocument();
    expect(getSearchParams().get('list')).toBe('top10-214');
    expect(getSearchParams().get('film')).toBe('film-150');

    // Open spread shows Scorsese's verbatim 8 1/2 quote
    await user.click(screen.getByTestId('case-view-open-btn'));
    expect(screen.getByTestId('case-booklet-quote')).toHaveTextContent(
      /Fellini/i,
    );

    // Jump again -> Michael Cera (closet-823)
    await user.click(screen.getByTestId('also-picked-by-closet-823'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-823',
    );
    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('/ 9');
    expect(getSearchParams().get('list')).toBe('closet-823');
    expect(getSearchParams().get('film')).toBe('film-150');

    // Escape closes modal, clears film param, and restores focus to closet-823's live spine
    await user.keyboard('{Escape}');
    expect(screen.queryByTestId('disc-case-modal')).not.toBeInTheDocument();
    expect(getSearchParams().get('list')).toBe('closet-823');
    expect(getSearchParams().get('film')).toBeNull();
    expect(screen.getByTestId('celebrity-rail-item-closet-823')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(screen.getByTestId('celebrity-card-closet-823')).toHaveAttribute(
      'data-active',
      'true',
    );
    expect(document.activeElement).toBe(
      screen.getByTestId('disc-spine-film-150'),
    );
  });

  it('11. handles "Also Picked By" jump into a list outside active grid filters without mutating filter state', async () => {
    const user = userEvent.setup({ delay: null });
    render(<App />);

    await user.click(screen.getByTestId('filter-type-top-10'));
    expect(screen.getByTestId('match-count')).toHaveTextContent('3 / 18');

    await user.click(screen.getByTestId('celebrity-card-top10-214'));
    await user.click(screen.getByTestId('disc-spine-film-150'));
    await user.click(screen.getByTestId('also-picked-by-closet-618'));

    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      'closet-618',
    );
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
      'data-film-id',
      'film-150',
    );
    expect(screen.getByTestId('case-disc-counter')).toHaveTextContent('/ 12');
    expect(screen.getByTestId('celebrity-rail-item-closet-618')).toHaveAttribute(
      'data-active',
      'true',
    );

    // Filter state stays intact (still Top 10 -> 3 cards in grid)
    expect(screen.getByTestId('match-count')).toHaveTextContent('3 / 18');

    await user.click(screen.getByTestId('case-close-btn'));
    // Prev/Next list stepping falls back cleanly to CATALOG.lists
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

    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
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
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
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

  it('14. syncs active shelf and modal state on browser popstate events', () => {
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
    expect(screen.getByTestId('disc-case-modal')).toHaveAttribute(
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
