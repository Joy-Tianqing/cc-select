import { memo, useRef } from 'react';
import { ArrowUpDown, Loader2, RotateCcw, Search, X } from 'lucide-react';
import type {
  FilterState,
  PickListType,
  SortOption,
} from '../../types/criterion';
import { DEFAULT_FILTER_STATE, toRoleSlug } from '../../utils/searchFilter';

export interface RoleOption {
  role: string;
  roleZh: string;
  count: number;
}

export interface FilterToolbarProps {
  filter: FilterState;
  roles: RoleOption[];
  matchCount: number;
  totalCount: number;
  isLoadingArchive?: boolean;
  onChange: (nextFilter: FilterState) => void;
  onReset: () => void;
}

const LIST_TYPE_OPTIONS: Array<{
  value: 'all' | PickListType;
  label: string;
  testId: string;
}> = [
  { value: 'all', label: '全部片单', testId: 'filter-type-all' },
  {
    value: 'closet-picks',
    label: 'Closet Picks',
    testId: 'filter-type-closet-picks',
  },
  { value: 'top-10', label: 'Top 10', testId: 'filter-type-top-10' },
];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: '精选排序' },
  { value: 'newest', label: '最新发布' },
  { value: 'picks-desc', label: '选片最多' },
  { value: 'name-asc', label: '姓名 A–Z' },
];

export const FilterToolbar = memo(function FilterToolbar({
  filter,
  roles,
  matchCount,
  totalCount,
  isLoadingArchive = false,
  onChange,
  onReset,
}: FilterToolbarProps) {
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const hasResettableChange =
    filter.query.length > 0 ||
    filter.listType !== DEFAULT_FILTER_STATE.listType ||
    filter.role !== DEFAULT_FILTER_STATE.role ||
    filter.sortBy !== DEFAULT_FILTER_STATE.sortBy;

  const pillClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-[var(--duration-fast)] ${
      active
        ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-canvas)] shadow-sm'
        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
    }`;

  return (
    <section
      aria-label="搜索与筛选影人片单"
      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 shadow-[var(--shadow-card)] sm:p-4"
    >
      {/* Row 1: Search Input + Sort + Match Count + Reset */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 lg:max-w-xl">
          <Search
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            ref={searchInputRef}
            type="text"
            role="searchbox"
            data-testid="search-input"
            value={filter.query}
            onChange={(e) => onChange({ ...filter, query: e.target.value })}
            placeholder="搜索影人、片名、导演或 Spine #"
            aria-label="搜索影人、电影、导演或 Spine 编号"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--border-strong)]"
          />
          {filter.query.length > 0 ? (
            <button
              type="button"
              data-testid="search-clear-btn"
              aria-label="清除搜索关键词"
              onClick={() => {
                onChange({ ...filter, query: '' });
                searchInputRef.current?.focus();
              }}
              className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)]"
            >
              <X size={14} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Right Controls: Sort + Match Count + Reset */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
          <div className="flex items-center gap-2">
            <label
              htmlFor="cc-sort-select"
              className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]"
            >
              <ArrowUpDown size={13} aria-hidden="true" />
              <span className="hidden sm:inline">排序</span>
            </label>
            <select
              id="cc-sort-select"
              data-testid="sort-select"
              value={filter.sortBy}
              onChange={(e) =>
                onChange({ ...filter, sortBy: e.target.value as SortOption })
              }
              aria-label="片单排序方式"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              data-testid="match-count"
              aria-live="polite"
              className="cc-tabular inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-2.5 py-1.5 text-xs text-[var(--text-secondary)]"
            >
              {isLoadingArchive ? (
                <>
                  <Loader2 size={12} className="animate-spin text-[var(--accent-criterion)]" aria-hidden="true" />
                  <span>正在加载完整片库…</span>
                </>
              ) : (
                <>
                  显示 <strong className="text-[var(--text-primary)]">{matchCount}</strong> /{' '}
                  {totalCount} 份
                </>
              )}
            </span>

            <button
              type="button"
              data-testid="reset-filters-btn"
              onClick={onReset}
              disabled={!hasResettableChange}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-[var(--duration-fast)] ${
                hasResettableChange
                  ? 'border-[var(--accent-criterion)]/60 bg-[var(--accent-criterion)]/15 text-[var(--text-primary)] hover:border-[var(--accent-criterion)] hover:bg-[var(--accent-criterion)]/25'
                  : 'cursor-not-allowed border-[var(--border-hairline)] bg-transparent text-[var(--text-muted)] opacity-55'
              }`}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>重置筛选</span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: List Type Pills + Role Pills */}
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
        <div
          role="group"
          aria-label="按片单类型筛选"
          className="flex flex-wrap items-center gap-1.5"
        >
          {LIST_TYPE_OPTIONS.map((opt) => {
            const active = filter.listType === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                data-testid={opt.testId}
                aria-pressed={active}
                onClick={() => onChange({ ...filter, listType: opt.value })}
                className={pillClass(active)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="mx-1 hidden h-5 w-px bg-[var(--border-hairline)] sm:block"
        />

        <div
          role="group"
          aria-label="按影人身份筛选"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            data-testid="filter-role-all"
            aria-pressed={filter.role === 'all'}
            onClick={() => onChange({ ...filter, role: 'all' })}
            className={pillClass(filter.role === 'all')}
          >
            全部身份
          </button>

          {roles.map((item) => {
            const active = filter.role === item.role;
            return (
              <button
                key={item.role}
                type="button"
                data-testid={`filter-role-${toRoleSlug(item.role)}`}
                aria-pressed={active}
                onClick={() => onChange({ ...filter, role: item.role })}
                className={pillClass(active)}
              >
                <span>{item.roleZh}</span>
                <span
                  className={`cc-tabular text-[10px] ${
                    active ? 'opacity-80' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
});
