# Project: cc-select (The Criterion Collection Celebrity Pick Lists MVP)

## Overview
`cc-select` is an interactive MVP web application showcasing official **The Criterion Collection ("CC")** celebrity pick lists (**Closet Picks** & **Top 10 Lists**). Users browse curated celebrity pick lists, interact with a tactile physical Criterion disc shelf for every list, and click any disc to inspect an interactive 3D physical Criterion Scanavo case styled using official Criterion Collection posters (`images.criterion.com`) and official film information.

---

## Architecture

### Technical Stack (Verified via Step 0 Survey)
- **Framework & Build**: Vite 6 + React 19 + TypeScript 5 (strict) + Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D Physical Interaction**: Pure CSS 3D (`perspective`, `transform-style: preserve-3d`, `backface-visibility: hidden`) + native `<img>` elements (`referrerPolicy="no-referrer"`).
  - *Why CSS 3D over WebGL/Three.js*: Empirical probing proved both `images.criterion.com` and `s3.amazonaws.com/criterion-production` serve all official cover/portrait images (`HTTP 200 OK`, no hotlink block), **but omit `Access-Control-Allow-Origin` CORS headers**, which blocks cross-origin WebGL textures. CSS 3D renders official `1288×1600` (`0.805` aspect ratio) covers directly via `<img>` with zero CORS issues, crisp vector typography, 60fps interaction, and full DOM accessibility.
- **Data Architecture**: Static, normalized, pre-verified TypeScript/JSON catalog seeded directly from official Criterion pages documented in `.agents/teamwork/spec_miner_survey_2/verified_catalog_spec.md` (**18 verified iconic celebrity pick lists**: 15 Closet Picks + 3 Top 10 Lists; **211 total picks**; **179 unique Criterion films & box sets**; **197/197 live-verified HTTP 200 official cover & portrait URLs**). Live runtime scraping of `www.criterion.com` HTML is avoided because `www.criterion.com` enforces Cloudflare Managed Challenge (`HTTP/2 403`).
- **Icons**: `lucide-react`
- **Unit & Component Tests**: Vitest + `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom` + `jsdom`
- **E2E Browser Tests**: `@playwright/test` reusing preinstalled `/usr/bin/google-chrome` (`CHROME_EXECUTABLE`, installed with `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`) against `vite preview` (`127.0.0.1:4173`).
- **Asset Verification**: `scripts/verify-assets.mjs` run with `node --dns-result-order=ipv4first` (IPv4 required in this environment) to verify HTTP 200 `image/*` on official image URLs.

### Visual & Physical Design System
- **Theme**: Dark Cinema Gallery (`#0e0e10` / `#17171a`) + Warm Walnut Criterion Closet alcove (`#1c1917`, shelf plank `#4a3525` → `#2a1d14`) + Archival Cream Paper (`#f4efe6`) for interior booklets.
- **Authentic Scanavo Case Geometry**:
  - Outer clear polycarbonate Scanavo shell: `171 × 135 mm` (`0.7895` ratio), thickness `14 mm` (standard 1–2 discs), `17 mm` (3 discs), `22 mm` (4+ discs / box sets).
  - Official `images.criterion.com` cover art: exact `0.805` native ratio (`_small` `306×380`, `_medium` `768×954`, `_large` `1288×1600`).
  - Official covers already embed the top-left Pentagram Criterion "C" logo — UI MUST NOT stamp a duplicate "C" onto the front poster; synthesize the "C" logo on 3D Spines, Back Cover, Booklet, and Optical Disc, and render authentic top-right circular edition stickers (`Director-Approved` blue / `4K UHD` black-silver) on the outer plastic rim.
- **Bilingual Editorial UX**: Simplified Chinese UI navigation/controls paired with authentic Criterion English packaging/metadata (search matches English & optional Chinese titles/names, directors, spine numbers).

---

## Code Layout & Exclusive File Ownership

