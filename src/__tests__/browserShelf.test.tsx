import '@testing-library/jest-dom/vitest';
import { useState } from 'react';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CATALOG, getAvailableRoles, getListById } from '../data';
import { getContrastRatio, getReadableTextColor } from '../utils/colorContrast';
import {
  DEFAULT_FILTER_STATE,
  filterAndSortLists,
} from '../utils/searchFilter';
import type { CelebrityPickList, ShelfViewMode } from '../types/criterion';
import { useClosetFilter } from '../hooks/useClosetFilter';
import { GalleryHeader } from '../components/header/GalleryHeader';
import { FilterToolbar } from '../components/header/FilterToolbar';
import { CelebrityRail } from '../components/browser/CelebrityRail';
import { CelebrityGrid } from '../components/browser/CelebrityGrid';
import {
  CelebrityCard,
  CelebrityPortrait,
} from '../components/browser/CelebrityCard';
import { ActiveListStage } from '../components/shelf/ActiveListStage';
import { PhysicalDiscShelf } from '../components/shelf/PhysicalDiscShelf';

afterEach(() => {
  cleanup();
});

function requireList(id: string): CelebrityPickList {
  const found = getListById(id);
  if (!found) {
    throw new Error(`Expected verified catalog list "${id}" to exist`);
  }
  return found;
}

const NOOP = () => {};
const TOTAL_LISTS = CATALOG.lists.length;
const TOTAL_CLOSET_LISTS = CATALOG.lists.filter(
  (l) => l.listType === 'closet-picks',
).length;
const TOTAL_TOP10_LISTS = CATALOG.lists.filter(
  (l) => l.listType === 'top-10',
).length;

function FilterAndGridHarness({
  onSelectList = NOOP,
  onSelectMiniSpine = NOOP,
}: {
  onSelectList?: (listId: string) => void;
  onSelectMiniSpine?: (
    listId: string,
    filmId: string,
    triggerEl?: HTMLElement | null,
  ) => void;
}) {
  const roles = getAvailableRoles();
  const {
    filter,
    filteredLists,
    matchCount,
    totalCount,
    setFilter,
    resetFilters,
  } = useClosetFilter({
    lists: CATALOG.lists,
    filmsById: CATALOG.filmsById,
  });

  return (
    <div>
      <FilterToolbar
        filter={filter}
        roles={roles}
        matchCount={matchCount}
        totalCount={totalCount}
        onChange={setFilter}
        onReset={resetFilters}
      />
      <CelebrityGrid
        lists={filteredLists}
        filmsById={CATALOG.filmsById}
        activeListId={filteredLists[0]?.id ?? ''}
        onSelectList={onSelectList}
        onSelectMiniSpine={onSelectMiniSpine}
        onResetFilters={resetFilters}
      />
    </div>
  );
}

describe('GalleryHeader', () => {
  it('renders masthead, live catalog metrics, and Criterion archive scale context', () => {
    render(
      <GalleryHeader
        totalLists={CATALOG.archiveMetadata.mvpListsCount}
        totalFilms={CATALOG.archiveMetadata.mvpUniqueFilmsCount}
        totalPicks={CATALOG.archiveMetadata.mvpTotalPicksCount}
        archiveMetadata={CATALOG.archiveMetadata}
      />,
    );

    const header = screen.getByTestId('gallery-header');
    const stats = screen.getByTestId('collection-stats');

    expect(header).toBeInTheDocument();
    expect(header).toHaveTextContent('明星选片典藏库');
    expect(stats).toHaveTextContent('713');
    expect(stats).toHaveTextContent('1207');
    expect(stats).toHaveTextContent('6551');
    expect(stats).toHaveTextContent('439+');
    expect(stats).toHaveTextContent('274');
  });
});

