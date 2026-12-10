import { useCallback, useMemo, useState } from 'react';
import type {
  CelebrityPickList,
  CriterionFilm,
  FilterState,
  PickListType,
  SortOption,
} from '../types/criterion';
import {
  DEFAULT_FILTER_STATE,
  filterAndSortLists,
} from '../utils/searchFilter';

export interface UseClosetFilterOptions {
  lists: CelebrityPickList[];
  filmsById: Record<string, CriterionFilm>;
  initialFilter?: Partial<FilterState>;
}

export interface UseClosetFilterReturn {
  filter: FilterState;
  filteredLists: CelebrityPickList[];
  matchCount: number;
  totalCount: number;
  /** True when any facet (trimmed query, listType, role, or sortBy) differs from DEFAULT_FILTER_STATE. */
  isFiltered: boolean;
  /** Count of non-default active filter facets (0..4). */
  activeFilterCount: number;
  /** Replace full FilterState (matches FilterToolbar onChange(next) directly). */
  setFilter: (next: FilterState) => void;
  /** Shallow-merge partial updates into FilterState. */
  updateFilter: (patch: Partial<FilterState>) => void;
  setQuery: (query: string) => void;
  setListType: (listType: 'all' | PickListType) => void;
  /** Pass 'all' or the raw list.role string (e.g. 'Actor & Director'), NOT toRoleSlug(role). */
  setRole: (role: 'all' | string) => void;
  setSortBy: (sortBy: SortOption) => void;
  resetFilters: () => void;
}

export function useClosetFilter({
  lists,
  filmsById,
  initialFilter,
}: UseClosetFilterOptions): UseClosetFilterReturn {
  const [filter, setFilterState] = useState<FilterState>(() => ({
    ...DEFAULT_FILTER_STATE,
    ...initialFilter,
  }));

  const filteredLists = useMemo(
    () => filterAndSortLists(lists, filmsById, filter),
    [lists, filmsById, filter],
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filter.query.trim() !== '') count += 1;
    if (filter.listType !== DEFAULT_FILTER_STATE.listType) count += 1;
    if (filter.role !== DEFAULT_FILTER_STATE.role) count += 1;
    if (filter.sortBy !== DEFAULT_FILTER_STATE.sortBy) count += 1;
    return count;
  }, [filter]);

  const isFiltered = activeFilterCount > 0;

  const setFilter = useCallback((next: FilterState) => {
    setFilterState(next);
  }, []);

  const updateFilter = useCallback((patch: Partial<FilterState>) => {
    setFilterState((prev) => ({ ...prev, ...patch }));
  }, []);

  const setQuery = useCallback((query: string) => {
    setFilterState((prev) => (prev.query === query ? prev : { ...prev, query }));
  }, []);

  const setListType = useCallback((listType: 'all' | PickListType) => {
    setFilterState((prev) =>
      prev.listType === listType ? prev : { ...prev, listType },
    );
  }, []);

  const setRole = useCallback((role: 'all' | string) => {
    setFilterState((prev) => (prev.role === role ? prev : { ...prev, role }));
  }, []);

  const setSortBy = useCallback((sortBy: SortOption) => {
    setFilterState((prev) =>
      prev.sortBy === sortBy ? prev : { ...prev, sortBy },
    );
  }, []);

  const resetFilters = useCallback(() => {
    setFilterState({ ...DEFAULT_FILTER_STATE });
  }, []);

  return {
    filter,
    filteredLists,
    matchCount: filteredLists.length,
    totalCount: lists.length,
    isFiltered,
    activeFilterCount,
    setFilter,
    updateFilter,
    setQuery,
    setListType,
    setRole,
    setSortBy,
    resetFilters,
  };
}
