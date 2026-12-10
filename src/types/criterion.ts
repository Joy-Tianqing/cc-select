export type CriterionFormat = '4K UHD + Blu-ray' | 'Blu-ray' | 'DVD' | 'Box Set';
export type CaseThickness = 'standard-14mm' | 'triple-17mm' | 'box-22mm';
export type PickListType = 'closet-picks' | 'top-10';
export type ShelfViewMode = 'spines' | 'covers';
export type CaseViewMode = 'front' | 'back' | 'open';
export type SortOption = 'featured' | 'newest' | 'picks-desc' | 'name-asc';
export type FilmKind = 'film' | 'boxset' | 'eclipse';

export interface CriterionEditionFormat {
  format: CriterionFormat;
  discs: number;
  srp?: string;
}

export interface IncludedFilm {
  title: string;
  titleZh?: string;
  year: number | string;
  director?: string;
  note?: string;
}

export interface CriterionFilm {
  id: string;                            // Stable ID, e.g. "film-165", "boxset-844"
  criterionId: number;
  kind: FilmKind;
  spineNumber: number | null;            // Official Criterion Spine # (null if Eclipse / unnumbered / unverified)
  title: string;                         // Official Criterion English title
  originalTitle?: string;
  titleZh?: string;
  director: string;                      // Director name or "Collector’s Set"
  year?: number | string;                // e.g. 1954 or "1993–1994"
  country?: string;
  runtimeMinutes?: number;
  colorMode?: 'Black & White' | 'Color' | 'Color / B&W';
  aspectRatio?: string;
  languages?: string[];
  formats: CriterionEditionFormat[];     // At least 1 format entry
  primaryFormat: CriterionFormat;
  directorApproved?: boolean;
  caseThickness: CaseThickness;          // 'standard-14mm' | 'triple-17mm' | 'box-22mm'
  posterUrl: string;                     // Verified official https://images.criterion.com/..._large.jpg
  posterMediumUrl: string;               // Verified official https://images.criterion.com/..._medium.jpg
  posterSmallUrl: string;                // Verified official https://images.criterion.com/..._small.jpg
  posterFallbackS3Url: string;           // Official https://s3.amazonaws.com/criterion-production/... mirror
  supportStillUrl?: string;              // Official 16:9 widescreen film still
  officialUrl: string;                   // https://www.criterion.com/films/... or /boxsets/...
  synopsis?: string;
  includedFilms?: IncludedFilm[];        // Detailed roster of films included in box sets / Eclipse sets
  specialFeatures?: string[];
  essayAuthor?: string;
  coverArtist?: string;
  spineColor: string;                    // Curated hex color for 3D spine & typographic fallback
  spineTextColor?: string;               // Optional override; auto-solved for WCAG AA via colorContrast.ts
  spineAccentColor?: string;
}

export interface CelebrityPickEntry {
  filmId: string;                        // Foreign key -> CriterionFilm.id
  order: number;                         // 1-based position
  rankLabel?: string;                    // Top 10 rank string ("1", "3 (tie)", etc.)
  quote?: string;                        // Verbatim Top 10 essay/note or optional Closet highlight
}

export interface CelebrityPickList {
  id: string;                            // Unique list ID: e.g. "closet-530", "top10-214"
  criterionId: number;
  listType: PickListType;
  isMobileCloset?: boolean;
  celebrityName: string;                 // Display name (supports duos: "Sofia Coppola & Marc Jacobs")
  celebrityNames: string[];              // Individual names for accurate search
  celebrityNameZh?: string;
  role: string;                          // e.g. "Director" | "Actor" | "Actor & Director" | "Director & Designer"
  roleZh: string;                        // e.g. "导演" | "演员" | "演员与导演" | "导演与设计师"
  listTitle: string;                     // Official title: e.g. "Bong Joon Ho’s Closet Picks"
  dateLabel: string;                     // e.g. "Jun 27, 2014"
  publishedYear: number;
  publishedAt?: string;                  // Optional ISO date "YYYY-MM-DD" (auto-derived from dateLabel if omitted)
  portraitUrl: string;                   // Verified official https://images.criterion.com/... (preserve .jpg/.png!)
  portraitFallbackS3Url: string;
  vimeoUrl?: string;                     // Normalized https://vimeo.com/<id>
  youtubeUrl?: string;                   // Normalized https://www.youtube.com/watch?v=<id>
  sourceFeedId?: string;                 // YouTube video ID used to deduplicate automated feed syncs
  introNote: string;                     // Official editorial summary / celebrity bio
  officialListUrl: string;               // Official https://www.criterion.com/...
  picks: CelebrityPickEntry[];
}

export interface CriterionCatalog {
  filmsById: Record<string, CriterionFilm>;
  lists: CelebrityPickList[];
  archiveMetadata: {
    totalOfficialClosetPicks: number;
    totalOfficialTop10Lists: number;
    mvpListsCount: number;
    mvpUniqueFilmsCount: number;
    mvpTotalPicksCount: number;
    lastSyncedAt?: string;
  };
}

export interface FilterState {
  query: string;
  listType: 'all' | PickListType;
  role: 'all' | string;
  sortBy: SortOption;
}
