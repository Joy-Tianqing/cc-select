import type { CriterionCatalog } from '../types/criterion';
import { CELEBRITY_LISTS } from './celebrityLists';
import { FILMS_BY_ID } from './films';

const TOTAL_PICKS = CELEBRITY_LISTS.reduce(
  (sum, list) => sum + list.picks.length,
  0,
);
const CLOSET_PICKS_COUNT = CELEBRITY_LISTS.filter(
  (list) => list.listType === 'closet-picks',
).length;
const TOP10_LISTS_COUNT = CELEBRITY_LISTS.filter(
  (list) => list.listType === 'top-10',
).length;

/**
 * Pure data-only module for the complete 713-list / 1,207-edition catalog.
 * Kept free of utility/component imports so Vite emits it as a strictly lazy async chunk.
 */
export const FULL_CATALOG: CriterionCatalog = {
  filmsById: FILMS_BY_ID,
  lists: CELEBRITY_LISTS,
  archiveMetadata: {
    totalOfficialClosetPicks: CLOSET_PICKS_COUNT,
    totalOfficialTop10Lists: TOP10_LISTS_COUNT,
    mvpListsCount: CELEBRITY_LISTS.length,
    mvpUniqueFilmsCount: Object.keys(FILMS_BY_ID).length,
    mvpTotalPicksCount: TOTAL_PICKS,
  },
};
