import type {
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionCatalog,
  CriterionFilm,
} from '../types/criterion';

export interface RoleFacetCount {
  role: string;
  roleZh: string;
  count: number;
}

export interface CatalogLookup {
  getFilmById: (filmId: string) => CriterionFilm | undefined;
  getListById: (listId: string) => CelebrityPickList | undefined;
  getResolvedPicks: (
    list: CelebrityPickList,
  ) => Array<{ entry: CelebrityPickEntry; film: CriterionFilm }>;
  getOtherListsForFilm: (
    filmId: string,
    excludeListId?: string,
  ) => CelebrityPickList[];
  getAvailableRoles: () => RoleFacetCount[];
}

/**
 * Builds O(1) lookup tables (listById Map + film->lists inverted index)
 * so hover peeks, cover grids, and modal cross-references never scan all 713 lists.
 */
export function createCatalogLookup(catalog: CriterionCatalog): CatalogLookup {
  const listById = new Map<string, CelebrityPickList>();
  const filmToLists = new Map<string, CelebrityPickList[]>();
  const roleMap = new Map<string, RoleFacetCount>();

  for (const list of catalog.lists) {
    listById.set(list.id, list);

    const existingRole = roleMap.get(list.role);
    if (existingRole) {
      existingRole.count += 1;
    } else {
      roleMap.set(list.role, {
        role: list.role,
        roleZh: list.roleZh,
        count: 1,
      });
    }

    const seenInList = new Set<string>();
    for (const pick of list.picks) {
      if (seenInList.has(pick.filmId)) continue;
      seenInList.add(pick.filmId);
      let bucket = filmToLists.get(pick.filmId);
      if (!bucket) {
        bucket = [];
        filmToLists.set(pick.filmId, bucket);
      }
      bucket.push(list);
    }
  }

  const availableRoles = Array.from(roleMap.values()).sort(
    (a, b) => b.count - a.count || a.role.localeCompare(b.role),
  );

  const resolvedPicksCache = new WeakMap<
    CelebrityPickList,
    Array<{ entry: CelebrityPickEntry; film: CriterionFilm }>
  >();

  const getFilmById = (filmId: string): CriterionFilm | undefined =>
    Object.prototype.hasOwnProperty.call(catalog.filmsById, filmId)
      ? catalog.filmsById[filmId]
      : undefined;

  const getListById = (listId: string): CelebrityPickList | undefined =>
    listById.get(listId);

  const getResolvedPicks = (
    list: CelebrityPickList,
  ): Array<{ entry: CelebrityPickEntry; film: CriterionFilm }> => {
    const cached = resolvedPicksCache.get(list);
    if (cached) return cached;

    const resolved: Array<{ entry: CelebrityPickEntry; film: CriterionFilm }> = [];
    const sortedEntries = [...list.picks].sort((a, b) => a.order - b.order);

    for (const entry of sortedEntries) {
      const film = getFilmById(entry.filmId);
      if (film) {
        resolved.push({ entry, film });
      }
    }

    resolvedPicksCache.set(list, resolved);
    return resolved;
  };

  const getOtherListsForFilm = (
    filmId: string,
    excludeListId?: string,
  ): CelebrityPickList[] => {
    const bucket = filmToLists.get(filmId);
    if (!bucket || bucket.length === 0) return [];
    if (!excludeListId) return bucket;
    return bucket.filter((list) => list.id !== excludeListId);
  };

  const getAvailableRoles = (): RoleFacetCount[] => availableRoles;

  return {
    getFilmById,
    getListById,
    getResolvedPicks,
    getOtherListsForFilm,
    getAvailableRoles,
  };
}

let fullCatalogPromise: Promise<CriterionCatalog> | null = null;
let cachedFullCatalog: CriterionCatalog | null = null;

/**
 * Lazily loads the complete 713-list / 1,207-edition Criterion catalog chunk on demand.
 * Cached as a singleton so repeated triggers resolve instantaneously without duplicate fetches.
 */
export function loadFullCatalog(): Promise<CriterionCatalog> {
  if (cachedFullCatalog) {
    return Promise.resolve(cachedFullCatalog);
  }
  if (!fullCatalogPromise) {
    fullCatalogPromise = import('./fullCatalog')
      .then((mod) => {
        cachedFullCatalog = mod.FULL_CATALOG;
        return mod.FULL_CATALOG;
      })
      .catch((error) => {
        fullCatalogPromise = null;
        throw error;
      });
  }
  return fullCatalogPromise;
}

export function getCachedFullCatalog(): CriterionCatalog | null {
  return cachedFullCatalog;
}

/** Test-only helper to reset cached async catalog state between isolated test runs. */
export function __resetCatalogLoaderForTests(): void {
  fullCatalogPromise = null;
  cachedFullCatalog = null;
}
