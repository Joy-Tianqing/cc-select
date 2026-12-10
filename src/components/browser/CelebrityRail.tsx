import { useEffect, useRef } from 'react';
import type { CelebrityPickList } from '../../types/criterion';
import { CelebrityPortrait } from './CelebrityCard';

export interface CelebrityRailProps {
  lists: CelebrityPickList[];
  activeListId: string;
  onSelectList: (listId: string) => void;
}

export function CelebrityRail({
  lists,
  activeListId,
  onSelectList,
}: CelebrityRailProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  useEffect(() => {
    const container = scrollContainerRef.current;
    const activeEl = itemRefs.current.get(activeListId);
    if (!container || !activeEl || typeof container.scrollTo !== 'function') {
      return;
    }

    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const containerRect = container.getBoundingClientRect();
    const itemRect = activeEl.getBoundingClientRect();
    const targetLeft =
      container.scrollLeft +
      (itemRect.left - containerRect.left) -
      (container.clientWidth - itemRect.width) / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [activeListId]);

  if (lists.length === 0) {
    return null;
  }

  return (
    <nav
      data-testid="celebrity-rail"
      aria-label="影人片单快速切换"
      className="relative"
    >
      <div
        ref={scrollContainerRef}
        className="cc-no-scrollbar flex snap-x snap-proximity items-center gap-1.5 overflow-x-auto overscroll-x-contain pb-1 pr-6 sm:gap-2 sm:pb-1.5 sm:pr-0"
      >
        {lists.map((list) => {
          const isActive = list.id === activeListId;
          const isTop10 = list.listType === 'top-10';

          return (
            <button
              key={list.id}
              ref={(node) => {
                if (node) {
                  itemRefs.current.set(list.id, node);
                } else {
                  itemRefs.current.delete(list.id);
                }
              }}
              type="button"
              data-testid={`celebrity-rail-item-${list.id}`}
              data-active={isActive ? 'true' : 'false'}
              aria-current={isActive ? 'true' : undefined}
              aria-pressed={isActive}
              aria-label={`${list.celebrityName} — ${list.listTitle} (${list.picks.length} picks)`}
              onClick={() => onSelectList(list.id)}
              className={`group inline-flex min-h-[38px] shrink-0 snap-center items-center gap-1.5 rounded-full border py-1 pr-2.5 pl-1 text-left transition-all duration-[var(--duration-fast)] active:scale-[0.98] sm:min-h-0 sm:gap-2 sm:py-1.5 sm:pr-3 sm:pl-1.5 ${
                isActive
                  ? 'border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] shadow-[var(--shadow-card)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface-elevated)]/70 hover:text-[var(--text-primary)]'
              }`}
            >
              <CelebrityPortrait list={list} size="sm" />

              <span className="whitespace-nowrap text-xs font-semibold">
                {list.celebrityName}
              </span>

              <span
                className={`rounded px-1.5 py-0.5 text-[9.5px] font-semibold tracking-wider uppercase ${
                  isTop10
                    ? 'bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]'
                    : isActive
                      ? 'bg-[var(--bg-canvas)]/70 text-[var(--text-secondary)]'
                      : 'bg-white/8 text-[var(--text-secondary)]'
                }`}
              >
                {isTop10 ? 'Top 10' : 'Closet'}
              </span>

              <span className="cc-tabular text-[10px] text-[var(--text-muted)]">
                {list.picks.length}
              </span>

              {isActive ? (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-criterion)]"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Subtle right-edge scroll affordance fade on mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 bottom-1 w-8 bg-gradient-to-l from-[var(--bg-canvas)] to-transparent sm:hidden"
      />
    </nav>
  );
}
