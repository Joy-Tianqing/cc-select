# cc-select — The Criterion Collection Celebrity Pick Lists

> **Criterion 影人选片典藏库 · 可交互实体碟片书架与 3D Scanavo 碟盒预览 (MVP)**

An interactive showcase of official **The Criterion Collection ("CC")** celebrity pick lists (**Closet Picks** and **Top 10 Lists**). Browse curated lists from iconic filmmakers and actors, pull proportional 3D Scanavo disc spines off a warm walnut Criterion Closet shelf, and inspect an interactive 3D physical Criterion disc case styled with official Criterion cover art (`images.criterion.com`) and film metadata.

---

## Core Features

- **Editorial Masthead & Live Archive Metrics**: Criterion "C" masthead showing live counts (`18` verified celebrity pick lists, `179` unique Criterion films & box sets, `211` total picks) alongside Criterion's full editorial archive scale (`427+` Closet Picks / `274` Top 10 Lists).
- **Instant Bilingual Search, Multi-Facet Filtering & Sorting**:
  - Real-time search across English & Chinese celebrity names (including duos like *Sofia Coppola & Marc Jacobs* and repeat guests like *Christopher Nolan*), film titles, original titles, directors, and exact Criterion Spine `#` (e.g. `#2`, `#587`, `#697`).
  - Filter by list type (`全部` / `Closet Picks` / `Top 10`) and role (`Director`, `Actor`, `Actor & Director`, `Director & Designer`), sort by Featured, Most Picks, or Name A–Z, and reset with one click.
- **Three-Surface Celebrity Browser**:
  - **Quick-Switch Rail**: Horizontal celebrity rail staying mounted and synchronized across filter states.
  - **Active List Stage**: Celebrity portrait, editorial note, official Criterion list link, Vimeo Closet Picks video link (when available), and Prev/Next list stepping.
  - **All-Lists Directory Grid**: Cards with official Criterion portraits and miniature physical spine preview strips—click a card to switch the shelf above, or click any mini-spine to jump straight into that disc's 3D case viewer.
- **Tactile Physical Disc Shelf (`Spines` & `Covers` Modes)**:
  - **Spines Mode**: Recessed walnut Criterion Closet shelf with proportional `14mm` / `17mm` / `22mm` upright 3D Scanavo spines, top Criterion "C" emblem, vertical typography, bottom spine `#` / badge, hover/focus pull-out with cover peek, docked `ShelfPeekBar`, roving-tabindex keyboard navigation (`ArrowLeft` / `ArrowRight` / `Home` / `End` / `Enter` / `Space`), and two-step touch tap-to-peek → tap-to-open on mobile.
  - **Covers Mode**: Face-out translucent Scanavo cover rack that persists across list switches and modal cycles.
- **Interactive 3D Scanavo Disc Case Viewer**:
  - **Front Cover (`正面封面`)**: Clear polycarbonate `135:171` Scanavo shell framing official `1288×1600` (`0.805`) Criterion cover art, pointer-driven 3D tilt, specular glare, drag-to-flip, visible 3D spine, and authentic top-right `4K UHD` / `Director-Approved` circular stickers (never stamping duplicate top-left Criterion "C" logos).
  - **Back Cover (`背面信息`)**: Smooth 180° CSS 3D flip (`rotateY(180deg)`) displaying official synopsis, 16:9 support film still (when available), Special Edition Features, technical specs strip, cover artist credit, and deterministic SVG catalog barcode.
  - **Open Spread (`打开碟盒`)**: Hinged interior with clear clips + archival cream Criterion Booklet (showing verbatim Top 10 notes or Closet editorial context) and clickable spinning silkscreened `OpticalDisc`.
  - **Cross-Director Discovery & Deep-Linking**: `"也被以下影人选中 · Also Picked By"` jump pills across overlapping titles (e.g. *8½*, *The Red Shoes*, *The 400 Blows*), keyboard shortcuts (`1`/`2`/`3` or `F`/`B`/`O`, `ArrowLeft`/`ArrowRight`, `Escape`), and URL state sync (`?list=<listId>&film=<filmId>`).
