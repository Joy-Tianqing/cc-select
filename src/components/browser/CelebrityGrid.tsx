import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Loader2, RotateCcw } from 'lucide-react';
import type { CelebrityPickList, CriterionFilm } from '../../types/criterion';
import { CriterionLogoC } from '../common/CriterionLogoC';
import { CelebrityCard } from './CelebrityCard';

export const INITIAL_PAGE_SIZE = 18;
export const LOAD_MORE_STEP = 24;

export interface CelebrityGridProps {
  lists: CelebrityPickList[];
  filmsById: Record<string, CriterionFilm>;
  activeListId: string;
  onSelectList: (listId: string) => void;
  onSelectMiniSpine: (
    listId: string,
    filmId: string,
    triggerEl?: HTMLElement | null,
  ) => void;
  onResetFilters: () => void;
  totalArchiveCount?: number;
  isFullArchiveLoaded?: boolean;
  isLoadingArchive?: boolean;
  isFiltered?: boolean;
  onRequestFullCatalog?: () => void;
}

export const CelebrityGrid = memo(function CelebrityGrid({
  lists,
  filmsById,
  activeListId,
  onSelectList,
  onSelectMiniSpine,
  onResetFilters,
  totalArchiveCount,
  isFullArchiveLoaded = true,
  isLoadingArchive = false,
  isFiltered = false,
  onRequestFullCatalog,
}: CelebrityGridProps) {
  // Stable key across featured -> full archive upgrade (same first list & filter state),
  // while resetting pagination cleanly whenever filter results change.
  const filterSignature = useMemo(
    () =>
      isFiltered
        ? `filtered:${lists.length}:${lists[0]?.id ?? ''}`
        : `all:${lists[0]?.id ?? ''}`,
    [isFiltered, lists],
  );

  const [pagination, setPagination] = useState<{
    key: string;
    count: number;
  }>({
    key: filterSignature,
    count: INITIAL_PAGE_SIZE,
  });

  const targetCount =
    pagination.key === filterSignature ? pagination.count : INITIAL_PAGE_SIZE;

  const visibleLists = useMemo(
    () => (lists.length > targetCount ? lists.slice(0, targetCount) : lists),
    [lists, targetCount],
  );

  const effectiveTotalCount =
    !isFullArchiveLoaded && !isFiltered && totalArchiveCount
      ? Math.max(lists.length, totalArchiveCount)
      : lists.length;

  const remainingCount = Math.max(0, effectiveTotalCount - visibleLists.length);
  const needsFullArchive = !isFullArchiveLoaded && Boolean(onRequestFullCatalog);
  const hasMore = remainingCount > 0 || (needsFullArchive && !isFiltered);

  const handleLoadMore = useCallback(() => {
    const nextCount = Math.min(
      effectiveTotalCount,
      Math.max(visibleLists.length, targetCount) + LOAD_MORE_STEP,
    );
    setPagination({
      key: filterSignature,
      count: nextCount,
    });
    if (needsFullArchive) {
      onRequestFullCatalog?.();
    }
  }, [
    effectiveTotalCount,
    visibleLists.length,
    targetCount,
    filterSignature,
    needsFullArchive,
    onRequestFullCatalog,
  ]);

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const loadMoreRef = useRef(handleLoadMore);
  loadMoreRef.current = handleLoadMore;

  useEffect(() => {
    const node = sentinelRef.current;
    if (
      !node ||
      !hasMore ||
      isLoadingArchive ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadMoreRef.current();
        }
      },
      { rootMargin: '320px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, isLoadingArchive, visibleLists.length]);

  return (
    <section aria-labelledby="celebrity-directory-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[var(--text-muted)]">
            ALL CELEBRITY PICK LISTS
          </p>
          <h2
            id="celebrity-directory-heading"
            className="mt-0.5 text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl"
          >
            全部影人选片目录
          </h2>
        </div>

        {effectiveTotalCount > visibleLists.length || effectiveTotalCount > INITIAL_PAGE_SIZE ? (
          <p className="cc-tabular text-xs text-[var(--text-muted)]">
            已显示 <strong className="text-[var(--text-primary)]">{visibleLists.length}</strong> /{' '}
            {effectiveTotalCount} 份片单
            {!isFullArchiveLoaded && !isFiltered ? ' · 向下滚动自动懒加载' : ''}
          </p>
        ) : null}
      </div>

      {lists.length === 0 ? (
        isLoadingArchive ? (
          <div
            data-testid="archive-loading-state"
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-14 text-center shadow-[var(--shadow-card)]"
          >
            <Loader2
              size={28}
              className="animate-spin text-[var(--accent-criterion)]"
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-medium text-[var(--text-secondary)]">
              正在按需加载完整 Criterion 片库…
            </p>
          </div>
        ) : (
          <div
            data-testid="empty-filter-state"
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-14 text-center shadow-[var(--shadow-card)]"
          >
            <CriterionLogoC
              size={38}
              className="text-[var(--text-muted)] opacity-60"
            />
            <h3 className="mt-4 text-base font-semibold text-[var(--text-primary)]">
              未找到匹配的影人选片清单
            </h3>
            <button
              type="button"
              data-testid="empty-filter-reset-btn"
              onClick={onResetFilters}
              className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-criterion)] hover:bg-[var(--accent-criterion)]/20 sm:min-h-0"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>重置筛选条件</span>
            </button>
          </div>
        )
      ) : (
        <>
          <div
            data-testid="celebrity-grid"
            className="grid grid-cols-1 gap-3.5 sm:gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {visibleLists.map((list) => (
              <CelebrityCard
                key={list.id}
                list={list}
                filmsById={filmsById}
                isActive={list.id === activeListId}
                onSelectList={onSelectList}
                onSelectMiniSpine={onSelectMiniSpine}
              />
            ))}
          </div>

          {hasMore ? (
            <div className="flex flex-col items-center gap-2 pt-2">
              <div
                ref={sentinelRef}
                data-testid="grid-scroll-sentinel"
                aria-hidden="true"
                className="h-px w-full"
              />
              <button
                type="button"
                data-testid="grid-load-more-btn"
                disabled={isLoadingArchive}
                onClick={handleLoadMore}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-5 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-criterion)] hover:bg-[var(--accent-criterion)]/20 active:scale-[0.99] disabled:opacity-60 sm:min-h-0 sm:w-auto"
              >
                {isLoadingArchive ? (
                  <>
                    <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                    <span>正在加载更多片单…</span>
                  </>
                ) : (
                  <>
                    <ChevronDown size={14} aria-hidden="true" />
                    <span>
                      加载更多（还有 {remainingCount} 份）
                    </span>
                  </>
                )}
              </button>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
});
