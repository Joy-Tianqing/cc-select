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
      className="space-y-4"
    >
      {/* Active Celebrity Editorial Banner & Controls */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          {/* Left: Portrait + Editorial Info */}
          <div className="flex min-w-0 items-start gap-4">
            <CelebrityPortrait list={list} size="lg" />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase ${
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

                <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                  {list.roleZh} · {list.role}
                </span>

                <span className="cc-tabular text-xs text-[var(--text-muted)]">
                  {list.dateLabel}
                </span>

                <span className="cc-tabular rounded bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-xs font-medium text-[var(--text-primary)]">
                  {resolvedPicks.length} 张碟片
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h2
                  id="active-list-heading"
                  data-testid="active-list-title"
                  className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                >
                  {list.listTitle}
                </h2>
                {list.celebrityNameZh ? (
                  <span className="text-sm text-[var(--text-secondary)]">
                    {list.celebrityNameZh}
                  </span>
                ) : null}
              </div>

              <p className="mt-2 max-w-3xl font-serif text-sm leading-relaxed text-[var(--text-secondary)]">
                {list.introNote}
              </p>

              {/* Official External Links */}
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <a
                  data-testid="active-list-official-link"
                  href={list.officialListUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)]"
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-criterion)]/45 bg-[var(--accent-criterion)]/12 px-3 py-1.5 text-xs font-medium text-[#ff9b94] transition-colors hover:border-[var(--accent-criterion)] hover:bg-[var(--accent-criterion)]/22 hover:text-white"
                  >
                    <PlayCircle size={14} aria-hidden="true" />
                    <span>观看 Closet 视频</span>
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          {/* Right: List Stepping & Shelf Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 lg:flex-col lg:items-end lg:justify-start">
            {/* Prev / Next List Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-testid="prev-list-btn"
                disabled={!hasPrevList}
                onClick={onPrevList}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  hasPrevList
                    ? 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)]'
                    : 'cursor-not-allowed border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)] opacity-45'
                }`}
              >
                <ChevronLeft size={14} aria-hidden="true" />
                <span>上一位</span>
              </button>

              <button
                type="button"
                data-testid="next-list-btn"
                disabled={!hasNextList}
                onClick={onNextList}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  hasNextList
                    ? 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)]'
                    : 'cursor-not-allowed border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)] opacity-45'
                }`}
              >
                <span>下一位</span>
                <ChevronRight size={14} aria-hidden="true" />
              </button>
            </div>

            {/* Shelf Display Mode Segmented Control */}
            <div
              role="group"
              aria-label="书架展示模式"
              className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1"
            >
              <button
                type="button"
                data-testid="shelf-mode-spines-btn"
                aria-pressed={shelfMode === 'spines'}
                onClick={() => onChangeShelfMode('spines')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  shelfMode === 'spines'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Library size={13} aria-hidden="true" />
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
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  shelfMode === 'covers'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <LayoutGrid size={13} aria-hidden="true" />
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
