# cc-select — The Criterion Collection Celebrity Pick Lists

> **Criterion 影人选片典藏库 · 可交互实体碟片书架与 3D Scanavo 碟盒预览**

An interactive showcase of official **The Criterion Collection ("CC")** celebrity pick lists (**Closet Picks** and **Top 10 Lists**). Browse the complete archive of iconic filmmakers and actors, pull proportional 3D Scanavo disc spines off a warm walnut Criterion Closet shelf, and inspect an interactive 3D physical Criterion disc case styled with official Criterion cover art (`images.criterion.com`) and film metadata.

---

## Core Features

- **Complete Criterion Archive**: `713` verified celebrity pick lists (`439` Closet Picks + `274` Top 10 Lists), `1,207` unique Criterion films & box sets, and `6,551` total official picks — enriched with official Spine `#` (90.9% coverage), runtime & language metadata (91%), and Special Edition Features (48.4%).
- **Instant Bilingual Search, Multi-Facet Filtering & Sorting**:
  - Real-time search across English & Chinese celebrity names (including duos like *Sofia Coppola & Marc Jacobs* and repeat guests like *Christopher Nolan*), film titles, original titles, directors, and exact Criterion Spine `#` (e.g. `#2`, `#48`, `#140`, `#697`).
  - Filter by list type (`全部` / `Closet Picks` / `Top 10`) and role (`Director`, `Actor`, `Actor & Director`, `Director & Designer`, `Musician & Composer`, `Writer & Critic`, `Artist & Designer`, `Filmmaker & Artist`), sort by Featured, Most Picks, or Name A–Z, and reset with one click.
- **Three-Surface Celebrity Browser**:
  - **Windowed Quick-Switch Rail**: Horizontal featured celebrity rail keeping the 18 curated featured lists plus a live window around the active list synchronized across filter states, with a direct link to browse all `713` lists.
  - **Active List Stage**: Celebrity portrait, authentic Criterion editorial bio/note, official Criterion list link, Vimeo/YouTube Closet Picks video link (when available), and Prev/Next list stepping.
  - **Paginated & Auto-Lazy All-Lists Directory Grid**: Boots instantaneously with the `18` featured cards (`featured-catalog` chunk, ~66 kB gzipped), then lazy-loads the remaining `695` lists (`criterion-catalog` async chunk) and appends `24` cards at a time via `IntersectionObserver` infinite scroll, Load More, or search/filter interaction, with CSS `content-visibility: auto` skipping off-screen card layout/paint.
- **Tactile Physical Disc Shelf (`Spines` & `Covers` Modes)**:
  - **Spines Mode**: Recessed walnut Criterion Closet shelf with proportional `14mm` / `17mm` / `22mm` upright 3D Scanavo spines, top Criterion "C" emblem, vertical typography, bottom spine `#` / badge, hover/focus pull-out with cover peek, docked `ShelfPeekBar`, roving-tabindex keyboard navigation (`ArrowLeft` / `ArrowRight` / `Home` / `End` / `Enter` / `Space`), and two-step touch tap-to-peek → tap-to-open on mobile.
  - **Covers Mode**: Face-out translucent Scanavo cover rack that persists across list switches and modal cycles.
- **Interactive 3D Scanavo Disc Case Viewer**:
  - **Front Cover (`正面封面`)**: Clear polycarbonate `135:171` Scanavo shell framing official `1288×1600` (`0.805`) Criterion cover art, pointer-driven 3D tilt, specular glare, drag-to-flip, visible 3D spine, and authentic top-right `4K UHD` / `Director-Approved` circular stickers (never stamping duplicate top-left Criterion "C" logos).
  - **Back Cover (`背面信息`)**: Smooth 180° CSS 3D flip (`rotateY(180deg)`) displaying official synopsis, 16:9 support film still (when available), Special Edition Features, technical specs strip, cover artist credit, and deterministic SVG catalog barcode.
  - **Open Spread (`打开碟盒`)**: Hinged interior with clear clips + archival cream Criterion Booklet (showing complete verbatim Top 10 essays/notes or Closet editorial context) and clickable spinning silkscreened `OpticalDisc`.
  - **Cross-Director Discovery & Deep-Linking**: Collapsible `"也被以下影人选中 · Also Picked By"` jump pills across overlapping titles (e.g. *8½* picked by 41 guests, *Do the Right Thing* by 39, *The Red Shoes* by 30), keyboard shortcuts (`1`/`2`/`3` or `F`/`B`/`O`, `ArrowLeft`/`ArrowRight`, `Escape`), and URL state sync (`?list=<listId>&film=<filmId>`).
