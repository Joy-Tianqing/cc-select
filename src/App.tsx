import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CATALOG,
  getAvailableRoles,
  getFilmById,
  getListById,
  getOtherListsForFilm,
  getResolvedPicks,
} from './data';
import type { ShelfViewMode } from './types/criterion';
import { useClosetFilter } from './hooks/useClosetFilter';
import { readUrlState, writeUrlState } from './utils/urlState';
import type { UrlState } from './utils/urlState';
import { CriterionLogoC } from './components/common/CriterionLogoC';
import { GalleryHeader } from './components/header/GalleryHeader';
import { FilterToolbar } from './components/header/FilterToolbar';
import { CelebrityRail } from './components/browser/CelebrityRail';
import { CelebrityGrid } from './components/browser/CelebrityGrid';
import { ActiveListStage } from './components/shelf/ActiveListStage';
import { DiscCaseModal } from './components/case-viewer/DiscCaseModal';

const AVAILABLE_ROLES = getAvailableRoles();

interface ResolvedUrlSelection {
  listId: string;
  filmId: string | null;
  needsSanitize: boolean;
}

function resolveUrlSelection(urlState: UrlState): ResolvedUrlSelection {
  const defaultList = CATALOG.lists[0];
  const rawListId = urlState.listId;
  const rawFilmId = urlState.filmId;

  const matchedList = rawListId ? getListById(rawListId) : undefined;
  const matchedFilm = rawFilmId ? getFilmById(rawFilmId) : undefined;

  if (matchedList) {
    if (
      matchedFilm &&
      matchedList.picks.some((pick) => pick.filmId === matchedFilm.id)
    ) {
      return {
        listId: matchedList.id,
        filmId: matchedFilm.id,
        needsSanitize: false,
      };
    }

    return {
      listId: matchedList.id,
      filmId: null,
      needsSanitize: Boolean(rawFilmId),
    };
  }

  if (!rawListId && matchedFilm) {
    const ownerList = CATALOG.lists.find((list) =>
      list.picks.some((pick) => pick.filmId === matchedFilm.id),
    );
    if (ownerList) {
      return {
        listId: ownerList.id,
        filmId: matchedFilm.id,
        needsSanitize: true,
      };
    }
  }

  return {
    listId: defaultList.id,
    filmId: null,
    needsSanitize: Boolean(rawListId || rawFilmId),
  };
}

export default function App() {
  const initialSelectionRef = useRef<ResolvedUrlSelection | null>(null);
  if (initialSelectionRef.current === null) {
    initialSelectionRef.current = resolveUrlSelection(readUrlState());
  }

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

  // Active shelf resolves strictly from full CATALOG.lists so filtering never blanks the stage
  const activeList = useMemo(
    () => getListById(activeListId) ?? CATALOG.lists[0],
    [activeListId],
  );

  // Order-normalized resolved picks matching ActiveListStage / PhysicalDiscShelf / CoverRackGrid
  const activeResolvedPicks = useMemo(
    () => getResolvedPicks(activeList),
    [activeList],
  );

  // Step through filteredLists when the active list is part of the filtered view; fallback to full catalog otherwise
  const navLists = useMemo(
    () =>
      filteredLists.some((item) => item.id === activeList.id)
        ? filteredLists
        : CATALOG.lists,
    [filteredLists, activeList.id],
  );

  const activeNavIndex = useMemo(
    () => navLists.findIndex((item) => item.id === activeList.id),
    [navLists, activeList.id],
  );

  const hasPrevList = activeNavIndex > 0;
  const hasNextList =
    activeNavIndex >= 0 && activeNavIndex < navLists.length - 1;

  // Synchronize URL query parameters on sanitization and on every subsequent selection transition
  useEffect(() => {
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
      const resolved = resolveUrlSelection(readUrlState());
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
  }, []);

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
      const targetList = getListById(listId);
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
    [activeList.id, openFilmId],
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
    }
  }, [hasNextList, navLists, activeNavIndex, handleSelectList]);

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
      const targetList = getListById(listId);
      if (
        !targetList ||
        !getFilmById(filmId) ||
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
    [],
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
      otherListsForFilm: getOtherListsForFilm(current.film.id, activeList.id),
    };
  }, [openFilmId, activeResolvedPicks, activeList.id]);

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
    (targetListId: string, targetFilmId: string) => {
      const targetList = getListById(targetListId);
      if (
        !targetList ||
        !getFilmById(targetFilmId) ||
        !targetList.picks.some((pick) => pick.filmId === targetFilmId)
      ) {
        return;
      }

      setActiveListId(targetList.id);
      setOpenFilmId(targetFilmId);
      setReturnFocusEl(null);
    },
    [],
  );

  const { archiveMetadata } = CATALOG;

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <GalleryHeader
        totalLists={archiveMetadata.mvpListsCount}
        totalFilms={archiveMetadata.mvpUniqueFilmsCount}
        totalPicks={archiveMetadata.mvpTotalPicksCount}
        archiveMetadata={archiveMetadata}
      />

      <main className="mx-auto flex w-full min-w-0 max-w-[1400px] flex-col gap-6 px-4 py-6 sm:gap-8 sm:px-6 sm:py-8 lg:px-8">
        <CelebrityRail
          lists={CATALOG.lists}
          activeListId={activeList.id}
          onSelectList={handleSelectList}
        />

        <ActiveListStage
          list={activeList}
          filmsById={CATALOG.filmsById}
          shelfMode={shelfMode}
          selectedFilmId={openFilmId}
          hasPrevList={hasPrevList}
          hasNextList={hasNextList}
          onPrevList={handlePrevList}
          onNextList={handleNextList}
          onChangeShelfMode={setShelfMode}
          onOpenFilm={handleOpenFilm}
        />

        <FilterToolbar
          filter={filter}
          roles={AVAILABLE_ROLES}
          matchCount={matchCount}
          totalCount={totalCount}
          onChange={setFilter}
          onReset={resetFilters}
        />

        <CelebrityGrid
          lists={filteredLists}
          filmsById={CATALOG.filmsById}
          activeListId={activeList.id}
          onSelectList={handleSelectList}
          onSelectMiniSpine={handleSelectMiniSpine}
          onResetFilters={resetFilters}
        />
      </main>

      <footer className="mt-8 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 py-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[var(--text-secondary)]">
            <CriterionLogoC size={16} className="shrink-0 opacity-85" />
            <span>
              CC Select · 非官方 Criterion Collection 影人选片实体书架与 3D 碟盒展示 MVP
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
        <DiscCaseModal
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
      ) : null}
    </div>
  );
}