```text
/home/antigravity/Joy-Tianqing/cc-select/
├── .gitignore                              [M1] (MUST ignore .agents/, node_modules/, dist/, playwright-report/, test-results/)
├── package.json                            [M1] (scripts: dev, build, preview, typecheck, test, test:e2e, verify:assets)
├── tsconfig.json                           [M1]
├── vite.config.ts                          [M1]
├── index.html                              [M1]
├── public/favicon.svg                      [M1]
├── scripts/verify-assets.mjs               [M1]
├── README.md                               [M4]
├── playwright.config.ts                    [E2E Track]
├── TEST_INFRA.md                           [E2E Track]
├── TEST_READY.md                           [E2E Track]
├── e2e/                                    [E2E Track; M4 Phase 2 adds tier5 adversarial specs]
│   ├── helpers.ts
│   ├── tier1-features.spec.ts
│   ├── tier2-boundaries.spec.ts
│   ├── tier3-combinations.spec.ts
│   └── tier4-workloads.spec.ts
└── src/
    ├── main.tsx                            [M1 scaffold -> M4 final wiring]
    ├── App.tsx                             [M1 placeholder -> M4 final wiring]
    ├── styles/
    │   ├── tokens.css                      [M1]
    │   ├── global.css                      [M1]
    │   ├── shelf-3d.css                    [M2]
    │   └── case-3d.css                     [M3]
    ├── types/
    │   └── criterion.ts                    [M1]
    ├── data/
    │   ├── films.ts                        [M1] (179 unique verified Criterion films & box sets)
    │   ├── celebrityLists.ts               [M1] (18 verified official Closet Picks & Top 10 lists, 211 picks)
    │   └── index.ts                        [M1] (catalog exports, lookup helpers, stats)
    ├── utils/
    │   ├── searchFilter.ts                 [M1]
    │   ├── colorContrast.ts                [M1]
    │   ├── barcode.ts                      [M1]
    │   └── urlState.ts                     [M1]
    ├── hooks/
    │   ├── useClosetFilter.ts              [M2]
    │   ├── useKeyboardShelfNav.ts          [M2]
    │   ├── useCaseInteraction.ts           [M3]
    │   └── useFocusTrap.ts                 [M3]
    ├── components/
    │   ├── common/                         [M1]
    │   │   ├── CriterionLogoC.tsx
    │   │   ├── CriterionPosterImage.tsx
    │   │   └── EditionSticker.tsx
    │   ├── header/                         [M2]
    │   │   ├── GalleryHeader.tsx
    │   │   └── FilterToolbar.tsx
    │   ├── browser/                        [M2]
    │   │   ├── CelebrityRail.tsx
    │   │   ├── CelebrityGrid.tsx
    │   │   └── CelebrityCard.tsx
    │   ├── shelf/                          [M2]
    │   │   ├── ActiveListStage.tsx
    │   │   ├── PhysicalDiscShelf.tsx
    │   │   ├── DiscSpine3D.tsx
    │   │   ├── CoverRackGrid.tsx
    │   │   └── ShelfPeekBar.tsx
    │   └── case-viewer/                    [M3]
    │       ├── DiscCaseModal.tsx
    │       ├── CriterionCase3D.tsx
    │       ├── CaseFrontFace.tsx
    │       ├── CaseBackFace.tsx
    │       ├── CaseOpenSpread.tsx
    │       ├── OpticalDisc.tsx
    │       └── FilmDetailsPanel.tsx
    └── __tests__/
        ├── dataset.test.ts                 [M1]
        ├── utils.test.ts                   [M1]
        ├── posterImage.test.tsx            [M1]
        ├── browserShelf.test.tsx           [M2]
        ├── caseViewer.test.tsx             [M3]
        └── app.test.tsx                    [M4]
```

> **Note**: Never place source code, tests, or data files inside `.agents/teamwork/`.

---

## Feature Inventory