- **Image Resilience & Accessibility**:
  - Dual-CDN image failover (`images.criterion.com` → `s3.amazonaws.com/criterion-production` → Swiss-Criterion typographic / monogram fallback) with zero broken visible `<img>` states.
  - WCAG AA (`≥4.5:1`) spine typography contrast across all `1,207` editions, modal focus trapping & exact focus restoration, and full `prefers-reduced-motion` support.

---

## Verified Dataset & Architecture Rationale

- **Dataset**: Static, normalized, pre-verified TypeScript catalog — **713 lists** (439 Closet Picks + 274 Top 10 Lists, including full verbatim Top 10 notes for Martin Scorsese, Wes Anderson, and Christopher Nolan), **6,551 picks**, **1,207 unique editions**, and **4,336 live-verified official `images.criterion.com` cover/still/portrait URLs** with S3 mirrors.
- **Tiered Lazy Loading & Runtime Performance**: Initial page load fetches only the `18`-list `featured-catalog` bootstrap (~66 kB gzipped) while deferring the full `713`-list `criterion-catalog` chunk (~680 kB gzipped) and the `DiscCaseModal` 3D viewer chunk (`React.lazy`, prefetched on disc hover) until needed. `O(1)` Map/inverted-index lookups (`catalogLookup.ts`) and a `WeakMap`-cached normalized search index (`searchFilter.ts`) keep hover peeks and 713-list search sub-millisecond.
- **Pure CSS 3D over WebGL**: Official `images.criterion.com` and S3 mirror assets return `HTTP 200` with no hotlink blocking, but omit `Access-Control-Allow-Origin` CORS headers required by WebGL textures. Pure CSS 3D (`perspective`, `preserve-3d`, `backface-visibility`) with native `<img referrerPolicy="no-referrer">` renders full-resolution official covers at 60fps with zero CORS failures and full DOM accessibility.
- **Static Catalog over Runtime Scraping**: `www.criterion.com` HTML pages are protected by Cloudflare Managed Challenge, so all editorial metadata is verified upfront and code-split cleanly into `featured-catalog` (initial) and `criterion-catalog` (lazy on-demand).

---

## Tech Stack & Project Structure

- **Stack**: Vite 6 · React 19 · TypeScript 5 (strict) · Tailwind CSS v4 · Lucide React · Vitest + Testing Library · Playwright