- **Image Resilience & Accessibility**:
  - Dual-CDN image failover (`images.criterion.com` → `s3.amazonaws.com/criterion-production` → Swiss-Criterion typographic / monogram fallback) with zero broken visible `<img>` states.
  - WCAG AA (`≥4.5:1`) spine typography contrast, modal focus trapping & exact focus restoration, and full `prefers-reduced-motion` support.

---

## Verified Dataset & Architecture Rationale

- **Dataset**: Static, normalized, pre-verified TypeScript catalog seeded from official Criterion pages — **18 lists** (15 Closet Picks + 3 Top 10 Lists: Martin Scorsese, Wes Anderson, Christopher Nolan), **211 picks**, **179 unique editions** (159 films, 19 box sets, and 1 unnumbered Eclipse Series set), and **197 verified official `images.criterion.com` cover/portrait URLs** with S3 mirrors.
- **Pure CSS 3D over WebGL**: Official `images.criterion.com` and S3 mirror assets return `HTTP 200` with no hotlink blocking, but omit `Access-Control-Allow-Origin` CORS headers required by WebGL textures. Pure CSS 3D (`perspective`, `preserve-3d`, `backface-visibility`) with native `<img referrerPolicy="no-referrer">` renders full-resolution official covers at 60fps with zero CORS failures and full DOM accessibility.
- **Static Catalog over Runtime Scraping**: `www.criterion.com` HTML pages are protected by Cloudflare Managed Challenge, so all editorial metadata is verified upfront and bundled cleanly into a dedicated `criterion-catalog` chunk.

---

## Tech Stack & Project Structure

- **Stack**: Vite 6 · React 19 · TypeScript 5 (strict) · Tailwind CSS v4 · Lucide React · Vitest + Testing Library · Playwright

```text
cc-select/
├── index.html
├── vite.config.ts
├── playwright.config.ts
├── scripts/verify-assets.mjs       # Live HTTP 200 image/* verifier (IPv4)
├── e2e/                            # 4-tier Playwright E2E suite (93 tests)
└── src/
    ├── main.tsx & App.tsx          # Entry & full application state/URL wiring
    ├── types/criterion.ts          # Canonical domain TypeScript interfaces
    ├── data/                       # Normalized 18-list / 179-film catalog & helpers
    ├── utils/                      # Search/filter, WCAG contrast, barcode, URL state
    ├── hooks/                      # Filter, keyboard shelf nav, 3D case & focus trap hooks
    ├── styles/                     # Design tokens, global, 3D shelf, and 3D Scanavo case CSS
    ├── components/
    │   ├── common/                 # CriterionLogoC, CriterionPosterImage, EditionSticker
    │   ├── header/                 # GalleryHeader, FilterToolbar
    │   ├── browser/                # CelebrityRail, CelebrityGrid, CelebrityCard
    │   ├── shelf/                  # ActiveListStage, PhysicalDiscShelf, DiscSpine3D, CoverRackGrid, ShelfPeekBar
    │   └── case-viewer/            # DiscCaseModal, CriterionCase3D, CaseFrontFace, CaseBackFace, CaseOpenSpread, OpticalDisc, FilmDetailsPanel
    └── __tests__/                  # Vitest unit, component & full-App integration suites
```

---

## Development & Verification Scripts

```bash
npm install              # Install dependencies
npm run dev              # Start Vite dev server at http://127.0.0.1:5173
npm run typecheck        # Strict TypeScript check (tsc --noEmit)
npm run build            # Typecheck + production bundle (dist/)
npm run preview          # Serve production bundle at http://127.0.0.1:4173
npm test                 # Run Vitest unit & integration test suite
npm run test:watch       # Run Vitest in watch mode
npm run test:e2e         # Run Playwright E2E suite against vite preview (run npm run build first)
npm run verify:assets    # Verify live HTTP 200 image/* status across official Criterion URLs (IPv4)
```

> **Playwright Browser Note**: `playwright.config.ts` defaults to preinstalled `/usr/bin/google-chrome` (overridable via `CHROME_EXECUTABLE`) and automatically launches `npm run preview` (`http://127.0.0.1:4173`).

---

## Attribution

This project is an unofficial interactive MVP showcase. All film cover art, film stills, celebrity portraits, synopses, and curated pick lists are credited to **[The Criterion Collection](https://www.criterion.com)**.
