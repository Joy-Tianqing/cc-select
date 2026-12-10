import '../../styles/shelf-3d.css';
import { memo, useCallback, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  Library,
  PlayCircle,
} from 'lucide-react';
import type {
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionFilm,
  ShelfViewMode,
} from '../../types/criterion';
import { CATALOG_LAST_SYNCED_AT } from '../../data/meta';
import { isRecentList } from '../../utils/searchFilter';
import { CelebrityPortrait } from '../browser/CelebrityCard';
import { CoverRackGrid } from './CoverRackGrid';
import { PhysicalDiscShelf } from './PhysicalDiscShelf';
import { ShelfPeekBar } from './ShelfPeekBar';

const EMPTY_LISTS: CelebrityPickList[] = [];
const DEFAULT_GET_OTHER_LISTS = () => EMPTY_LISTS;

export interface ActiveListStageProps {
  list: CelebrityPickList;
  filmsById: Record<string, CriterionFilm>;
  shelfMode: ShelfViewMode;
  selectedFilmId?: string | null;
  hasPrevList: boolean;
  hasNextList: boolean;
  onPrevList: () => void;
  onNextList: () => void;
  onChangeShelfMode: (mode: ShelfViewMode) => void;
  onOpenFilm: (filmId: string, triggerEl?: HTMLElement | null) => void;
  onSelectList?: (listId: string) => void;
  getOtherListsForFilm?: (
    filmId: string,
    excludeListId?: string,
  ) => CelebrityPickList[];
  onPrefetchModal?: () => void;
}