Every Survey feature is assigned to a milestone (zero unassigned features):

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| F01 | Criterion Editorial Masthead & Live Metrics | Gallery masthead with Criterion "C" emblem, bilingual title, and live counts of verified celebrity lists & unique Criterion editions (plus archive scale context: 427+ Closet Picks / 274 Top 10s). | M2 (assembled M4) | survey_3, survey_2 |
| F02 | Instant Search & Multi-Facet Filter Bar | Real-time client-side search across celebrity names (EN/ZH), film titles (EN/ZH), directors, and spine `#`; filter pills for List Type (`全部` / `Closet Picks` / `Top 10`) and Role; Sort (`精选排序` / `选片最多` / `A–Z`); active match count, 1-click reset, clean empty state. | M1 (engine) + M2 (UI) | survey_3 |
| F03 | Celebrity Pick Lists Directory Grid | Responsive catalog grid displaying all 18 verified celebrity lists with official Criterion portraits, names, role tags, list-type badges, dates, pick counts, and miniature physical Criterion spine preview strips; clicking a card activates that shelf; clicking a mini-spine activates and opens that disc's case. | M2 | survey_3, survey_2 |
| F04 | Active Celebrity Stage Header & Quick Switcher | Displays active celebrity banner, editorial summary/bio, official Criterion list link, Vimeo Closet video link (when present), pick count, Prev/Next list buttons, horizontal Celebrity Quick-Switch Rail, and Shelf Mode toggle (`Spines` / `Covers`). | M2 | survey_3, survey_2 |
| F05 | Tactile Physical Disc Shelf (`Spines` Mode) | Recessed walnut/charcoal Criterion Closet shelf with upright 3D Scanavo spines (`14mm`/`17mm`/`22mm` proportional width, top Criterion "C", vertical title + director, bottom spine `#`/badge, plastic sheen); hover/focus slides disc out (`translate3d` + `rotateY(-26deg)`) revealing official cover peek and updating docked `ShelfPeekBar`; full keyboard nav (`ArrowLeft`/`ArrowRight`/`Home`/`End`/`Enter`/`Space`); touch tap-to-peek then tap-to-open on mobile. | M2 | survey_3, survey_1 |
| F06 | Face-Out Cover Rack (`Covers` Mode) | Toggleable shelf display showing each disc face-out inside a translucent Scanavo case with official Criterion cover art; clicking any case opens the Case Viewer. | M2 | survey_3 |
| F07 | Interactive 3D Scanavo Case — Front Cover (`正面封面`) | Accessible modal (`role="dialog" aria-modal="true"`) displaying `135:171` clear Scanavo case framing official `1288×1600` (`0.805`) Criterion cover art, visible 3D left spine, clear plastic lip & hinge groove, pointer-driven 3D tilt + specular glare, drag-to-flip, and authentic top-right circular edition sticker (no duplicate top-left "C"). | M3 | survey_3, survey_1, survey_2 |
| F08 | Interactive 3D Scanavo Case — Back Cover (`背面信息`) | Smooth 180° CSS 3D flip (`rotateY(180deg)`) revealing Criterion back cover: brand/spine/format header, official film synopsis, 16:9 support still (when available), Special Edition Features list, technical specs strip, cover artist credit, and deterministic SVG barcode footer. | M3 | survey_3, survey_2 |
| F09 | Interactive Open Case Spread (`打开碟盒`) | Hinged translucent Scanavo interior spread: left side clear retaining clips + archival cream Criterion Booklet displaying celebrity's verbatim Top 10 note or Closet editorial context & essay credit; right side clear rosette tray + iridescent silkscreened `OpticalDisc` with click-to-spin interaction. | M3 | survey_3 |
| F10 | Official Film Metadata Panel, Cross-Links & Disc Stepping | Right-hand editorial panel in Case Viewer showing official Criterion metadata, celebrity commentary callout, **"也被以下影人选中 / Also Picked By"** cross-list jump pills (leveraging normalized catalog overlap, e.g. *8½*, *The 400 Blows*, *The Red Shoes*, *The Apu Trilogy*), official `criterion.com` link, and Prev/Next disc stepping (`ArrowLeft`/`ArrowRight`, `Pick X / N`). | M3 | survey_3, survey_2 |
| F11 | URL Deep-Linking & Full App Integration | Query-string state sync (`?list=<listId>&film=<filmId>`) via `history.replaceState`, cohesive full-page layout wiring all modules in `App.tsx`, responsive desktop (`1440×900`) & mobile (`390×844`) polish, and `README.md`. | M1 (`urlState.ts`) + M4 | survey_3, survey_1 |
| F12 | Verified Official Dataset, Image Resilience & A11y Contract | All 18 verified celebrity lists (211 picks, 179 unique films & box sets, 197/197 live HTTP 200 official images) from `verified_catalog_spec.md` + `verify:assets` IPv4 gate + `<CriterionPosterImage>` shimmer & Swiss-Criterion typographic fallback (zero broken images) + WCAG AA contrast + modal focus trap + `prefers-reduced-motion` + deterministic `data-testid` hooks. | M1 + M2/M3/M4 | survey_1, survey_2, survey_3 |
| F13 | Independent 4-Tier E2E Suite & Tier 5 Adversarial Hardening | Opaque-box Playwright E2E suite (Tiers 1–4) verifying every user-facing feature, boundary, pairwise combination, and real-world scenario against `vite preview` + Tier 5 white-box adversarial coverage hardening. | E2E Track + M4 | Project Pattern |

