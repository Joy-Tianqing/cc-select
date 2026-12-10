export interface UrlState {
  listId?: string;
  filmId?: string;
}

export function readUrlState(): UrlState {
  if (typeof window === 'undefined' || !window.location) {
    return {};
  }

  const params = new URLSearchParams(window.location.search);
  const rawList = params.get('list')?.trim();
  const rawFilm = params.get('film')?.trim();

  const state: UrlState = {};
  if (rawList) {
    state.listId = rawList;
  }
  if (rawFilm) {
    state.filmId = rawFilm;
  }

  return state;
}

export function writeUrlState(state: UrlState): void {
  if (
    typeof window === 'undefined' ||
    !window.location ||
    !window.history ||
    typeof window.history.replaceState !== 'function'
  ) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const nextList = state.listId?.trim();
  const nextFilm = state.filmId?.trim();

  if (nextList) {
    params.set('list', nextList);
  } else {
    params.delete('list');
  }

  if (nextFilm) {
    params.set('film', nextFilm);
  } else {
    params.delete('film');
  }

  const search = params.toString();
  const nextUrl = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;

  try {
    window.history.replaceState(window.history.state, '', nextUrl);
  } catch {
    // Gracefully ignore restricted sandbox SecurityError
  }
}
