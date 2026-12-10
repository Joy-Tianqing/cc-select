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

function matchesQuery(
  list: CelebrityPickList,
  filmsById: Record<string, CriterionFilm>,
  normalizedQuery: string,
): boolean {
  if (!normalizedQuery) {
    return true;
  }

  const listFields: Array<string | undefined> = [
    list.celebrityName,
    ...list.celebrityNames,
    list.celebrityNameZh,
    list.listTitle,
    list.role,
    list.roleZh,
  ];

  for (const field of listFields) {
    if (field && normalizeText(field).includes(normalizedQuery)) {
      return true;
    }
  }

  for (const pick of list.picks) {
    const film = filmsById[pick.filmId];
    if (!film) {
      continue;
    }

    const filmFields: Array<string | undefined> = [
      film.title,
      film.originalTitle,
      film.titleZh,
      film.director,
    ];

    for (const field of filmFields) {
      if (field && normalizeText(field).includes(normalizedQuery)) {
        return true;
      }
    }

    if (film.includedFilms && film.includedFilms.length > 0) {
      for (const included of film.includedFilms) {
        if (
          normalizeText(included.title).includes(normalizedQuery) ||
          (included.titleZh &&
            normalizeText(included.titleZh).includes(normalizedQuery)) ||
          (included.director &&
            normalizeText(included.director).includes(normalizedQuery))
        ) {
          return true;
        }
      }
    }

    if (film.spineNumber !== null) {
      const spineStr = String(film.spineNumber);
      const spineCandidates = [
        `#${spineStr}`,
        spineStr,
        `spine #${spineStr}`,
        `spine ${spineStr}`,
      ];
      if (spineCandidates.includes(normalizedQuery)) {
        return true;
      }
    }
  }

  return false;
}

export function filterAndSortLists(
  lists: CelebrityPickList[],
  filmsById: Record<string, CriterionFilm>,
  filter: FilterState,
): CelebrityPickList[] {
  const normalizedQuery = normalizeText(filter.query);
  const normalizedRole =
    filter.role === 'all' ? 'all' : normalizeText(filter.role);

  const filtered = lists.filter((list) => {
    if (filter.listType !== 'all' && list.listType !== filter.listType) {
      return false;
    }

    if (
      normalizedRole !== 'all' &&
      normalizeText(list.role) !== normalizedRole
    ) {
      return false;
    }

    return matchesQuery(list, filmsById, normalizedQuery);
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