---

## Milestones

| # | Name | Scope | Dependencies | Status |
|---|------|-------|--------------|--------|
| M1 | `M1-foundation-catalog` | Greenfield scaffold, `.gitignore`, tokens/global CSS, canonical TS types, 18-list / 179-film verified official Criterion dataset, pure utils, common UI (`CriterionLogoC`, `CriterionPosterImage`, `EditionSticker`), `verify:assets` script, unit tests | none | DONE (`33/33` tests, `557/557` CDN + `754/754` CDN+S3 assets HTTP 200, unanimous 5/5 Gate PASS) |
| M2 | `M2-browser-physical-shelf` | Editorial Header, Search/Filter Toolbar, Celebrity Quick-Switch Rail, All-Lists Directory Grid (with mini-spine strips), ActiveListStage, Tactile 3D PhysicalDiscShelf (`DiscSpine3D` pull-out + cover peek), CoverRackGrid, ShelfPeekBar, keyboard nav, component tests | M1 | DONE (`23/23` browserShelf tests, `74/74` total unit tests, `716/716` spine WCAG AA checks, unanimous 5/5 Gate PASS) |
| M3 | `M3-case-viewer-app` | Interactive 3D Scanavo Case Viewer (`DiscCaseModal`, `CriterionCase3D`, `CaseFrontFace`, `CaseBackFace`, `CaseOpenSpread`, `OpticalDisc`, `FilmDetailsPanel`, `useCaseInteraction`, `useFocusTrap`, `case-3d.css`), component tests | M1 | DONE (`18/18` caseViewer tests, `72/72` total unit tests, unanimous 5/5 Gate PASS) |
| E2E | `E2E-testing-track` | Independent opaque-box E2E Testing Track: `TEST_INFRA.md`, `playwright.config.ts`, 4-tier Playwright E2E suite (`e2e/tier1-4*.spec.ts`), `TEST_READY.md` | none (runs parallel; never modifies `package.json`) | DONE (`93` tests registered across Tiers 1–4, `TEST_READY.md` published, unanimous 5/5 Gate PASS) |
| M4 | `M4-final-integration-e2e` | Final `src/App.tsx` & `src/main.tsx` wiring, URL deep-linking, `README.md`, `app.test.tsx`; Final Milestone Phase 1 (100% E2E pass Tiers 1→2→3→4 once `TEST_READY.md` exists) + Phase 2 (Tier 5 adversarial hardening) | M2, M3, E2E (`TEST_READY.md`) | IN_PROGRESS (Phase 1 dispatched) |

---

## Interface Contracts

### 1. Canonical Data & Domain Types (`src/types/criterion.ts` — Owned by M1, Consumed by M2/M3/M4)

