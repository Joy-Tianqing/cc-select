import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Loader2 } from 'lucide-react';
import {
  ARCHIVE_METADATA,
  ARCHIVE_ROLES,
  FEATURED_CATALOG,
} from './data/featured';
import { CATALOG_LAST_SYNCED_AT } from './data/meta';
import {
  createCatalogLookup,
  getCachedFullCatalog,
  loadFullCatalog,
} from './data/catalogLookup';
import type {
  CriterionCatalog,
  FilterState,
  ShelfViewMode,
} from './types/criterion';
import { useClosetFilter } from './hooks/useClosetFilter';
import { DEFAULT_FILTER_STATE } from './utils/searchFilter';
import { readUrlState, writeUrlState } from './utils/urlState';
import type { UrlState } from './utils/urlState';
import { CriterionLogoC } from './components/common/CriterionLogoC';
import { FilterToolbar } from './components/header/FilterToolbar';
import { CelebrityRail } from './components/browser/CelebrityRail';
import { CelebrityGrid } from './components/browser/CelebrityGrid';
import { ActiveListStage } from './components/shelf/ActiveListStage';

const loadDiscCaseModal = () =>
  import('./components/case-viewer/DiscCaseModal');

const LazyDiscCaseModal = lazy(() =>
  loadDiscCaseModal().then((mod) => ({ default: mod.DiscCaseModal })),
);

interface ResolvedUrlSelection {
  listId: string;
  filmId: string | null;
  needsSanitize: boolean;
  needsFullCatalog: boolean;
}

function resolveUrlSelection(
  urlState: UrlState,
  catalog: CriterionCatalog,
  isFullCatalogLoaded: boolean,
): ResolvedUrlSelection {
  const lookup = createCatalogLookup(catalog);
  const defaultList = catalog.lists[0];
  const rawListId = urlState.listId;
  const rawFilmId = urlState.filmId;

  const matchedList = rawListId ? lookup.getListById(rawListId) : undefined;
  const matchedFilm = rawFilmId ? lookup.getFilmById(rawFilmId) : undefined;

  if (rawListId) {
    if (matchedList) {
      if (
        matchedFilm &&
        matchedList.picks.some((pick) => pick.filmId === matchedFilm.id)
      ) {
        return {
          listId: matchedList.id,
          filmId: matchedFilm.id,
          needsSanitize: false,
          needsFullCatalog: false,
        };
      }

      return {
        listId: matchedList.id,
        filmId: null,
        needsSanitize: Boolean(rawFilmId),
        needsFullCatalog: false,
      };
    }

    if (!isFullCatalogLoaded) {
      return {
        listId: defaultList.id,
        filmId: null,
        needsSanitize: false,
        needsFullCatalog: true,
      };
    }
  }

  if (!rawListId && rawFilmId) {
    if (matchedFilm) {
      const ownerList = catalog.lists.find((list) =>
        list.picks.some((pick) => pick.filmId === matchedFilm.id),
      );
      if (ownerList) {
        return {
          listId: ownerList.id,
          filmId: matchedFilm.id,
          needsSanitize: true,
          needsFullCatalog: false,
        };
      }
    }

    if (!isFullCatalogLoaded) {
      return {
        listId: defaultList.id,
        filmId: null,
        needsSanitize: false,
        needsFullCatalog: true,
      };
    }
  }

  return {
    listId: defaultList.id,
    filmId: null,
    needsSanitize: Boolean(rawListId || rawFilmId),
    needsFullCatalog: false,
  };
}

function isNonDefaultFilter(next: FilterState): boolean {
  return (
    next.query.trim().length > 0 ||
    next.listType !== DEFAULT_FILTER_STATE.listType ||
    next.role !== DEFAULT_FILTER_STATE.role ||
    next.sortBy !== DEFAULT_FILTER_STATE.sortBy
  );
}

