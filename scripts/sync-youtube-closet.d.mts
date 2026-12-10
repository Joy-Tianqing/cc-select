export const CRITERION_YOUTUBE_CHANNEL_ID: string;
export const CRITERION_YOUTUBE_FEED_URL: string;

export interface ParsedPickLine {
  raw: string;
  title: string;
  director: string | null;
  year: string | null;
}

export interface ParsedClosetDescription {
  introNote: string;
  officialListUrl: string | null;
  criterionId: number | null;
  picks: ParsedPickLine[];
}

export interface YouTubeClosetEntry extends ParsedClosetDescription {
  videoId: string;
  youtubeUrl: string;
  title: string;
  celebrityName: string;
  celebrityNames: string[];
  publishedAt: string;
  publishedYear: number;
  dateLabel: string;
  isMobileCloset: boolean;
  thumbnailUrl: string;
}

export interface FilmMatchResult {
  filmId: string | null;
  matchType: 'alias' | 'title+director' | 'title' | 'disambiguated' | 'unmatched';
}

export function decodeXmlEntities(str: string): string;
export function normalizeMatchKey(value?: string | null): string;
export function formatDateLabel(isoDate: string): string;
export function parsePickLine(rawLine: string): ParsedPickLine | null;
export function parseClosetDescription(rawDescription: string): ParsedClosetDescription;
export function extractCelebrityName(videoTitle: string): string;
export function splitCelebrityNames(displayName: string): string[];
export function parseYouTubeAtomFeed(xml: string): YouTubeClosetEntry[];
export function buildFilmMatcher(
  filmsById: Record<string, { id: string; title: string; director: string; originalTitle?: string; year?: number | string }>,
  aliases?: Record<string, string>,
): (pick: Pick<ParsedPickLine, 'title' | 'director' | 'year'>) => FilmMatchResult;
export function isAlreadyCataloged(
  entry: Pick<YouTubeClosetEntry, 'videoId' | 'youtubeUrl' | 'criterionId' | 'celebrityName' | 'publishedYear'>,
  existingLists: Array<{
    id: string;
    criterionId: number;
    listType: string;
    celebrityName: string;
    publishedYear: number;
    youtubeUrl?: string;
    sourceFeedId?: string;
  }>,
): boolean;
export function slugify(text: string): string;
export function buildDraftObject(
  entry: YouTubeClosetEntry,
  matchedPicks: Array<Pick<ParsedPickLine, 'raw' | 'title'> & { filmId: string | null }>,
): {
  _draftStatus: {
    discoveredAt: string;
    source: string;
    matchedFilmsCount: number;
    unmatchedFilmsCount: number;
    missingFields: string[];
  };
  id: string;
  [key: string]: unknown;
};
export function renderSyncReportMarkdown(
  discoveries: Array<{
    entry: YouTubeClosetEntry;
    matchedPicks: Array<Pick<ParsedPickLine, 'raw' | 'title'> & { filmId: string | null }>;
    draft: unknown;
    draftRelPath: string;
  }>,
  syncedAt: string,
): string;