export const ActiveListStage = memo(function ActiveListStage({
  list,
  filmsById,
  shelfMode,
  selectedFilmId = null,
  hasPrevList,
  hasNextList,
  onPrevList,
  onNextList,
  onChangeShelfMode,
  onOpenFilm,
  onSelectList,
  getOtherListsForFilm = DEFAULT_GET_OTHER_LISTS,
  onPrefetchModal,
}: ActiveListStageProps) {
  const resolvedPicks = useMemo(() => {
    const sorted = [...list.picks].sort((a, b) => a.order - b.order);
    const items: Array<{ entry: CelebrityPickEntry; film: CriterionFilm }> = [];
    for (const entry of sorted) {
      if (Object.prototype.hasOwnProperty.call(filmsById, entry.filmId)) {
        const film = filmsById[entry.filmId];
        if (film) items.push({ entry, film });
      }
    }
    return items;
  }, [list.picks, filmsById]);

  // Scope pulled & peeked disc IDs to list.id, resetting shelfState whenever
  // list.id changes (e.g. List A -> List B -> List A) and clearing pulledFilmId
  // whenever shelfMode changes (e.g. spines -> covers -> spines) so
  // PhysicalDiscShelf never remounts with a stale pulled spine while preserving
  // peekFilmId on same-list mode switches.
  const [shelfState, setShelfState] = useState<{
    listId: string;
    pulledFilmId: string | null;
    peekFilmId: string | null;
  }>({
    listId: list.id,
    pulledFilmId: null,
    peekFilmId: null,
  });

  const [prevShelfMode, setPrevShelfMode] = useState<ShelfViewMode>(shelfMode);
  const listChanged = shelfState.listId !== list.id;
  const shelfModeChanged = prevShelfMode !== shelfMode;

  if (shelfModeChanged) {
    setPrevShelfMode(shelfMode);
  }

  if (listChanged) {
    setShelfState({
      listId: list.id,
      pulledFilmId: null,
      peekFilmId: null,
    });
  } else if (shelfModeChanged && shelfState.pulledFilmId !== null) {
    setShelfState((prev) =>
      prev.pulledFilmId === null ? prev : { ...prev, pulledFilmId: null },
    );
  }

  const pulledFilmId =
    shelfMode === 'spines' && !shelfModeChanged && !listChanged
      ? shelfState.pulledFilmId
      : null;
  const activePeekFilmId = !listChanged ? shelfState.peekFilmId : null;

  const handlePullFilm = useCallback(
    (filmId: string) => {
      onPrefetchModal?.();
      setShelfState({
        listId: list.id,
        pulledFilmId: filmId,
        peekFilmId: filmId,
      });
    },
    [list.id, onPrefetchModal],
  );

  const handleReleaseFilm = useCallback(
    (filmId: string) => {
      setShelfState((prev) => {
        if (prev.listId !== list.id || prev.pulledFilmId !== filmId) {
          return prev;
        }
        // Release physical pull while keeping peekFilmId intact so shelf-peek-open-btn stays clickable.
        return {
          ...prev,
          pulledFilmId: null,
        };
      });
    },
    [list.id],
  );

  const handlePeekFilm = useCallback(
    (filmId: string) => {
      onPrefetchModal?.();
      setShelfState((prev) => ({
        listId: list.id,
        pulledFilmId: prev.listId === list.id ? prev.pulledFilmId : null,
        peekFilmId: filmId,
      }));
    },
    [list.id, onPrefetchModal],
  );

  const getOtherListsForCurrent = useCallback(
    (filmId: string) => getOtherListsForFilm(filmId, list.id),
    [getOtherListsForFilm, list.id],
  );

  const peekedPick = useMemo(() => {
    if (resolvedPicks.length === 0) return null;
    if (activePeekFilmId) {
      const match = resolvedPicks.find((p) => p.film.id === activePeekFilmId);
      if (match) return match;
    }
    if (selectedFilmId) {
      const selectedMatch = resolvedPicks.find(
        (p) => p.film.id === selectedFilmId,
      );
      if (selectedMatch) return selectedMatch;
    }
    return resolvedPicks[0];
  }, [resolvedPicks, activePeekFilmId, selectedFilmId]);

  const isTop10 = list.listType === 'top-10';
  const isNew = isRecentList(list, CATALOG_LAST_SYNCED_AT);

  return (
    <section
      data-testid="active-list-stage"
      data-list-id={list.id}
      data-shelf-mode={shelfMode}
      aria-labelledby="active-list-heading"
      className="space-y-3 sm:space-y-4"
    >
      {/* Active Celebrity Editorial Banner & Controls */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)] sm:p-5">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2.5 sm:gap-x-4 sm:gap-y-3 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
          {/* Portrait */}
          <div className="col-start-1 row-start-1 lg:row-span-2">
            <CelebrityPortrait list={list} size="lg" />
          </div>

          {/* Badges + Title Block */}
          <div className="col-start-2 row-start-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span
                className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase sm:px-2 sm:tracking-[0.14em] ${
                  isTop10
                    ? 'border border-[var(--accent-gold)]/45 bg-[var(--accent-gold)]/12 text-[var(--accent-gold)]'
                    : 'border border-[var(--accent-criterion)]/45 bg-[var(--accent-criterion)]/14 text-[#ff8e86]'
                }`}
              >
                {isTop10
                  ? 'TOP 10 LIST'
                  : list.isMobileCloset
                    ? 'MOBILE CLOSET'
                    : 'CLOSET PICKS'}
              </span>

              {isNew ? (
                <span
                  data-testid="active-list-new-badge"
                  className="inline-flex items-center rounded border border-emerald-400/45 bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-emerald-300"
                >
                  NEW
                </span>
              ) : null}

              <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-1.5 py-0.5 text-[10.5px] text-[var(--text-secondary)] sm:px-2 sm:text-[11px]">
                {list.roleZh}
                <span className="hidden sm:inline"> · {list.role}</span>
              </span>

              <span className="cc-tabular text-[11px] text-[var(--text-muted)] sm:text-xs">
                {list.dateLabel}
              </span>

              <span className="cc-tabular rounded bg-[var(--bg-surface-elevated)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)] sm:px-2 sm:text-xs">
                {resolvedPicks.length} 张碟片
              </span>
            </div>

            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:mt-2 sm:gap-x-2.5">
              <h2
                id="active-list-heading"
                data-testid="active-list-title"
                className="text-[17px] font-bold leading-snug tracking-tight text-[var(--text-primary)] sm:text-2xl"
              >
                {list.listTitle}
              </h2>
              {list.celebrityNameZh ? (
                <span className="text-xs text-[var(--text-secondary)] sm:text-sm">
                  {list.celebrityNameZh}
                </span>
              ) : null}
            </div>
          </div>

          {/* Full-width Intro & Official External Links on Mobile, Col 2 on Desktop */}
          <div className="col-span-2 min-w-0 lg:col-span-1 lg:col-start-2">
            <p className="max-w-3xl font-serif text-[13px] leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {list.introNote}
            </p>

            {/* Official External Links */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2 sm:mt-3 sm:gap-2.5">
              <a
                data-testid="active-list-official-link"
                href={list.officialListUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)] sm:min-h-0 sm:px-3"
              >
                <ExternalLink size={13} aria-hidden="true" />
                <span>Criterion 官方原页</span>
              </a>

              {list.vimeoUrl || list.youtubeUrl ? (
                <a
                  data-testid="active-list-vimeo-link"
                  href={list.vimeoUrl || list.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--accent-criterion)]/45 bg-[var(--accent-criterion)]/12 px-2.5 py-1.5 text-xs font-medium text-[#ff9b94] transition-colors hover:border-[var(--accent-criterion)] hover:bg-[var(--accent-criterion)]/22 hover:text-white sm:min-h-0 sm:px-3"
                >
                  <PlayCircle size={14} aria-hidden="true" />
                  <span>观看 Closet 视频</span>
                </a>
              ) : null}
            </div>
          </div>

          {/* List Stepping & Shelf Mode Toggle: Single compact row on mobile, right stack on desktop */}
          <div className="col-span-2 flex flex-wrap items-center justify-between gap-1.5 border-t border-[var(--border-hairline)] pt-2.5 sm:gap-2 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:flex-col lg:items-end lg:justify-start lg:gap-2.5 lg:border-t-0 lg:pt-0">
            {/* Prev / Next List Controls */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                data-testid="prev-list-btn"
                disabled={!hasPrevList}
                onClick={onPrevList}
                className={`inline-flex min-h-[34px] items-center gap-0.5 whitespace-nowrap rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors sm:min-h-0 sm:gap-1 sm:px-2.5 sm:py-1.5 sm:text-xs ${
                  hasPrevList
                    ? 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)] active:scale-[0.98]'
                    : 'cursor-not-allowed border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)] opacity-45'
                }`}
              >
                <ChevronLeft size={13} aria-hidden="true" />
                <span>上一位</span>
              </button>

              <button
                type="button"
                data-testid="next-list-btn"
                disabled={!hasNextList}
                onClick={onNextList}
                className={`inline-flex min-h-[34px] items-center gap-0.5 whitespace-nowrap rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors sm:min-h-0 sm:gap-1 sm:px-2.5 sm:py-1.5 sm:text-xs ${
                  hasNextList
                    ? 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)] active:scale-[0.98]'
                    : 'cursor-not-allowed border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)] opacity-45'
                }`}
              >
                <span>下一位</span>
                <ChevronRight size={13} aria-hidden="true" />
              </button>
            </div>

            {/* Shelf Display Mode Segmented Control */}
            <div
              role="group"
              aria-label="书架展示模式"
              className="inline-flex shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 sm:p-1"
            >
              <button
                type="button"
                data-testid="shelf-mode-spines-btn"
                aria-pressed={shelfMode === 'spines'}
                onClick={() => onChangeShelfMode('spines')}
                className={`inline-flex min-h-[30px] items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:min-h-0 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs ${
                  shelfMode === 'spines'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Library size={12} aria-hidden="true" />
                <span>书脊架</span>
              </button>

              <button
                type="button"
                data-testid="shelf-mode-covers-btn"
                aria-pressed={shelfMode === 'covers'}
                onClick={() => {
                  setShelfState((prev) =>
                    prev.pulledFilmId === null
                      ? prev
                      : { ...prev, pulledFilmId: null },
                  );
                  onChangeShelfMode('covers');
                }}
                className={`inline-flex min-h-[30px] items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:min-h-0 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs ${
                  shelfMode === 'covers'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <LayoutGrid size={12} aria-hidden="true" />
                <span>封面陈列</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Physical Shelf or Cover Rack + Docked Shelf Peek Bar */}
      {resolvedPicks.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-closet-bay)] px-6 py-12 text-center text-sm text-[var(--text-secondary)]">
          该片单暂无可展示的 Criterion 碟片。
        </div>
      ) : (
        <>
          {shelfMode === 'spines' ? (
            <PhysicalDiscShelf
              listId={list.id}
              listTitle={list.listTitle}
              picks={resolvedPicks}
              pulledFilmId={pulledFilmId}
              selectedFilmId={selectedFilmId}
              onPullFilm={handlePullFilm}
              onReleaseFilm={handleReleaseFilm}
              onOpenFilm={onOpenFilm}
            />
          ) : (
            <CoverRackGrid
              picks={resolvedPicks}
              selectedFilmId={selectedFilmId}
              getOtherLists={getOtherListsForCurrent}
              onOpenFilm={onOpenFilm}
              onPeekFilm={handlePeekFilm}
              onSelectList={onSelectList}
            />
          )}

          {peekedPick ? (
            <ShelfPeekBar
              film={peekedPick.film}
              entry={peekedPick.entry}
              listType={list.listType}
              celebrityName={list.celebrityName}
              otherListsForFilm={getOtherListsForCurrent(peekedPick.film.id)}
              onOpenFilm={onOpenFilm}
              onSelectList={onSelectList}
            />
          ) : null}
        </>
      )}
    </section>
  );
});