export default function App() {
  const [catalog, setCatalog] = useState<CriterionCatalog>(
    () => getCachedFullCatalog() ?? FEATURED_CATALOG,
  );
  const isFullArchiveLoaded =
    catalog.lists.length >= ARCHIVE_METADATA.mvpListsCount;
  const [isLoadingArchive, setIsLoadingArchive] = useState(false);

  const initialUrlStateRef = useRef<UrlState | null>(null);
  const initialSelectionRef = useRef<ResolvedUrlSelection | null>(null);
  if (initialUrlStateRef.current === null) {
    initialUrlStateRef.current = readUrlState();
  }
  if (initialSelectionRef.current === null) {
    initialSelectionRef.current = resolveUrlSelection(
      initialUrlStateRef.current,
      catalog,
      isFullArchiveLoaded,
    );
  }

  const pendingUrlRef = useRef<UrlState | null>(
    initialSelectionRef.current.needsFullCatalog
      ? initialUrlStateRef.current
      : null,
  );
  const pendingNextListRef = useRef(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const [activeListId, setActiveListId] = useState<string>(
    () => initialSelectionRef.current!.listId,
  );
  const [openFilmId, setOpenFilmId] = useState<string | null>(
    () => initialSelectionRef.current!.filmId,
  );
  const [shelfMode, setShelfMode] = useState<ShelfViewMode>('spines');
  const [returnFocusEl, setReturnFocusEl] = useState<HTMLElement | null>(null);

  const lastSyncedUrlRef = useRef<{
    listId: string;
    filmId: string | null;
  } | null>(null);

  const lookup = useMemo(() => createCatalogLookup(catalog), [catalog]);

  const ensureFullCatalog = useCallback((): Promise<CriterionCatalog> => {
    const cached = getCachedFullCatalog();
    if (cached) {
      if (catalog !== cached) {
        setCatalog(cached);
      }
      return Promise.resolve(cached);
    }

    setIsLoadingArchive(true);
    return loadFullCatalog()
      .then((fullCatalog) => {
        if (isMountedRef.current) {
          setCatalog(fullCatalog);
          setIsLoadingArchive(false);
        }
        return fullCatalog;
      })
      .catch((error) => {
        if (isMountedRef.current) {
          setIsLoadingArchive(false);
        }
        throw error;
      });
  }, [catalog]);

  // Hydrate pending non-featured deep link immediately on mount
  useEffect(() => {
    if (pendingUrlRef.current && !isFullArchiveLoaded) {
      void ensureFullCatalog();
    }
  }, [ensureFullCatalog, isFullArchiveLoaded]);

  // Complete pending URL hydration or pending Next-list step once full catalog arrives
  useEffect(() => {
    if (!isFullArchiveLoaded) return;

    if (pendingUrlRef.current) {
      const pendingUrl = pendingUrlRef.current;
      pendingUrlRef.current = null;
      const resolved = resolveUrlSelection(pendingUrl, catalog, true);
      lastSyncedUrlRef.current = {
        listId: resolved.listId,
        filmId: resolved.filmId,
      };
      if (resolved.needsSanitize) {
        writeUrlState({
          listId: resolved.listId,
          filmId: resolved.filmId ?? undefined,
        });
      }
      setActiveListId(resolved.listId);
      setOpenFilmId(resolved.filmId);
      setReturnFocusEl(null);
      return;
    }

    if (pendingNextListRef.current) {
      pendingNextListRef.current = false;
      const currentIdx = catalog.lists.findIndex(
        (item) => item.id === activeListId,
      );
      if (currentIdx >= 0 && currentIdx < catalog.lists.length - 1) {
        const nextList = catalog.lists[currentIdx + 1];
        setActiveListId(nextList.id);
        setOpenFilmId(null);
        setReturnFocusEl(null);
      }
    }
  }, [isFullArchiveLoaded, catalog, activeListId]);

  const {
    filter,
    filteredLists,
    matchCount,
    isFiltered,
    setFilter,
    resetFilters,
  } = useClosetFilter({
    lists: catalog.lists,
    filmsById: catalog.filmsById,
  });

  const handleFilterChange = useCallback(
    (nextFilter: FilterState) => {
      setFilter(nextFilter);
      if (!isFullArchiveLoaded && isNonDefaultFilter(nextFilter)) {
        void ensureFullCatalog();
      }
    },
    [setFilter, isFullArchiveLoaded, ensureFullCatalog],
  );

  // Active shelf resolves strictly from loaded catalog.lists so filtering never blanks the stage
  const activeList = useMemo(
    () => lookup.getListById(activeListId) ?? catalog.lists[0],
    [lookup, activeListId, catalog.lists],
  );

  // Order-normalized resolved picks matching ActiveListStage / PhysicalDiscShelf / CoverRackGrid
  const activeResolvedPicks = useMemo(
    () => lookup.getResolvedPicks(activeList),
    [lookup, activeList],
  );

  // Step through filteredLists when the active list is part of the filtered view; fallback to catalog.lists otherwise
  const navLists = useMemo(
    () =>
      filteredLists.some((item) => item.id === activeList.id)
        ? filteredLists
        : catalog.lists,
    [filteredLists, activeList.id, catalog.lists],
  );

  const activeNavIndex = useMemo(
    () => navLists.findIndex((item) => item.id === activeList.id),
    [navLists, activeList.id],
  );

  const hasPrevList = activeNavIndex > 0;
  const hasNextList =
    (activeNavIndex >= 0 && activeNavIndex < navLists.length - 1) ||
    (!isFullArchiveLoaded &&
      !isFiltered &&
      activeNavIndex === navLists.length - 1);

  // Synchronize URL query parameters on sanitization and on every subsequent selection transition
  useEffect(() => {
    if (pendingUrlRef.current) {
      return;
    }

    if (lastSyncedUrlRef.current === null) {
      lastSyncedUrlRef.current = {
        listId: activeList.id,
        filmId: openFilmId,
      };
      if (initialSelectionRef.current?.needsSanitize) {
        writeUrlState({
          listId: activeList.id,
          filmId: openFilmId ?? undefined,
        });
      }
      return;
    }

    if (
      lastSyncedUrlRef.current.listId !== activeList.id ||
      lastSyncedUrlRef.current.filmId !== openFilmId
    ) {
      lastSyncedUrlRef.current = {
        listId: activeList.id,
        filmId: openFilmId,
      };
      writeUrlState({
        listId: activeList.id,
        filmId: openFilmId ?? undefined,
      });
    }
  }, [activeList.id, openFilmId]);

  // Respond to browser history navigation (popstate)
  useEffect(() => {
    const handlePopState = () => {
      const nextUrl = readUrlState();
      const resolved = resolveUrlSelection(
        nextUrl,
        catalog,
        isFullArchiveLoaded,
      );
      if (resolved.needsFullCatalog) {
        pendingUrlRef.current = nextUrl;
        void ensureFullCatalog();
        return;
      }

      pendingUrlRef.current = null;
      if (resolved.needsSanitize) {
        writeUrlState({
          listId: resolved.listId,
          filmId: resolved.filmId ?? undefined,
        });
      }
      lastSyncedUrlRef.current = {
        listId: resolved.listId,
        filmId: resolved.filmId,
      };
      setActiveListId(resolved.listId);
      setOpenFilmId(resolved.filmId);
      setReturnFocusEl(null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [catalog, isFullArchiveLoaded, ensureFullCatalog]);

  // Re-bind returnFocusEl after cross-list jumps or URL deep-link opens when prior trigger is detached/null
  useEffect(() => {
    if (!openFilmId) return;
    if (returnFocusEl && returnFocusEl.isConnected) return;

    const preferredSelector =
      shelfMode === 'covers'
        ? `[data-testid="active-list-stage"] [data-testid="cover-rack-card-${openFilmId}"]`
        : `[data-testid="active-list-stage"] [data-testid="disc-spine-${openFilmId}"]`;

    const nextTarget =
      document.querySelector<HTMLElement>(preferredSelector) ??
      document.querySelector<HTMLElement>(
        '[data-testid="active-list-stage"] [data-testid="shelf-peek-open-btn"]',
      ) ??
      document.querySelector<HTMLElement>(
        `[data-testid="celebrity-rail-item-${activeList.id}"]`,
      );

    if (nextTarget && nextTarget !== returnFocusEl) {
      setReturnFocusEl(nextTarget);
    }
  }, [openFilmId, activeList.id, shelfMode, returnFocusEl]);

  const handleSelectList = useCallback(
    (listId: string) => {
      const targetList = lookup.getListById(listId);
      if (!targetList) return;

      // Ensure explicit user selection syncs URL even when clicking the initially loaded default list on '/'
      if (targetList.id === activeList.id && openFilmId === null) {
        lastSyncedUrlRef.current = { listId: targetList.id, filmId: null };
        writeUrlState({ listId: targetList.id, filmId: undefined });
      }

      setActiveListId(targetList.id);
      setOpenFilmId(null);
      setReturnFocusEl(null);
    },
    [lookup, activeList.id, openFilmId],
  );

  const handlePrevList = useCallback(() => {
    if (!hasPrevList) return;
    const prevList = navLists[activeNavIndex - 1];
    if (prevList) {
      handleSelectList(prevList.id);
    }
  }, [hasPrevList, navLists, activeNavIndex, handleSelectList]);

  const handleNextList = useCallback(() => {
    if (!hasNextList) return;
    const nextList = navLists[activeNavIndex + 1];
    if (nextList) {
      handleSelectList(nextList.id);
      return;
    }
    if (!isFullArchiveLoaded && !isFiltered) {
      pendingNextListRef.current = true;
      void ensureFullCatalog();
    }
  }, [
    hasNextList,
    navLists,
    activeNavIndex,
    handleSelectList,
    isFullArchiveLoaded,
    isFiltered,
    ensureFullCatalog,
  ]);

  const handlePrefetchModal = useCallback(() => {
    void loadDiscCaseModal();
  }, []);

  const handleOpenFilm = useCallback(
    (filmId: string, triggerEl?: HTMLElement | null) => {
      if (!activeResolvedPicks.some((item) => item.film.id === filmId)) {
        return;
      }
      const fallbackActive =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setReturnFocusEl(triggerEl ?? fallbackActive);
      setOpenFilmId(filmId);
    },
    [activeResolvedPicks],
  );

  const handleSelectMiniSpine = useCallback(
    (listId: string, filmId: string, triggerEl?: HTMLElement | null) => {
      const targetList = lookup.getListById(listId);
      if (
        !targetList ||
        !lookup.getFilmById(filmId) ||
        !targetList.picks.some((pick) => pick.filmId === filmId)
      ) {
        return;
      }

      const fallbackActive =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      setReturnFocusEl(triggerEl ?? fallbackActive);
      setActiveListId(targetList.id);
      setOpenFilmId(filmId);
    },
    [lookup],
  );

  const handleCloseModal = useCallback(() => {
    // Do NOT clear returnFocusEl before unmount so useFocusTrap restores focus to the triggering control
    setOpenFilmId(null);
  }, []);

  const openModalContext = useMemo(() => {
    if (!openFilmId) return null;
    const pickIndex = activeResolvedPicks.findIndex(
      (item) => item.film.id === openFilmId,
    );
    if (pickIndex < 0) return null;

    const current = activeResolvedPicks[pickIndex];
    return {
      entry: current.entry,
      film: current.film,
      pickIndex,
      totalPicks: activeResolvedPicks.length,
      otherListsForFilm: lookup.getOtherListsForFilm(
        current.film.id,
        activeList.id,
      ),
    };
  }, [openFilmId, activeResolvedPicks, activeList.id, lookup]);

  const handlePrevDisc = useCallback(() => {
    if (!openModalContext || openModalContext.pickIndex <= 0) return;
    const prevPick = activeResolvedPicks[openModalContext.pickIndex - 1];
    if (prevPick) {
      setOpenFilmId(prevPick.film.id);
    }
  }, [openModalContext, activeResolvedPicks]);

  const handleNextDisc = useCallback(() => {
    if (
      !openModalContext ||
      openModalContext.pickIndex >= activeResolvedPicks.length - 1
    ) {
      return;
    }
    const nextPick = activeResolvedPicks[openModalContext.pickIndex + 1];
    if (nextPick) {
      setOpenFilmId(nextPick.film.id);
    }
  }, [openModalContext, activeResolvedPicks]);

  const handleJumpToList = useCallback(
    (targetListId: string, _targetFilmId?: string) => {
      const targetList = lookup.getListById(targetListId);
      if (!targetList) {
        return;
      }

      setActiveListId(targetList.id);
      setOpenFilmId(null);
      setReturnFocusEl(null);
    },
    [lookup],
  );

  const handleRequestFullCatalog = useCallback(() => {
    if (!isFullArchiveLoaded) {
      void ensureFullCatalog();
    }
  }, [isFullArchiveLoaded, ensureFullCatalog]);

  const effectiveTotalCount = ARCHIVE_METADATA.mvpListsCount;
  const effectiveMatchCount =
    !isFullArchiveLoaded && !isFiltered ? effectiveTotalCount : matchCount;

  return (
    <div className="min-h-dvh overflow-x-clip bg-[var(--bg-canvas)] pt-[env(safe-area-inset-top)] text-[var(--text-primary)]">
      <main className="mx-auto flex w-full min-w-0 max-w-[1400px] flex-col gap-4 px-3 py-3.5 sm:gap-8 sm:px-6 sm:py-8 lg:px-8">
        <CelebrityRail
          lists={catalog.lists}
          activeListId={activeList.id}
          onSelectList={handleSelectList}
          totalArchiveCount={effectiveTotalCount}
          onBrowseAll={handleRequestFullCatalog}
        />

        <ActiveListStage
          list={activeList}
          filmsById={catalog.filmsById}
          shelfMode={shelfMode}
          selectedFilmId={openFilmId}
          hasPrevList={hasPrevList}
          hasNextList={hasNextList}
          onPrevList={handlePrevList}
          onNextList={handleNextList}
          onChangeShelfMode={setShelfMode}
          onOpenFilm={handleOpenFilm}
          onSelectList={handleSelectList}
          getOtherListsForFilm={lookup.getOtherListsForFilm}
          onPrefetchModal={handlePrefetchModal}
        />

        <FilterToolbar
          filter={filter}
          roles={ARCHIVE_ROLES}
          matchCount={effectiveMatchCount}
          totalCount={effectiveTotalCount}
          isLoadingArchive={isLoadingArchive && isFiltered}
          onChange={handleFilterChange}
          onReset={resetFilters}
        />

        <CelebrityGrid
          lists={filteredLists}
          filmsById={catalog.filmsById}
          activeListId={activeList.id}
          onSelectList={handleSelectList}
          onSelectMiniSpine={handleSelectMiniSpine}
          onResetFilters={resetFilters}
          totalArchiveCount={effectiveTotalCount}
          isFullArchiveLoaded={isFullArchiveLoaded}
          isLoadingArchive={isLoadingArchive}
          isFiltered={isFiltered}
          onRequestFullCatalog={handleRequestFullCatalog}
        />
      </main>

      <footer className="mt-6 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 sm:mt-8">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-3 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-[var(--text-secondary)]">
            <CriterionLogoC size={16} className="shrink-0 opacity-85" />
            <span>
              CC Select · 非官方 Criterion Collection 影人选片典藏库（
              {ARCHIVE_METADATA.mvpListsCount} 份片单 ·{' '}
              {ARCHIVE_METADATA.mvpUniqueFilmsCount} 部典藏碟片）
            </span>
            <span
              data-testid="catalog-sync-meta"
              className="cc-tabular rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
            >
              同步于 {CATALOG_LAST_SYNCED_AT}
            </span>
          </div>
          <p className="leading-relaxed">
            所有电影海报、影人肖像、选片片单与发行元数据均源自{' '}
            <a
              href="https://www.criterion.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-primary)]"
            >
              The Criterion Collection (criterion.com)
            </a>
            。
          </p>
        </div>
      </footer>

      {openModalContext ? (
        <Suspense
          fallback={
            <div
              data-testid="disc-case-loading"
              role="status"
              aria-live="polite"
              className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-black/75 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-xs font-medium text-[var(--text-primary)] shadow-[var(--shadow-modal)]">
                <Loader2
                  size={16}
                  className="animate-spin text-[var(--accent-criterion)]"
                  aria-hidden="true"
                />
                <span>正在打开 3D 典藏碟盒…</span>
              </div>
            </div>
          }
        >
          <LazyDiscCaseModal
            list={activeList}
            film={openModalContext.film}
            pickEntry={openModalContext.entry}
            pickIndex={openModalContext.pickIndex}
            totalPicks={openModalContext.totalPicks}
            otherListsForFilm={openModalContext.otherListsForFilm}
            onClose={handleCloseModal}
            onPrevDisc={handlePrevDisc}
            onNextDisc={handleNextDisc}
            onJumpToList={handleJumpToList}
            returnFocusEl={returnFocusEl}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