```text
cc-select/
├── index.html
├── vite.config.ts
├── playwright.config.ts
├── .github/workflows/
│   ├── ci.yml                      # PR gate: typecheck, test, build, verify:assets:changed
│   ├── sync-closet-picks.yml       # Scheduled YouTube Atom RSS discovery -> Draft PR with checklist
│   └── deploy.yml                  # Auto-build & deploy dist/ to gh-pages on push to main
├── data/
│   └── aliases.json                # Title/boxset aliases for automated pick matching
├── scripts/
│   ├── sync-youtube-closet.mjs     # Polls Criterion YouTube Atom RSS & matches 1,207+ master films
│   ├── apply-catalog-update.mjs    # Validates & merges reviewed drafts into full archive + featured.ts
│   └── verify-assets.mjs           # Live HTTP 200 image/* verifier (IPv4, supports --changed)
├── e2e/                            # 4-tier Playwright E2E suite
└── src/
    ├── main.tsx & App.tsx          # Entry & full application state/URL wiring
    ├── types/criterion.ts          # Canonical domain TypeScript interfaces
    ├── data/                       # Tiered featured + full 713-list / 1,207-edition catalog & meta
    ├── utils/                      # Search/filter (incl. newest sort), WCAG contrast, barcode, URL state
    ├── hooks/                      # Filter, keyboard shelf nav, 3D case & focus trap hooks
    ├── styles/                     # Design tokens, global, 3D shelf, and 3D Scanavo case CSS
    ├── components/
    │   ├── common/                 # CriterionLogoC, CriterionPosterImage, EditionSticker
    │   ├── header/                 # GalleryHeader, FilterToolbar
    │   ├── browser/                # CelebrityRail, CelebrityGrid, CelebrityCard
    │   ├── shelf/                  # ActiveListStage, PhysicalDiscShelf, DiscSpine3D, CoverRackGrid, ShelfPeekBar
    │   └── case-viewer/            # DiscCaseModal, CriterionCase3D, CaseFrontFace, CaseBackFace, CaseOpenSpread, OpticalDisc, FilmDetailsPanel
    └── __tests__/                  # Vitest contract, component, sync & full-App integration suites
```

---

## Development, Sync & Verification Scripts

```bash
npm install                   # Install dependencies
npm run dev                   # Start Vite dev server at http://127.0.0.1:5173
npm run catalog:sync          # Poll Criterion YouTube Atom RSS & report newly published Closet Picks
npm run catalog:apply <json>  # Merge a reviewed draft JSON into full archive + featured.ts + meta.ts
npm run typecheck             # Strict TypeScript check (tsc --noEmit)
npm run build                 # Typecheck + production bundle (dist/)
npm run preview               # Serve production bundle at http://127.0.0.1:4173
npm test                      # Run Vitest unit, contract & integration test suite
npm run test:watch            # Run Vitest in watch mode
npm run test:e2e              # Run Playwright E2E suite against vite preview (run npm run build first)
npm run verify:assets         # Verify live HTTP 200 image/* across all official Criterion URLs (IPv4)
npm run verify:assets:changed # Fast incremental HTTP 200 check for new/changed URLs only
```

### Timely Update Workflow

1. **Automated Discovery**: `.github/workflows/sync-closet-picks.yml` polls Criterion's official YouTube Atom RSS (`HTTP 200`, no auth/Cloudflare) 4×/week (Sun/Mon/Wed/Fri), deduplicates against all 713+ cataloged lists, matches picks against the 1,207+ master editions, and opens/updates a Draft PR with `data/drafts/*.json` and a checklist (`data/sync-report.md`).
2. **Human Review & Merge**: Fill in any missing Chinese metadata or official `images.criterion.com` URLs in the draft JSON, run `npm run catalog:apply data/drafts/<id>.json`, and push to the PR.
3. **CI Gate & Auto-Deploy**: `.github/workflows/ci.yml` runs `typecheck`, `test`, `build`, and `verify:assets:changed` (HTTP 200). Merging into `main` triggers `.github/workflows/deploy.yml` to publish automatically to GitHub Pages (kept as backup).

### Cloudflare Pages Deployment

This project is pre-configured for **Cloudflare Pages** (`.node-version` pinned to Node 22, `public/_headers` for security & immutable `/assets/*` caching, `base: './'` for root or subpath hosting, and self-hosted `@fontsource-variable/*` fonts with zero Google Fonts requests):

- **Framework preset**: `Vite`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Environment variable** *(optional)*: `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`

> **Playwright Browser Note**: `playwright.config.ts` defaults to preinstalled `/usr/bin/google-chrome` (overridable via `CHROME_EXECUTABLE`) and automatically launches `npm run preview` (`http://127.0.0.1:4173`).

---

## Attribution

This project is an unofficial interactive showcase. All film cover art, film stills, celebrity portraits, synopses, and curated pick lists are credited to **[The Criterion Collection](https://www.criterion.com)**.