```ts
export type CriterionFormat = '4K UHD + Blu-ray' | 'Blu-ray' | 'DVD' | 'Box Set';
export type CaseThickness = 'standard-14mm' | 'triple-17mm' | 'box-22mm';
export type PickListType = 'closet-picks' | 'top-10';
export type ShelfViewMode = 'spines' | 'covers';
export type CaseViewMode = 'front' | 'back' | 'open';
export type SortOption = 'featured' | 'picks-desc' | 'name-asc';
export type FilmKind = 'film' | 'boxset' | 'eclipse';

export interface CriterionEditionFormat {
  format: CriterionFormat;
  discs: number;
  srp?: string;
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
  posterMediumUrl: string;               // Verified official https://images.criterion.com/..._medium.jpg (or same for boxsets)
  posterSmallUrl: string;                // Verified official https://images.criterion.com/..._small.jpg (or same for boxsets)
  posterFallbackS3Url: string;           // Official https://s3.amazonaws.com/criterion-production/... mirror
  supportStillUrl?: string;              // Official 16:9 widescreen film still
  officialUrl: string;                   // https://www.criterion.com/films/... or /boxsets/...
  synopsis?: string;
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
  rankLabel?: string;                    // Top 10 rank string ("1", "7 (tie)", etc.)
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
  role: string;                          // e.g. "Director" | "Actor" | "Director & Writer" | "Actor & Director"
  roleZh: string;                        // e.g. "导演" | "演员" | "编剧与导演"
  listTitle: string;                     // Official title: e.g. "Bong Joon Ho’s Closet Picks"
  dateLabel: string;                     // e.g. "Jun 27, 2014"
  publishedYear: number;
  portraitUrl: string;                   // Verified official https://images.criterion.com/... (preserve .jpg/.png!)
  portraitFallbackS3Url: string;
  vimeoUrl?: string;                     // Normalized https://vimeo.com/<id>
  introNote: string;                     // Official editorial summary / celebrity bio
  officialListUrl: string;               // Official https://www.criterion.com/...
  picks: CelebrityPickEntry[];
}

export interface CriterionCatalog {
  filmsById: Record<string, CriterionFilm>;
  lists: CelebrityPickList[];
  archiveMetadata: {
    totalOfficialClosetPicks: number;    // 427
    totalOfficialTop10Lists: number;     // 274
    mvpListsCount: number;               // 18
    mvpUniqueFilmsCount: number;         // 179
    mvpTotalPicksCount: number;          // 211
  };
}

export interface FilterState {
  query: string;
  listType: 'all' | PickListType;
  role: 'all' | string;
  sortBy: SortOption;
}
```

### 2. M1 ↔ M2/M3 Utility & Common Component Exports
- `src/data/index.ts`:
  - `CATALOG: CriterionCatalog`
  - `getFilmById(filmId: string): CriterionFilm | undefined`
  - `getListById(listId: string): CelebrityPickList | undefined`
  - `getResolvedPicks(list: CelebrityPickList): Array<{ entry: CelebrityPickEntry; film: CriterionFilm }>`
  - `getOtherListsForFilm(filmId: string, excludeListId?: string): CelebrityPickList[]`
  - `getAvailableRoles(): Array<{ role: string; roleZh: string; count: number }>`
- `src/utils/searchFilter.ts`:
  - `filterAndSortLists(lists: CelebrityPickList[], filmsById: Record<string, CriterionFilm>, filter: FilterState): CelebrityPickList[]`
  - `DEFAULT_FILTER_STATE: FilterState`
- `src/utils/colorContrast.ts`:
  - `getReadableTextColor(bgHex: string, preferredHex?: string): string` (guarantees ≥4.5:1 WCAG AA)
- `src/utils/barcode.ts`:
  - `generateBarcodeBars(seed: number | string): Array<{ x: number; width: number }>` (deterministic SVG bars)
- `src/utils/urlState.ts`:
  - `readUrlState(): { listId?: string; filmId?: string }`
  - `writeUrlState(state: { listId?: string; filmId?: string }): void`
- `src/components/common/`:
  - `CriterionLogoC({ className?, size? })`
  - `CriterionPosterImage({ film, size?: 'small' | 'medium' | 'large', eager?: boolean, className?, imgTestId?, fallbackTestId? })`
  - `EditionSticker({ film, className? })`

### 3. M2 ↔ M4 Component Props Contracts
- `GalleryHeader({ totalLists, totalFilms, totalPicks, archiveMetadata })`
- `FilterToolbar({ filter, roles, matchCount, totalCount, onChange, onReset })`
- `CelebrityRail({ lists, activeListId, onSelectList })`
- `CelebrityGrid({ lists, filmsById, activeListId, onSelectList, onSelectMiniSpine, onResetFilters })`
- `ActiveListStage({ list, filmsById, shelfMode, selectedFilmId, hasPrevList, hasNextList, onPrevList, onNextList, onChangeShelfMode, onOpenFilm })`