describe('FilterToolbar + useClosetFilter + CelebrityGrid integration', () => {
  it('filters by Chinese query and Spine # and restores cleanly via clear button', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FilterAndGridHarness />);

    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_LISTS} / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('reset-filters-btn')).toBeDisabled();
    expect(screen.queryByTestId('search-clear-btn')).not.toBeInTheDocument();

    // Search by Chinese celebrity name
    const expectedBongCount = filterAndSortLists(
      CATALOG.lists,
      CATALOG.filmsById,
      { ...DEFAULT_FILTER_STATE, query: '奉俊昊' },
    ).length;
    const searchInput = screen.getByTestId('search-input');
    await user.type(searchInput, '奉俊昊');
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${expectedBongCount} / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('celebrity-card-closet-530')).toBeInTheDocument();
    expect(screen.getByTestId('search-clear-btn')).toBeInTheDocument();
    expect(screen.getByTestId('reset-filters-btn')).toBeEnabled();

    // Clear search button clears query and restores all lists
    await user.click(screen.getByTestId('search-clear-btn'));
    expect(searchInput).toHaveValue('');
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_LISTS} / ${TOTAL_LISTS}`,
    );

    // Search by Spine #2 (Seven Samurai -> includes closet-771)
    const expectedSpine2Count = filterAndSortLists(
      CATALOG.lists,
      CATALOG.filmsById,
      { ...DEFAULT_FILTER_STATE, query: '#2' },
    ).length;
    await user.type(searchInput, '#2');
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${expectedSpine2Count} / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('celebrity-card-closet-771')).toBeInTheDocument();
  });

  it('filters by English query matching Christopher Nolan dual lists', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FilterAndGridHarness />);

    const expectedNolanCount = filterAndSortLists(
      CATALOG.lists,
      CATALOG.filmsById,
      { ...DEFAULT_FILTER_STATE, query: 'Nolan' },
    ).length;
    await user.type(screen.getByTestId('search-input'), 'Nolan');
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${expectedNolanCount} / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('celebrity-card-closet-984')).toBeInTheDocument();
    expect(screen.getByTestId('celebrity-card-top10-191')).toBeInTheDocument();
  });

  it('filters by listType and compound raw role pills', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FilterAndGridHarness />);

    // List type filters
    await user.click(screen.getByTestId('filter-type-closet-picks'));
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_CLOSET_LISTS} / ${TOTAL_LISTS}`,
    );
    await user.click(screen.getByTestId('filter-type-top-10'));
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_TOP10_LISTS} / ${TOTAL_LISTS}`,
    );
    await user.click(screen.getByTestId('filter-type-all'));
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_LISTS} / ${TOTAL_LISTS}`,
    );

    // Compound role filters MUST pass raw role strings (not slug) so matches > 0
    const actorDirectorCount = CATALOG.lists.filter(
      (l) => l.role === 'Actor & Director',
    ).length;
    await user.click(screen.getByTestId('filter-role-actor-director'));
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${actorDirectorCount} / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('celebrity-card-closet-486')).toBeInTheDocument();
    expect(screen.getByTestId('celebrity-card-closet-647')).toBeInTheDocument();

    const directorDesignerCount = CATALOG.lists.filter(
      (l) => l.role === 'Director & Designer',
    ).length;
    await user.click(screen.getByTestId('filter-role-director-designer'));
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${directorDesignerCount} / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('celebrity-card-closet-944')).toBeInTheDocument();

    await user.click(screen.getByTestId('filter-role-all'));
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_LISTS} / ${TOTAL_LISTS}`,
    );
  });

  it('sorts by picks-desc and name-asc, paginates incrementally, and resets via toolbar without mutating DEFAULT_FILTER_STATE', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FilterAndGridHarness />);

    // Paginated initial render loads 18 cards and expands by 24 via load-more button
    expect(
      screen.getByTestId('celebrity-grid').querySelectorAll('article'),
    ).toHaveLength(18);
    await user.click(screen.getByTestId('grid-load-more-btn'));
    expect(
      screen.getByTestId('celebrity-grid').querySelectorAll('article'),
    ).toHaveLength(42);

    // Sort by picks-desc puts the list with the highest pick count first
    const expectedPicksFirst = filterAndSortLists(
      CATALOG.lists,
      CATALOG.filmsById,
      { ...DEFAULT_FILTER_STATE, sortBy: 'picks-desc' },
    )[0];
    const sortSelect = screen.getByTestId('sort-select');
    await user.selectOptions(sortSelect, 'picks-desc');
    const gridAfterPicksSort = screen.getByTestId('celebrity-grid');
    const firstCardPicks = gridAfterPicksSort.querySelector('article');
    expect(firstCardPicks).toHaveAttribute(
      'data-testid',
      `celebrity-card-${expectedPicksFirst.id}`,
    );

    // Sort by name-asc puts the alphabetically first celebrity first
    const expectedAlphaFirst = [...CATALOG.lists].sort(
      (a, b) =>
        a.celebrityName.localeCompare(b.celebrityName, 'en', {
          sensitivity: 'base',
        }) || a.id.localeCompare(b.id),
    )[0];
    await user.selectOptions(sortSelect, 'name-asc');
    const firstCardName = screen
      .getByTestId('celebrity-grid')
      .querySelector('article');
    expect(firstCardName).toHaveAttribute(
      'data-testid',
      `celebrity-card-${expectedAlphaFirst.id}`,
    );

    // Reset restores DEFAULT_FILTER_STATE without mutating it
    await user.click(screen.getByTestId('reset-filters-btn'));
    expect(DEFAULT_FILTER_STATE).toEqual({
      query: '',
      listType: 'all',
      role: 'all',
      sortBy: 'featured',
    });
    expect(sortSelect).toHaveValue('featured');
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_LISTS} / ${TOTAL_LISTS}`,
    );
  });

  it('shows empty-filter-state with unique reset-filters-btn in DOM and working empty reset button', async () => {
    const user = userEvent.setup({ delay: null });
    render(<FilterAndGridHarness />);

    await user.type(screen.getByTestId('search-input'), 'zzzz-no-such-film-999');
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `0 / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('empty-filter-state')).toBeInTheDocument();
    expect(screen.queryByTestId('celebrity-grid')).not.toBeInTheDocument();

    // Critical Playwright strict-mode invariant: reset-filters-btn must be unique in DOM
    expect(screen.getAllByTestId('reset-filters-btn')).toHaveLength(1);

    await user.click(screen.getByTestId('empty-filter-reset-btn'));
    expect(screen.getByTestId('match-count')).toHaveTextContent(
      `${TOTAL_LISTS} / ${TOTAL_LISTS}`,
    );
    expect(screen.getByTestId('celebrity-grid')).toBeInTheDocument();
  });
});

describe('CelebrityRail', () => {
  it('renders featured windowed rail with browse-all link, distinguishes Christopher Nolan dual lists, exposes aria-current on active item only, and switches active list', async () => {
    const user = userEvent.setup({ delay: null });
    const onSelectList = vi.fn();

    render(
      <CelebrityRail
        lists={CATALOG.lists}
        activeListId="closet-984"
        onSelectList={onSelectList}
      />,
    );

    const rail = screen.getByTestId('celebrity-rail');
    expect(rail).toBeInTheDocument();
    expect(screen.getByTestId('celebrity-rail-browse-all')).toBeInTheDocument();

    const nolanCloset = screen.getByTestId('celebrity-rail-item-closet-984');
    const nolanTop10 = screen.getByTestId('celebrity-rail-item-top10-191');

    expect(nolanCloset).toHaveAttribute('data-active', 'true');
    expect(nolanCloset).toHaveAttribute('aria-current', 'true');
    expect(nolanCloset).toHaveTextContent('Closet');
    expect(nolanTop10).toHaveAttribute('data-active', 'false');
    expect(nolanTop10).not.toHaveAttribute('aria-current');
    expect(nolanTop10).toHaveTextContent('Top 10');

    await user.click(nolanTop10);
    expect(onSelectList).toHaveBeenCalledTimes(1);
    expect(onSelectList).toHaveBeenCalledWith('top10-191');
  });

  it('returns null when filtered lists array is empty', () => {
    const { container } = render(
      <CelebrityRail lists={[]} activeListId="" onSelectList={vi.fn()} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe('CelebrityCard & CelebrityPortrait', () => {
  it('isolates card selection from mini-spine clicks with zero nested buttons and renders all 20 mini-spines', async () => {
    const user = userEvent.setup({ delay: null });
    const coppolaList = requireList('closet-944');
    const onSelectList = vi.fn();
    const onSelectMiniSpine = vi.fn();

    render(
      <CelebrityCard
        list={coppolaList}
        filmsById={CATALOG.filmsById}
        isActive={false}
        onSelectList={onSelectList}
        onSelectMiniSpine={onSelectMiniSpine}
      />,
    );

    const card = screen.getByTestId('celebrity-card-closet-944');
    expect(card).toHaveAttribute('data-active', 'false');
    expect(card).toHaveAttribute('data-list-type', 'closet-picks');

    // Valid HTML5: zero nested <button> inside <button>
    expect(card.querySelectorAll('button button')).toHaveLength(0);

    // Renders all 20 picks in mini-spine strip
    const miniSpines = card.querySelectorAll(
      '[data-testid^="celebrity-card-mini-spine-closet-944-"]',
    );
    expect(miniSpines).toHaveLength(20);

    const firstFilmId = coppolaList.picks[0].filmId;
    const firstFilm = CATALOG.filmsById[firstFilmId];
    const firstMiniSpine = screen.getByTestId(
      `celebrity-card-mini-spine-closet-944-${firstFilmId}`,
    );

    // Hovering mini-spine reveals film title in non-clipped caption bar
    fireEvent.mouseEnter(firstMiniSpine);
    expect(card).toHaveTextContent(firstFilm.title);

    // Clicking mini-spine calls onSelectMiniSpine ONLY (never onSelectList)
    await user.click(firstMiniSpine);
    expect(onSelectMiniSpine).toHaveBeenCalledTimes(1);
    expect(onSelectMiniSpine).toHaveBeenCalledWith(
      'closet-944',
      firstFilmId,
      firstMiniSpine,
    );
    expect(onSelectList).toHaveBeenCalledTimes(0);

    // Clicking card header button calls onSelectList once
    await user.click(within(card).getByText(coppolaList.celebrityName));
    expect(onSelectList).toHaveBeenCalledTimes(1);
    expect(onSelectList).toHaveBeenCalledWith('closet-944');
    expect(onSelectMiniSpine).toHaveBeenCalledTimes(1);
  });

  it('cascades portrait image fallback primary -> S3 -> monogram and resets when list changes', () => {
    const bong = requireList('closet-530');
    const scorsese = requireList('top10-214');

    const { rerender } = render(<CelebrityPortrait list={bong} size="lg" />);

    const img = screen.getByRole('img', { name: bong.celebrityName });
    expect(img).toHaveAttribute('src', bong.portraitUrl);
    expect(img).toHaveAttribute('referrerpolicy', 'no-referrer');

    // Error 1 -> transitions to S3 fallback
    fireEvent.error(img);
    expect(img).toHaveAttribute('src', bong.portraitFallbackS3Url);

    // Error 2 -> unmounts <img> and renders monogram badge
    fireEvent.error(img);
    expect(screen.queryByRole('img', { name: bong.celebrityName })).toHaveAttribute(
      'data-portrait-fallback',
      'true',
    );
    expect(document.querySelector('img')).toBeNull();

    // Switching list resets portrait back to primary stage
    rerender(<CelebrityPortrait list={scorsese} size="lg" />);
    const nextImg = screen.getByRole('img', { name: scorsese.celebrityName });
    expect(nextImg.tagName).toBe('IMG');
    expect(nextImg).toHaveAttribute('src', scorsese.portraitUrl);
  });

  it('omits dangling middot when celebrityNameZh is undefined and ignores prototype-key filmId safely', () => {
    const baseList = requireList('closet-530');
    const syntheticList: CelebrityPickList = {
      ...baseList,
      id: 'closet-proto-guard-test',
      celebrityNameZh: undefined,
      picks: [
        { filmId: 'constructor', order: 1 },
        { filmId: 'toString', order: 2 },
        baseList.picks[0],
      ],
    };

    render(
      <CelebrityCard
        list={syntheticList}
        filmsById={CATALOG.filmsById}
        isActive={false}
        onSelectList={vi.fn()}
        onSelectMiniSpine={vi.fn()}
      />,
    );

    const card = screen.getByTestId('celebrity-card-closet-proto-guard-test');
    expect(card).toHaveTextContent('1 张碟片');
    expect(card.textContent).not.toContain(`·${syntheticList.roleZh}`);
    expect(
      card.querySelectorAll(
        '[data-testid^="celebrity-card-mini-spine-closet-proto-guard-test-"]',
      ),
    ).toHaveLength(1);
  });
});

describe('ActiveListStage, PhysicalDiscShelf, DiscSpine3D, CoverRackGrid & ShelfPeekBar', () => {
  it('renders Closet Picks metadata, Vimeo link, authentic spine marks, contrast colors, and hover/peek sync', async () => {
    const user = userEvent.setup({ delay: null });
    const bong = requireList('closet-530');
    const onOpenFilm = vi.fn();
    const onPrevList = vi.fn();
    const onNextList = vi.fn();

    render(
      <ActiveListStage
        list={bong}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={true}
        onPrevList={onPrevList}
        onNextList={onNextList}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={onOpenFilm}
      />,
    );

    const stage = screen.getByTestId('active-list-stage');
    expect(stage).toHaveAttribute('data-list-id', 'closet-530');
    expect(stage).toHaveAttribute('data-shelf-mode', 'spines');
    expect(screen.getByTestId('active-list-title')).toHaveTextContent(
      bong.listTitle,
    );

    const officialLink = screen.getByTestId('active-list-official-link');
    expect(officialLink).toHaveAttribute('href', bong.officialListUrl);
    expect(officialLink).toHaveAttribute('target', '_blank');
    expect(officialLink).toHaveAttribute('rel', 'noopener noreferrer');

    const vimeoLink = screen.getByTestId('active-list-vimeo-link');
    expect(vimeoLink).toHaveAttribute('href', bong.vimeoUrl);
    expect(vimeoLink).toHaveAttribute('target', '_blank');
    expect(vimeoLink).toHaveAttribute('rel', 'noopener noreferrer');

    expect(screen.getByTestId('prev-list-btn')).toBeDisabled();
    expect(screen.getByTestId('next-list-btn')).toBeEnabled();
    await user.click(screen.getByTestId('next-list-btn'));
    expect(onNextList).toHaveBeenCalledTimes(1);

    // Check numbered spines (#697, #48) and Eclipse null spine (boxset-720)
    const numberedSpine = screen.getByTestId('disc-spine-film-28594');
    expect(numberedSpine).toHaveAttribute('data-film-id', 'film-28594');
    expect(numberedSpine).toHaveAttribute('data-spine-number', '697');
    expect(numberedSpine).toHaveAttribute('data-thickness', 'standard-14mm');
    expect(numberedSpine).toHaveTextContent('#697');

    const eclipseSpine = screen.getByTestId('disc-spine-boxset-720');
    expect(eclipseSpine).toHaveAttribute('data-spine-number', '');
    expect(eclipseSpine).toHaveAttribute('data-thickness', 'box-22mm');
    expect(eclipseSpine).toHaveTextContent('ECLIPSE');

    const blackOrpheusSpine = screen.getByTestId('disc-spine-film-344');
    expect(blackOrpheusSpine).toHaveAttribute('data-spine-number', '48');
    expect(blackOrpheusSpine).toHaveTextContent('#48');

    // Hovering a spine pulls it out and syncs ShelfPeekBar
    fireEvent.mouseEnter(eclipseSpine);
    expect(eclipseSpine).toHaveAttribute('data-pulled', 'true');
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById['boxset-720'].title,
    );

    // Releasing hover returns spine to rest while keeping ShelfPeekBar pinned so open CTA works
    fireEvent.mouseLeave(eclipseSpine);
    expect(eclipseSpine).toHaveAttribute('data-pulled', 'false');
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById['boxset-720'].title,
    );

    await user.click(screen.getByTestId('shelf-peek-open-btn'));
    expect(onOpenFilm).toHaveBeenCalledTimes(1);
    expect(onOpenFilm).toHaveBeenCalledWith(
      'boxset-720',
      screen.getByTestId('shelf-peek-open-btn'),
    );

    // Desktop click directly opens a spine on first click
    await user.click(numberedSpine);
    expect(onOpenFilm).toHaveBeenCalledTimes(2);
    expect(onOpenFilm).toHaveBeenLastCalledWith('film-28594', numberedSpine);
  });

  it('omits Vimeo link on Top 10 lists, renders verbatim quotes, handles Wes Anderson tie without quote, and enforces contrast on film-588 / triple-17mm on film-165', () => {
    const scorsese = requireList('top10-214');
    const wes = requireList('top10-115');
    const edgar = requireList('closet-771');
    const nolanCloset = requireList('closet-984');

    const { rerender } = render(
      <ActiveListStage
        list={scorsese}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={true}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );

    expect(
      screen.queryByTestId('active-list-vimeo-link'),
    ).not.toBeInTheDocument();
    expect(screen.getByTestId('shelf-peek-bar')).toHaveTextContent(
      scorsese.picks[0].quote ?? '',
    );

    // Wes Anderson Top 10: order 3 is '3 (tie)' with quote === undefined
    rerender(
      <ActiveListStage
        list={wes}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={true}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );
    const wesTieSpine = screen.getByTestId(`disc-spine-${wes.picks[2].filmId}`);
    fireEvent.mouseEnter(wesTieSpine);
    expect(screen.getByTestId('shelf-peek-bar')).toHaveTextContent('3 (tie)');
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[wes.picks[2].filmId].title,
    );

    // Edgar Wright Closet Picks contains film-165 (Seven Samurai, triple-17mm, #2)
    rerender(
      <ActiveListStage
        list={edgar}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={true}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );
    const sevenSamuraiSpine = screen.getByTestId('disc-spine-film-165');
    expect(sevenSamuraiSpine).toHaveAttribute('data-thickness', 'triple-17mm');
    expect(sevenSamuraiSpine).toHaveAttribute('data-spine-number', '2');

    // Christopher Nolan Closet Picks contains boxset-334 (The Killers, #176, box-22mm)
    rerender(
      <ActiveListStage
        list={nolanCloset}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={true}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );
    const killersSpine = screen.getByTestId('disc-spine-boxset-334');
    expect(killersSpine).toHaveAttribute('data-spine-number', '176');
    expect(killersSpine).toHaveAttribute('data-thickness', 'box-22mm');
    expect(killersSpine).toHaveTextContent('#176');

    // Locate the verified catalog list containing film-588 (gold #8c6929 -> #ffffff WCAG AA contrast)
    const mishimaList = CATALOG.lists.find((l) =>
      l.picks.some((p) => p.filmId === 'film-588'),
    );
    expect(mishimaList).toBeDefined();
    rerender(
      <ActiveListStage
        list={mishimaList!}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={true}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );
    const mishimaSpine = screen.getByTestId('disc-spine-film-588');
    const mishimaFront = mishimaSpine.querySelector('.disc-spine-front');
    expect(mishimaFront).toHaveStyle({ color: 'rgb(255, 255, 255)' });
  });

  it('supports roving tabIndex keyboard nav (ArrowRight/Left/Home/End/Enter/Space) with zero double-fire and clean list-switch reset', async () => {
    const user = userEvent.setup({ delay: null });
    const coppola = requireList('closet-944'); // 20 picks
    const lynch = requireList('closet-666'); // 7 picks
    const onOpenFilm = vi.fn();

    const { rerender } = render(
      <div>
        <button type="button" data-testid="external-focus-anchor">
          External
        </button>
        <ActiveListStage
          list={coppola}
          filmsById={CATALOG.filmsById}
          shelfMode="spines"
          selectedFilmId={null}
          hasPrevList={true}
          hasNextList={true}
          onPrevList={vi.fn()}
          onNextList={vi.fn()}
          onChangeShelfMode={vi.fn()}
          onOpenFilm={onOpenFilm}
        />
      </div>,
    );

    const firstId = coppola.picks[0].filmId;
    const secondId = coppola.picks[1].filmId;
    const lastId = coppola.picks[19].filmId;

    const firstSpine = screen.getByTestId(`disc-spine-${firstId}`);
    const secondSpine = screen.getByTestId(`disc-spine-${secondId}`);
    const lastSpine = screen.getByTestId(`disc-spine-${lastId}`);

    expect(firstSpine).toHaveAttribute('tabindex', '0');
    expect(secondSpine).toHaveAttribute('tabindex', '-1');

    // Focus first spine -> ArrowRight -> moves focus to index 1 & pulls it
    act(() => {
      firstSpine.focus();
    });
    fireEvent.keyDown(firstSpine, { key: 'ArrowRight' });
    expect(document.activeElement).toBe(secondSpine);
    expect(secondSpine).toHaveAttribute('tabindex', '0');
    expect(secondSpine).toHaveAttribute('data-pulled', 'true');
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[secondId].title,
    );

    // ArrowLeft clamps back to 0, pressing ArrowLeft at 0 stays at 0
    fireEvent.keyDown(secondSpine, { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(firstSpine);
    fireEvent.keyDown(firstSpine, { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(firstSpine);

    // End jumps to index 19 (last spine of 20-disc shelf)
    fireEvent.keyDown(firstSpine, { key: 'End' });
    expect(document.activeElement).toBe(lastSpine);
    expect(lastSpine).toHaveAttribute('data-pulled', 'true');

    // Enter activates exactly ONCE (no double-fire with native button click)
    await user.keyboard('{Enter}');
    expect(onOpenFilm).toHaveBeenCalledTimes(1);
    expect(onOpenFilm).toHaveBeenLastCalledWith(lastId, lastSpine);

    // Space activates exactly ONCE
    await user.keyboard(' ');
    expect(onOpenFilm).toHaveBeenCalledTimes(2);
    expect(onOpenFilm).toHaveBeenLastCalledWith(lastId, lastSpine);

    // Home jumps back to index 0
    fireEvent.keyDown(lastSpine, { key: 'Home' });
    expect(document.activeElement).toBe(firstSpine);

    // Move focus to index 19 then focus an external button, then switch from 20-disc list to 7-disc list
    fireEvent.keyDown(firstSpine, { key: 'End' });
    const externalBtn = screen.getByTestId('external-focus-anchor');
    act(() => {
      externalBtn.focus();
    });
    expect(document.activeElement).toBe(externalBtn);

    rerender(
      <div>
        <button type="button" data-testid="external-focus-anchor">
          External
        </button>
        <ActiveListStage
          list={lynch}
          filmsById={CATALOG.filmsById}
          shelfMode="spines"
          selectedFilmId={null}
          hasPrevList={true}
          hasNextList={true}
          onPrevList={vi.fn()}
          onNextList={vi.fn()}
          onChangeShelfMode={vi.fn()}
          onOpenFilm={onOpenFilm}
        />
      </div>,
    );

    // Switching lists must NOT steal DOM focus and must reset roving index, pull state, and peek bar
    expect(document.activeElement).toBe(externalBtn);
    const lynchFirstId = lynch.picks[0].filmId;
    const lynchFirstSpine = screen.getByTestId(`disc-spine-${lynchFirstId}`);
    expect(lynchFirstSpine).toHaveAttribute('tabindex', '0');
    expect(lynchFirstSpine).toHaveAttribute('data-pulled', 'false');
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[lynchFirstId].title,
    );
  });

  it('enforces two-step touch interaction: tap #1 pulls & peeks without opening, tap #2 opens', () => {
    const bong = requireList('closet-530');
    const onOpenFilm = vi.fn();

    render(
      <ActiveListStage
        list={bong}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={onOpenFilm}
      />,
    );

    const spineAId = bong.picks[1].filmId;
    const spineBId = bong.picks[2].filmId;
    const spineA = screen.getByTestId(`disc-spine-${spineAId}`);
    const spineB = screen.getByTestId(`disc-spine-${spineBId}`);

    // Tap #1 on resting spine A -> pulls out, updates peek bar, does NOT open
    fireEvent.touchStart(spineA);
    fireEvent.focus(spineA);
    fireEvent.click(spineA);

    expect(spineA).toHaveAttribute('data-pulled', 'true');
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[spineAId].title,
    );
    expect(onOpenFilm).toHaveBeenCalledTimes(0);

    // Tapping a different resting spine B switches pull to B without opening
    fireEvent.touchStart(spineB);
    fireEvent.focus(spineB);
    fireEvent.click(spineB);

    expect(spineB).toHaveAttribute('data-pulled', 'true');
    expect(spineA).toHaveAttribute('data-pulled', 'false');
    expect(onOpenFilm).toHaveBeenCalledTimes(0);

    // Tap #2 on already-pulled spine B -> opens film case
    fireEvent.touchStart(spineB);
    fireEvent.click(spineB);

    expect(onOpenFilm).toHaveBeenCalledTimes(1);
    expect(onOpenFilm).toHaveBeenCalledWith(spineBId, spineB);
  });

  it('toggles between Spines and Covers modes cleanly without rendering M3-reserved test IDs', async () => {
    const user = userEvent.setup({ delay: null });
    const bong = requireList('closet-530');
    const onOpenFilm = vi.fn();

    function StageModeHarness() {
      const [mode, setMode] = useState<ShelfViewMode>('spines');
      return (
        <ActiveListStage
          list={bong}
          filmsById={CATALOG.filmsById}
          shelfMode={mode}
          selectedFilmId={bong.picks[0].filmId}
          hasPrevList={true}
          hasNextList={true}
          onPrevList={vi.fn()}
          onNextList={vi.fn()}
          onChangeShelfMode={setMode}
          onOpenFilm={onOpenFilm}
        />
      );
    }

    render(<StageModeHarness />);

    expect(screen.getByTestId('physical-disc-shelf')).toBeInTheDocument();
    expect(screen.queryByTestId('cover-rack-grid')).not.toBeInTheDocument();

    // Switch to Covers mode
    await user.click(screen.getByTestId('shelf-mode-covers-btn'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-shelf-mode',
      'covers',
    );
    expect(screen.getByTestId('cover-rack-grid')).toBeInTheDocument();
    expect(screen.queryByTestId('physical-disc-shelf')).not.toBeInTheDocument();

    // Zero collision with M3-reserved Case Viewer testids
    expect(
      screen.queryByTestId('case-edition-sticker'),
    ).not.toBeInTheDocument();
    expect(screen.queryByTestId('case-poster-img')).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('case-poster-fallback'),
    ).not.toBeInTheDocument();

    const coverCard = screen.getByTestId(
      `cover-rack-card-${bong.picks[1].filmId}`,
    );
    expect(coverCard).toHaveAttribute('data-film-id', bong.picks[1].filmId);
    fireEvent.mouseEnter(coverCard);
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[bong.picks[1].filmId].title,
    );

    await user.click(coverCard);
    expect(onOpenFilm).toHaveBeenCalledTimes(1);
    expect(onOpenFilm).toHaveBeenCalledWith(bong.picks[1].filmId, coverCard);

    // Switch back to Spines mode
    await user.click(screen.getByTestId('shelf-mode-spines-btn'));
    expect(screen.getByTestId('physical-disc-shelf')).toBeInTheDocument();
  });

  it('handles an empty picks list gracefully without throwing', () => {
    const emptyList: CelebrityPickList = {
      ...requireList('closet-530'),
      id: 'closet-empty-test',
      picks: [],
    };

    render(
      <ActiveListStage
        list={emptyList}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={false}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );

    expect(screen.getByTestId('active-list-stage')).toBeInTheDocument();
    expect(screen.queryByTestId('physical-disc-shelf')).not.toBeInTheDocument();
    expect(screen.queryByTestId('shelf-peek-bar')).not.toBeInTheDocument();
  });

  it('recovers from touch pointerCancel/touchCancel so mobile blur releases spine and hybrid mouseEnter hover works', () => {
    const bong = requireList('closet-530');
    const onOpenFilm = vi.fn();

    const dispatchTouchPointer = (
      target: Element,
      type: 'pointerdown' | 'pointercancel',
    ) => {
      const evt = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperty(evt, 'pointerType', { value: 'touch' });
      fireEvent(target, evt);
    };

    render(
      <ActiveListStage
        list={bong}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={onOpenFilm}
      />,
    );

    const spineA = screen.getByTestId(`disc-spine-${bong.picks[1].filmId}`);

    // Mobile flow: Tap #1 pulls Spine A -> horizontal scroll fires pointerdown(touch) + pointercancel -> tap outside (blur) releases Spine A
    dispatchTouchPointer(spineA, 'pointerdown');
    fireEvent.focus(spineA);
    fireEvent.click(spineA);
    expect(spineA).toHaveAttribute('data-pulled', 'true');
    expect(onOpenFilm).toHaveBeenCalledTimes(0);

    dispatchTouchPointer(spineA, 'pointerdown');
    dispatchTouchPointer(spineA, 'pointercancel');
    fireEvent.blur(spineA);
    expect(spineA).toHaveAttribute('data-pulled', 'false');

    // Hybrid touch+mouse flow (pointercancel): cancelled touch scroll does NOT block subsequent mouseEnter hover
    dispatchTouchPointer(spineA, 'pointerdown');
    dispatchTouchPointer(spineA, 'pointercancel');
    fireEvent.mouseEnter(spineA);
    expect(spineA).toHaveAttribute('data-pulled', 'true');
    fireEvent.mouseLeave(spineA);
    expect(spineA).toHaveAttribute('data-pulled', 'false');

    // Hybrid touch+mouse flow (touchcancel): cancelled touchStart does NOT block subsequent mouseEnter hover
    fireEvent.touchStart(spineA);
    fireEvent.touchCancel(spineA);
    fireEvent.mouseEnter(spineA);
    expect(spineA).toHaveAttribute('data-pulled', 'true');
  });

  it('clears stale pulledFilmId across spines -> covers -> spines transitions while preserving ShelfPeekBar', async () => {
    const user = userEvent.setup({ delay: null });
    const bong = requireList('closet-530');
    const targetFilmId = bong.picks[2].filmId;

    // 1. Internal mode button flow
    function ModeToggleHarness() {
      const [mode, setMode] = useState<ShelfViewMode>('spines');
      return (
        <ActiveListStage
          list={bong}
          filmsById={CATALOG.filmsById}
          shelfMode={mode}
          selectedFilmId={null}
          hasPrevList={false}
          hasNextList={true}
          onPrevList={vi.fn()}
          onNextList={vi.fn()}
          onChangeShelfMode={setMode}
          onOpenFilm={vi.fn()}
        />
      );
    }

    const { unmount } = render(<ModeToggleHarness />);
    const spine = screen.getByTestId(`disc-spine-${targetFilmId}`);
    fireEvent.mouseEnter(spine);
    expect(spine).toHaveAttribute('data-pulled', 'true');
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[targetFilmId].title,
    );

    // Switch to covers without prior mouseLeave/blur, then back to spines
    await user.click(screen.getByTestId('shelf-mode-covers-btn'));
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[targetFilmId].title,
    );
    await user.click(screen.getByTestId('shelf-mode-spines-btn'));
    expect(
      screen.getByTestId(`disc-spine-${targetFilmId}`),
    ).toHaveAttribute('data-pulled', 'false');
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[targetFilmId].title,
    );
    unmount();

    // 2. External shelfMode prop transition flow
    const { rerender } = render(
      <ActiveListStage
        list={bong}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );
    fireEvent.mouseEnter(screen.getByTestId(`disc-spine-${targetFilmId}`));
    expect(
      screen.getByTestId(`disc-spine-${targetFilmId}`),
    ).toHaveAttribute('data-pulled', 'true');

    rerender(
      <ActiveListStage
        list={bong}
        filmsById={CATALOG.filmsById}
        shelfMode="covers"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[targetFilmId].title,
    );

    rerender(
      <ActiveListStage
        list={bong}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );
    expect(
      screen.getByTestId(`disc-spine-${targetFilmId}`),
    ).toHaveAttribute('data-pulled', 'false');
    expect(screen.getByTestId('shelf-peek-title')).toHaveTextContent(
      CATALOG.filmsById[targetFilmId].title,
    );
  });

  it('ignores prototype-key filmId safely in ActiveListStage without crashing', () => {
    const baseList = requireList('closet-530');
    const protoList: CelebrityPickList = {
      ...baseList,
      id: 'closet-stage-proto-test',
      picks: [
        { filmId: 'constructor', order: 1 },
        { filmId: 'hasOwnProperty', order: 2 },
        baseList.picks[0],
      ],
    };

    render(
      <ActiveListStage
        list={protoList}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={false}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );

    expect(screen.getByTestId('active-list-stage')).toHaveTextContent(
      '1 张碟片',
    );
    expect(
      screen.getByTestId(`disc-spine-${baseList.picks[0].filmId}`),
    ).toBeInTheDocument();
  });

  it('invokes onPullFilm exactly once per ArrowRight keyboard navigation step', () => {
    const bong = requireList('closet-530');
    const picks = bong.picks.slice(0, 3).map((entry) => ({
      entry,
      film: CATALOG.filmsById[entry.filmId],
    }));
    const onPullFilm = vi.fn();

    render(
      <PhysicalDiscShelf
        listId={bong.id}
        listTitle={bong.listTitle}
        picks={picks}
        pulledFilmId={null}
        selectedFilmId={null}
        onPullFilm={onPullFilm}
        onReleaseFilm={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );

    const firstSpine = screen.getByTestId(`disc-spine-${picks[0].film.id}`);
    act(() => {
      firstSpine.focus();
    });
    expect(onPullFilm).toHaveBeenCalledTimes(1);
    expect(onPullFilm).toHaveBeenLastCalledWith(picks[0].film.id);

    onPullFilm.mockClear();
    fireEvent.keyDown(firstSpine, { key: 'ArrowRight' });
    expect(onPullFilm).toHaveBeenCalledTimes(1);
    expect(onPullFilm).toHaveBeenLastCalledWith(picks[1].film.id);
  });

  it('resets stale pulledFilmId across List A -> List B -> List A via both external prop rerender and internal next/prev buttons without blur', () => {
    const listA = requireList('closet-530');
    const listB = requireList('closet-666');
    const spine2Id = listA.picks[1].filmId;

    // 1. External list prop rerender flow (List A -> List B -> List A)
    const { rerender, unmount } = render(
      <ActiveListStage
        list={listA}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );

    const spine2A = screen.getByTestId(`disc-spine-${spine2Id}`);
    fireEvent.mouseEnter(spine2A);
    expect(spine2A).toHaveAttribute('data-pulled', 'true');
    expect(
      screen.getByTestId('physical-disc-shelf').querySelector('.closet-shelf-track'),
    ).toHaveAttribute('data-has-pulled', 'true');

    // Switch to List B without leaving/blurring Spine 2 and without hovering List B
    rerender(
      <ActiveListStage
        list={listB}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={true}
        hasNextList={false}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );
    expect(
      screen.getByTestId('physical-disc-shelf').querySelector('.closet-shelf-track'),
    ).toHaveAttribute('data-has-pulled', 'false');

    // Switch back to List A -> Spine 2 MUST NOT resurrect stale pulled state
    rerender(
      <ActiveListStage
        list={listA}
        filmsById={CATALOG.filmsById}
        shelfMode="spines"
        selectedFilmId={null}
        hasPrevList={false}
        hasNextList={true}
        onPrevList={vi.fn()}
        onNextList={vi.fn()}
        onChangeShelfMode={vi.fn()}
        onOpenFilm={vi.fn()}
      />,
    );
    expect(screen.getByTestId(`disc-spine-${spine2Id}`)).toHaveAttribute(
      'data-pulled',
      'false',
    );
    expect(
      screen.getByTestId('physical-disc-shelf').querySelector('.closet-shelf-track'),
    ).toHaveAttribute('data-has-pulled', 'false');
    unmount();

    // 2. Internal next-list-btn -> prev-list-btn flow after mobile touch tap #1 without blur
    const pair = [listA, listB];
    function ListStepperHarness() {
      const [index, setIndex] = useState(0);
      return (
        <ActiveListStage
          list={pair[index]}
          filmsById={CATALOG.filmsById}
          shelfMode="spines"
          selectedFilmId={null}
          hasPrevList={index > 0}
          hasNextList={index < pair.length - 1}
          onPrevList={() => setIndex((i) => Math.max(0, i - 1))}
          onNextList={() => setIndex((i) => Math.min(pair.length - 1, i + 1))}
          onChangeShelfMode={vi.fn()}
          onOpenFilm={vi.fn()}
        />
      );
    }

    render(<ListStepperHarness />);
    const touchSpine2 = screen.getByTestId(`disc-spine-${spine2Id}`);
    fireEvent.touchStart(touchSpine2);
    fireEvent.focus(touchSpine2);
    fireEvent.click(touchSpine2);
    expect(touchSpine2).toHaveAttribute('data-pulled', 'true');
    expect(
      screen.getByTestId('physical-disc-shelf').querySelector('.closet-shelf-track'),
    ).toHaveAttribute('data-has-pulled', 'true');

    // Simulate mobile taps on next-list-btn then prev-list-btn without firing blur on touchSpine2
    fireEvent.click(screen.getByTestId('next-list-btn'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      listB.id,
    );
    fireEvent.click(screen.getByTestId('prev-list-btn'));
    expect(screen.getByTestId('active-list-stage')).toHaveAttribute(
      'data-list-id',
      listA.id,
    );

    expect(screen.getByTestId(`disc-spine-${spine2Id}`)).toHaveAttribute(
      'data-pulled',
      'false',
    );
    expect(
      screen.getByTestId('physical-disc-shelf').querySelector('.closet-shelf-track'),
    ).toHaveAttribute('data-has-pulled', 'false');
  });

  it('guarantees >= 4.5:1 WCAG AA spine text contrast across all 1207 real catalog films', () => {
    const films = Object.values(CATALOG.filmsById);
    expect(films).toHaveLength(1207);

    const failures: string[] = [];
    for (const film of films) {
      const resolvedFg = getReadableTextColor(
        film.spineColor,
        film.spineTextColor,
      );
      const ratio = getContrastRatio(film.spineColor, resolvedFg);
      if (ratio < 4.5) {
        failures.push(
          `${film.id} (${film.title}): bg=${film.spineColor}, fg=${resolvedFg}, ratio=${ratio.toFixed(3)}`,
        );
      }
    }

    expect(failures).toEqual([]);

    // Explicitly assert the 4 previously mid-luminance sensitive catalog films
    for (const filmId of ['film-712', 'film-594', 'film-588', 'film-603']) {
      const film = CATALOG.filmsById[filmId];
      expect(film).toBeDefined();
      const fg = getReadableTextColor(film.spineColor, film.spineTextColor);
      expect(getContrastRatio(film.spineColor, fg)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
