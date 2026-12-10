import type {
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionCatalog,
  CriterionFilm,
} from '../types/criterion';
import { toRoleSlug } from '../utils/searchFilter';
import { FILMS_BY_ID } from './films';
import { CELEBRITY_LISTS } from './celebrityLists';

const TOTAL_PICKS = CELEBRITY_LISTS.reduce(
  (sum, list) => sum + list.picks.length,
  0,
);

export const CATALOG: CriterionCatalog = {
  filmsById: FILMS_BY_ID,
  lists: CELEBRITY_LISTS,
  archiveMetadata: {
    totalOfficialClosetPicks: 427,
    totalOfficialTop10Lists: 274,
    mvpListsCount: CELEBRITY_LISTS.length,
    mvpUniqueFilmsCount: Object.keys(FILMS_BY_ID).length,
    mvpTotalPicksCount: TOTAL_PICKS,
  },
};

export function getFilmById(filmId: string): CriterionFilm | undefined {
  return CATALOG.filmsById[filmId];
}

export function getListById(listId: string): CelebrityPickList | undefined {
  return CATALOG.lists.find((list) => list.id === listId);
}

export function getResolvedPicks(
  list: CelebrityPickList,
): Array<{ entry: CelebrityPickEntry; film: CriterionFilm }> {
  const resolved: Array<{ entry: CelebrityPickEntry; film: CriterionFilm }> = [];
  const sortedEntries = [...list.picks].sort((a, b) => a.order - b.order);

  for (const entry of sortedEntries) {
    const film = CATALOG.filmsById[entry.filmId];
    if (film) {
      resolved.push({ entry, film });
    }
  }

  return resolved;
}

export function getOtherListsForFilm(
  filmId: string,
  excludeListId?: string,
): CelebrityPickList[] {
  return CATALOG.lists.filter(
    (list) =>
      list.id !== excludeListId &&
      list.picks.some((pick) => pick.filmId === filmId),
  );
}

export function getAvailableRoles(): Array<{
  role: string;
  roleZh: string;
  count: number;
}> {
  const roleMap = new Map<
    string,
    { role: string; roleZh: string; count: number }
  >();

  for (const list of CATALOG.lists) {
    const existing = roleMap.get(list.role);
    if (existing) {
      existing.count += 1;
    } else {
      roleMap.set(list.role, {
        role: list.role,
        roleZh: list.roleZh,
        count: 1,
      });
    }
  }

  return Array.from(roleMap.values()).sort(
    (a, b) => b.count - a.count || a.role.localeCompare(b.role),
  );
}

export { toRoleSlug };