### 4. M3 ↔ M4 Component Props Contracts
- `DiscCaseModal({ list, film, pickEntry, pickIndex, totalPicks, otherListsForFilm, onClose, onPrevDisc, onNextDisc, onJumpToList, returnFocusEl? })`
  - `otherListsForFilm: CelebrityPickList[]`
  - `onJumpToList: (listId: string, filmId: string) => void`

### 5. Deterministic E2E Testability Contract (`data-testid` & `data-*` — Shared by M2, M3, M4 & E2E Track)

Every component MUST expose these exact stable test hooks so the independent opaque-box E2E Track can test against the contract reliably:

- **Header & Filter**:
  - `gallery-header`, `collection-stats`
  - `search-input`, `search-clear-btn`
  - `filter-type-all`, `filter-type-closet-picks`, `filter-type-top-10`
  - `filter-role-all`, `filter-role-<slug>` (lowercase hyphenated English role slug, e.g. `filter-role-director`)
  - `sort-select`, `reset-filters-btn`, `empty-filter-state`, `match-count`
- **Celebrity Browser**:
  - `celebrity-rail`, `celebrity-rail-item-<listId>` (`data-active="true|false"`)
  - `celebrity-grid`, `celebrity-card-<listId>` (`data-active="true|false"`, `data-list-type="closet-picks|top-10"`)
  - `celebrity-card-mini-spine-<listId>-<filmId>`
- **Physical Disc Shelf**:
  - `active-list-stage` (`data-list-id="<listId>"`, `data-shelf-mode="spines|covers"`)
  - `active-list-title`, `active-list-official-link`, `active-list-vimeo-link` (when available)
  - `prev-list-btn`, `next-list-btn`
  - `shelf-mode-spines-btn`, `shelf-mode-covers-btn`
  - `physical-disc-shelf`
  - `disc-spine-<filmId>` (`data-film-id`, `data-spine-number`, `data-pulled="true|false"`, `data-selected="true|false"`)
  - `cover-rack-grid`, `cover-rack-card-<filmId>` (`data-film-id`)
  - `shelf-peek-bar`, `shelf-peek-title`, `shelf-peek-open-btn`
- **Interactive 3D Case Viewer Modal**:
  - `disc-case-modal` (`role="dialog"`, `aria-modal="true"`, `data-film-id="<filmId>"`, `data-case-view="front|back|open"`)
  - `case-close-btn`, `case-prev-disc-btn`, `case-next-disc-btn`, `case-disc-counter`
  - `case-view-front-btn`, `case-view-back-btn`, `case-view-open-btn`
  - `criterion-case-3d` (`data-view="front|back|open"`)
  - `case-front-face`, `case-poster-img`, `case-poster-fallback`, `case-edition-sticker`
  - `case-back-face`, `case-back-synopsis`, `case-back-features`, `case-back-specs`, `case-back-barcode`
  - `case-open-spread`, `case-booklet`, `case-booklet-quote`, `case-optical-disc` (`data-spinning="true|false"`)
  - `film-details-panel`, `film-official-link`, `also-picked-by-<listId>`

---

## Authoritative Survey Artifacts (Read-Only Reference for Workers & Sub-Orchestrators)
- `/home/antigravity/Joy-Tianqing/cc-select/.agents/teamwork/ORIGINAL_REQUEST.md` — Verbatim user request (MUST be passed verbatim to every subagent)
- `/home/antigravity/Joy-Tianqing/cc-select/.agents/teamwork/explorer_survey_1/handoff.md` — Repo/env/toolchain & CDN/CORS findings
- `/home/antigravity/Joy-Tianqing/cc-select/.agents/teamwork/spec_miner_survey_2/handoff.md` — Criterion official data & API spec
- `/home/antigravity/Joy-Tianqing/cc-select/.agents/teamwork/spec_miner_survey_2/verified_catalog_spec.md` — **Complete verified dataset: 18 iconic lists, 211 picks, 179 unique films & box sets, 197/197 verified live HTTP 200 image URLs**
- `/home/antigravity/Joy-Tianqing/cc-select/.agents/teamwork/explorer_survey_3/handoff.md` — Physical Scanavo case UX, tokens, 3D CSS rules, accessibility & component design
