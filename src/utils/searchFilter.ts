import type {
  CelebrityPickList,
  CriterionFilm,
  FilterState,
} from '../types/criterion';

export const DEFAULT_FILTER_STATE: FilterState = {
  query: '',
  listType: 'all',
  role: 'all',
  sortBy: 'featured',
};

function normalizeText(value?: string): string {
  if (!value) {
    return '';
  }
  return value
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/ł/g, 'l')
    .replace(/œ/g, 'oe');
}

export function toRoleSlug(role: string): string {
  return role
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface IndexedListEntry {
  roleNorm: string;
  searchBlob: string;
  spineTokens: Set<string>;
}

const searchIndexByFilms = new WeakMap<
  Record<string, CriterionFilm>,
  WeakMap<CelebrityPickList, IndexedListEntry>
>();

const filmSearchCache = new WeakMap<
  CriterionFilm,
  { blob: string; spineTokens: string[] }
>();

function getFilmSearchData(film: CriterionFilm): {
  blob: string;
  spineTokens: string[];
} {
  const cached = filmSearchCache.get(film);
  if (cached) return cached;

  const parts: string[] = [];
  for (const field of [
    film.title,
    film.originalTitle,
    film.titleZh,
    film.director,
  ]) {
    const norm = normalizeText(field);
    if (norm) parts.push(norm);
  }

  if (film.includedFilms && film.includedFilms.length > 0) {
    for (const included of film.includedFilms) {
      for (const field of [included.title, included.titleZh, included.director]) {
        const norm = normalizeText(field);
        if (norm) parts.push(norm);
      }
    }
  }

  const spineTokens: string[] = [];
  if (film.spineNumber !== null) {
    const spineStr = String(film.spineNumber);
    spineTokens.push(
      `#${spineStr}`,
      spineStr,
      `spine #${spineStr}`,
      `spine ${spineStr}`,
    );
  }

  const entry = {
    blob: parts.join('\u0000'),
    spineTokens,
  };
  filmSearchCache.set(film, entry);
  return entry;
}

function getIndexedListEntry(
  list: CelebrityPickList,
  filmsById: Record<string, CriterionFilm>,
): IndexedListEntry {
  let byList = searchIndexByFilms.get(filmsById);
  if (!byList) {
    byList = new WeakMap();
    searchIndexByFilms.set(filmsById, byList);
  }

  const cached = byList.get(list);
  if (cached) return cached;

  const blobParts: string[] = [];
  for (const field of [
    list.celebrityName,
    ...list.celebrityNames,
    list.celebrityNameZh,
    list.listTitle,
    list.role,
    list.roleZh,
  ]) {
    const norm = normalizeText(field);
    if (norm) blobParts.push(norm);
  }

  const spineTokens = new Set<string>();
  for (const pick of list.picks) {
    if (!Object.prototype.hasOwnProperty.call(filmsById, pick.filmId)) {
      continue;
    }
    const film = filmsById[pick.filmId];
    if (!film) continue;
    const filmData = getFilmSearchData(film);
    if (filmData.blob) blobParts.push(filmData.blob);
    for (const token of filmData.spineTokens) {
      spineTokens.add(token);
    }
  }

  const indexed: IndexedListEntry = {
    roleNorm: normalizeText(list.role),
    searchBlob: blobParts.join('\u0000'),
    spineTokens,
  };
  byList.set(list, indexed);
  return indexed;
}

function matchesQuery(
  indexed: IndexedListEntry,
  normalizedQuery: string,
): boolean {
  if (!normalizedQuery) {
    return true;
  }

  return (
    indexed.searchBlob.includes(normalizedQuery) ||
    indexed.spineTokens.has(normalizedQuery)
  );
}

export function filterAndSortLists(
  lists: CelebrityPickList[],
  filmsById: Record<string, CriterionFilm>,
  filter: FilterState,
): CelebrityPickList[] {
  const normalizedQuery = normalizeText(filter.query);
  const normalizedRole =
    filter.role === 'all' ? 'all' : normalizeText(filter.role);

  const filtered =
    filter.listType === 'all' &&
    normalizedRole === 'all' &&
    !normalizedQuery
      ? [...lists]
      : lists.filter((list) => {
          if (filter.listType !== 'all' && list.listType !== filter.listType) {
            return false;
          }

          const indexed = getIndexedListEntry(list, filmsById);

          if (normalizedRole !== 'all' && indexed.roleNorm !== normalizedRole) {
            return false;
          }

          return matchesQuery(indexed, normalizedQuery);
        });

  if (filter.sortBy === 'featured') {
    return filtered;
  }

  const sorted = [...filtered];

  if (filter.sortBy === 'picks-desc') {
    sorted.sort(
      (a, b) =>
        b.picks.length - a.picks.length ||
        a.celebrityName.localeCompare(b.celebrityName, 'en', {
          sensitivity: 'base',
        }) ||
        a.id.localeCompare(b.id),
    );
  } else if (filter.sortBy === 'name-asc') {
    sorted.sort(
      (a, b) =>
        a.celebrityName.localeCompare(b.celebrityName, 'en', {
          sensitivity: 'base',
        }) || a.id.localeCompare(b.id),
    );
  }

  return sorted;
}
