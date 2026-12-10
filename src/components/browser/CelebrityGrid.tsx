import { RotateCcw } from 'lucide-react';
import type { CelebrityPickList, CriterionFilm } from '../../types/criterion';
import { CriterionLogoC } from '../common/CriterionLogoC';
import { CelebrityCard } from './CelebrityCard';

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
}

export function CelebrityGrid({
  lists,
  filmsById,
  activeListId,
  onSelectList,
  onSelectMiniSpine,
  onResetFilters,
}: CelebrityGridProps) {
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
        <p className="text-xs text-[var(--text-muted)]">
          点击卡片切换上方实体书架 · 点击底部迷你书脊直达实体碟盒
        </p>
      </div>

      {lists.length === 0 ? (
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
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
            请尝试更换关键词（支持中英文影人、片名、导演或 Spine #），或一键重置全部筛选条件。
          </p>
          <button
            type="button"
            data-testid="empty-filter-reset-btn"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-criterion)] hover:bg-[var(--accent-criterion)]/20"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>重置筛选条件</span>
          </button>
        </div>
      ) : (
        <div
          data-testid="celebrity-grid"
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {lists.map((list) => (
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
      )}
    </section>
  );
}
