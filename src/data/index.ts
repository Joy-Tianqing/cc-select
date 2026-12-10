import type {
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionCatalog,
  CriterionFilm,
} from '../types/criterion';
import { toRoleSlug } from '../utils/searchFilter';
import { createCatalogLookup } from './catalogLookup';
import { FULL_CATALOG } from './fullCatalog';

export const CATALOG: CriterionCatalog = FULL_CATALOG;

const FULL_LOOKUP = createCatalogLookup(CATALOG);

export function getFilmById(filmId: string): CriterionFilm | undefined {
  return FULL_LOOKUP.getFilmById(filmId);
}

export function getListById(listId: string): CelebrityPickList | undefined {
  return FULL_LOOKUP.getListById(listId);
}

export function getResolvedPicks(
  list: CelebrityPickList,
): Array<{ entry: CelebrityPickEntry; film: CriterionFilm }> {
  return FULL_LOOKUP.getResolvedPicks(list);
}

export function getOtherListsForFilm(
  filmId: string,
  excludeListId?: string,
): CelebrityPickList[] {
  return FULL_LOOKUP.getOtherListsForFilm(filmId, excludeListId);
}

export function getAvailableRoles(): Array<{
  role: string;
  roleZh: string;
  count: number;
}> {
  return FULL_LOOKUP.getAvailableRoles();
}

export { toRoleSlug };
