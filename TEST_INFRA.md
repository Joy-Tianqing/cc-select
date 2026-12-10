# Test Infrastructure & Strategy: `cc-select` E2E Testing Track

## 1. Test Philosophy

The `cc-select` E2E test suite is an **independent, requirement-driven, opaque-box Playwright browser test suite** authored solely from `ORIGINAL_REQUEST.md`, `PROJECT.md` (Feature Inventory F01–F12 and Interface Contracts § 5), and verified catalog facts from `verified_catalog_spec.md`.

### Core Principles
- **Strict Opaque-Box Isolation**: Zero imports from `src/`. Tests interact exclusively with the rendered browser application via user actions, accessible ARIA semantics, URL query parameters (`?list=<listId>&film=<filmId>`), and the documented `data-testid` / `data-*` contract hooks in `PROJECT.md § Interface Contracts § 5`.
- **4-Tier Progressive Testing Pyramid**:
  - **Tier 1 (`e2e/tier1-features.spec.ts`)**: Isolated happy-path functional tests covering every user-facing feature F01–F12 (`>= 5` tests per core feature area; progressive testability so each test sets up only what it needs).
  - **Tier 2 (`e2e/tier2-boundaries.spec.ts`)**: Exhaustive boundary, edge-case, error-resilience, accessibility, reduced-motion, dual-CDN offline fallback, Box Set / unnumbered Eclipse, and mobile touch (`390×844`) tests.
  - **Tier 3 (`e2e/tier3-combinations.spec.ts`)**: Cross-feature pairwise interaction combinations verifying state synchronization across Search/Filter/Sort, Grid ↔ Rail ↔ Mini-Spine, Spines ↔ Covers, 3D Case view state machine + disc stepping reset, "Also Picked By" cross-list jumps, and URL deep-link reload/cleanup.
  - **Tier 4 (`e2e/tier4-workloads.spec.ts`)**: **7** realistic multi-step end-user application scenarios modeling complete cinephile, student, mobile, keyboard-only, and offline/deep-link user journeys from entry to completion.
- **Determinism & Non-Vacuous Assertions**:
  - Zero arbitrary `waitForTimeout` sleeps; rely exclusively on Playwright web-first auto-retrying assertions and `expect.poll`.
  - Fail-fast error collector (`attachErrorCollector`) enforcing **zero uncaught `pageerror`** in every single test (including offline CDN tests) and zero unexpected `console.error` messages.
  - Resilient to legitimate implementation variations (e.g., never asserting exact Chinese button wording, raw `matrix3d(...)` strings, or `backface-visibility: hidden` DOM hiddenness; dynamically discovering compound role filter slugs; handling both disabled and wrap-around first/last disc boundary behavior cleanly).

---

## 2. Feature Inventory Coverage Matrix (F01–F12)

Every user-facing feature in `PROJECT.md § Feature Inventory` is mapped across Tiers 1–4 with **100% coverage (0 uncovered features)**:

| Feature | Summary | Contract Hooks Verified | Tier 1 | Tier 2 | Tier 3 | Tier 4 |
|---|---|---|---|---|---|---|
| **F01** | Criterion Editorial Masthead & Live Metrics | `gallery-header`, `collection-stats` | `T1-A01`, `T1-A02`, `T1-A03` | — | — | Scenario 1 |
| **F02** | Instant Search & Multi-Facet Filter Bar | `search-input`, `search-clear-btn`, `filter-type-*`, `filter-role-*`, `sort-select`, `reset-filters-btn`, `empty-filter-state`, `match-count` | `T1-B01`–`T1-B07` | `T2-A01`–`T2-A09`, `T2-B01`–`T2-B03` | `T3.1`, `T3.7` | Scenarios 2, 4, 7 |
| **F03** | Celebrity Pick Lists Directory Grid & Mini-Spines | `celebrity-grid`, `celebrity-card-<listId>` (`data-active`, `data-list-type`), `celebrity-card-mini-spine-<listId>-<filmId>` | `T1-A03`, `T1-A04`, `T1-C01`, `T1-C03`, `T1-C04` | `T2-B01`–`T2-B04`, `T2-D03` | `T3.1`, `T3.2` | Scenarios 1, 2, 3, 4, 7 |
| **F04** | Active Celebrity Stage Header & Quick Switcher | `active-list-stage` (`data-list-id`, `data-shelf-mode`), `active-list-title`, `active-list-official-link`, `active-list-vimeo-link`, `prev-list-btn`, `next-list-btn`, `celebrity-rail`, `celebrity-rail-item-<listId>`, `shelf-mode-*` | `T1-A04`, `T1-C02`, `T1-C05`, `T1-C06`, `T1-D06` | `T2-C03`, `T2-C04` | `T3.2`, `T3.3`, `T3.5`, `T3.7` | Scenarios 1, 2, 3, 4, 7 |
| **F05** | Tactile Physical Disc Shelf (`Spines` Mode) | `physical-disc-shelf`, `disc-spine-<filmId>` (`data-film-id`, `data-spine-number`, `data-pulled`, `data-selected`), `shelf-peek-bar`, `shelf-peek-title`, `shelf-peek-open-btn` | `T1-D01`–`T1-D05` | `T2-D01`, `T2-D02`, `T2-G01`, `T2-G02`, `T2-H01`, `T2-I01`, `T2-I04` | `T3.3`, `T3.4`, `T3.5`, `T3.6`, `T3.7` | Scenarios 1, 4, 5, 7 |
| **F06** | Face-Out Cover Rack (`Covers` Mode) | `shelf-mode-covers-btn`, `cover-rack-grid`, `cover-rack-card-<filmId>` (`data-film-id`) | `T1-D06`, `T1-D07` | `T2-H02` | `T3.3` | Scenarios 4, 6 |
| **F07** | Interactive 3D Scanavo Case — Front Cover | `disc-case-modal` (`role="dialog"`, `aria-modal`, `data-film-id`, `data-case-view`), `criterion-case-3d` (`data-view`), `case-front-face`, `case-poster-img`, `case-poster-fallback`, `case-edition-sticker`, `case-view-front-btn`, `case-close-btn` | `T1-E01`, `T1-E02`, `T1-E06`, `T1-E07` | `T2-D01`, `T2-D02`, `T2-E01`–`T2-E03`, `T2-G01`, `T2-G02`, `T2-H02`, `T2-I01`–`T2-I03` | `T3.2`–`T3.7` | Scenarios 1–7 |
| **F08** | Interactive 3D Scanavo Case — Back Cover | `case-view-back-btn`, `case-back-face`, `case-back-synopsis`, `case-back-features`, `case-back-specs`, `case-back-barcode` | `T1-E03`, `T1-E06` | `T2-D01`, `T2-D02`, `T2-G01`, `T2-H02` | `T3.4`, `T3.7` | Scenarios 1, 4, 5, 6 |
| **F09** | Interactive Open Case Spread & Optical Disc | `case-view-open-btn`, `case-open-spread`, `case-booklet`, `case-booklet-quote`, `case-optical-disc` (`data-spinning`) | `T1-E04`, `T1-E05`, `T1-E06`, `T1-F02` | `T2-B04`, `T2-D02`, `T2-G01`, `T2-H03` | `T3.4`, `T3.5` | Scenarios 1, 2, 3, 4, 5, 6 |
| **F10** | Official Film Metadata Panel, Cross-Links & Disc Stepping | `film-details-panel`, `film-official-link`, `also-picked-by-<listId>`, `case-prev-disc-btn`, `case-next-disc-btn`, `case-disc-counter` | `T1-F01`–`T1-F06` | `T2-C01`, `T2-C02`, `T2-D02` | `T3.4`, `T3.5` | Scenarios 1, 2, 3, 5 |
| **F11** | URL Deep-Linking & Full App Integration | `?list=<listId>&film=<filmId>` sync (`history.replaceState`), reload restoration, close-modal param cleanup | `T1-G01`–`T1-G04` | `T2-F01`–`T2-F03` | `T3.2`, `T3.4`, `T3.5`, `T3.6` | Scenarios 3, 6, 7 |
| **F12** | Verified Dataset, Image Resilience & A11y Contract | Live 18-list / 179-film / 211-pick catalog, `naturalWidth > 0`, dual-CDN offline fallback (`case-poster-fallback`), `prefers-reduced-motion`, modal focus trap (`Tab`/`Shift+Tab`), `Escape` focus restore, responsive desktop & mobile overflow | `T1-A05`, `T1-G05`, `T1-G06` | `T2-D01`–`T2-D03`, `T2-E01`–`T2-E03`, `T2-G01`–`T2-G02`, `T2-H01`–`T2-H03`, `T2-I01`–`T2-I04` | All (`attachErrorCollector`) | Scenarios 1, 4, 5, 6 |

---

## 3. Test Architecture & Infrastructure

### Owned File Layout
```text
/home/antigravity/Joy-Tianqing/cc-select/
├── TEST_INFRA.md                     # This test architecture & coverage contract
├── TEST_READY.md                     # Readiness signal (published only after strict Gate PASS)
├── playwright.config.ts              # Playwright configuration targeting vite preview + Chrome
└── e2e/
    ├── helpers.ts                    # Shared opaque-box locators, error collector, CDN mock helpers
    ├── tier1-features.spec.ts        # Tier 1: Isolated per-feature happy paths (F01–F12)
    ├── tier2-boundaries.spec.ts      # Tier 2: Boundaries, corner cases, offline CDN, mobile, A11y
    ├── tier3-combinations.spec.ts    # Tier 3: Cross-feature pairwise combinations
    └── tier4-workloads.spec.ts       # Tier 4: 7 realistic multi-step end-user scenarios
```

### Runtime, Browser & WebServer Configuration (`playwright.config.ts`)
- **Web Server**: `webServer: { command: 'npm run preview', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI, timeout: 60_000 }`. (Bare `npm run preview` avoids Vite `cac` duplicate `--port` flag array bugs.)
- **Browser Engine**: Preinstalled Google Chrome via `launchOptions: { executablePath: process.env.CHROME_EXECUTABLE || '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-dev-shm-usage'] }`.
- **Concurrency**: `workers: 2` (tuned for 2-vCPU sandbox stability without CSS 3D timing flakiness).
- **Viewport Architecture**:
  - Primary project: `desktop-chromium` (`1440×900`).
  - Mobile coverage: Dedicated `test.describe` blocks in `e2e/tier2-boundaries.spec.ts` and `e2e/tier4-workloads.spec.ts` configured with `test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })` so touch `.tap()` and mobile layouts run cleanly without duplicating desktop hover/keyboard suites.

### Shared Helpers (`e2e/helpers.ts`)
- **Zero `src/` imports** (imports strictly from `@playwright/test`).
- `attachErrorCollector(page, { allowNetworkResourceErrors? })`: Always records uncaught `pageerror`; records `console.error` unless `allowNetworkResourceErrors` is explicitly enabled for intentionally aborted CDN tests.
- Navigation & discovery helpers: `gotoApp`, `getActiveListId`, `getDirectoryCards`, `getShelfSpines`, `selectListFromGrid`, `selectListFromRail`, `getVisibleGridListIds`.
- Shelf & Case helpers: `switchShelfMode`, `openFirstDisc`, `openDiscByFilmId`, `switchCaseView`, `closeCaseModal`, `getDiscCounter`, `getUrlParams`, `expectUrlParams`.
- Layout & CDN resilience helpers: `expectNoHorizontalOverflow`, `expectImageLoaded`, `assertNoBrokenVisibleImages`, `blockCriterionImages(page, 'primary-only' | 'all-cdns' | 'http-404')`.
  - **Dual-CDN Rule**: Because `CriterionFilm` supplies both `images.criterion.com` and `s3.amazonaws.com/criterion-production` mirrors, `'all-cdns'` and `'http-404'` intercept **both** hosts to deterministically exercise `case-poster-fallback`, while `'primary-only'` aborts only `images.criterion.com` to verify S3 recovery or fallback without broken `<img>` icons.

---

## 4. Tier 4 Real-World Application Scenarios (`e2e/tier4-workloads.spec.ts`)

1. **Scenario 1 — Cinephile Browsing Bong Joon Ho's Closet Picks Physically on the Shelf**:
   - Verifies initial gallery metrics, activates `closet-530` (11 picks, official Criterion & Vimeo links), hovers multiple spines (*Tess*, *Throne of Blood*) verifying pull-out & `shelf-peek-bar` updates, opens *Tess* (`film-28594`, `#697`), inspects Front/Back/Open views, spins `case-optical-disc`, and steps sequentially through *Tokyo Story* (`2 / 11`) and *Throne of Blood* (`3 / 11`).
2. **Scenario 2 — Discovering Martin Scorsese's Top 10 Verbatim Essays Inside the Open Case Booklet**:
   - Filters `filter-type-top-10` (3 lists), activates `top10-214` (10 picks, no Vimeo link), opens Rank #1 (*Paisan*), switches to `open` view to verify Scorsese's verbatim essay in `case-booklet-quote`, steps to Rank #2 (*The Red Shoes*, `#44`) confirming distinct verbatim note & official Criterion link attributes (`target="_blank"`).
3. **Scenario 3 — Cross-Director Discovery via "Also Picked By" Jumps on *8½***:
   - Opens *8½* (`film-150`) from Willem Dafoe (`closet-618`), verifies `also-picked-by-top10-214` and `also-picked-by-closet-823`, jumps to Martin Scorsese (`top10-214`) verifying active stage switch, `8 / 10` counter, Scorsese's *8½* quote, and updated cross-links, then jumps to Michael Cera (`closet-823`, 9 picks) and closes modal onto Michael Cera's shelf.
4. **Scenario 4 — Mobile Touch Visitor (`390×844`) Searching "Kurosawa", Toggling Covers & Inspecting 3D Case**:
   - Searches `"Kurosawa"` (`>= 5` lists), taps Denis Villeneuve (`closet-771`), exercises mobile tap-to-peek → tap-to-open on *Seven Samurai* (`film-165`), inspects Front/Back/Open views, switches to `Covers` mode (`cover-rack-grid`), taps a cover card to open case, asserting zero horizontal overflow at every step.
5. **Scenario 5 — Keyboard-Only Power User Navigating Shelf & Case Modal with Zero Mouse Clicks**:
   - Focuses first shelf spine, navigates via `ArrowRight`/`ArrowLeft`/`End`/`Home`, opens case with `Enter`, switches views via keyboard (`2`/`3`/`1`), steps discs via `ArrowRight`/`ArrowLeft`, verifies forward (`Tab`) and reverse (`Shift+Tab`) modal focus trap across all controls, and presses `Escape` to close and restore focus to the triggering spine.
6. **Scenario 6 — Deep-Link Sharing + Offline Criterion CDN Degradation Resilience**:
   - Blocks both `images.criterion.com` and `s3.amazonaws.com/criterion-production` via `page.route`, navigates directly to `/?list=closet-530&film=film-28594`, verifies auto-opened case displays `case-poster-fallback` with zero broken visible `<img>` icons, flips Front/Back/Open, closes modal, toggles Covers mode, switches lists, and opens another disc with zero `pageerror`.
7. **Scenario 7 — Curatorial Discovery via Multi-Facet Sort, Mini-Spine Direct Launch & Quick-Switch Rail**:
   - Filters `Closet Picks` (15 lists), sorts by `picks-desc` verifying Sofia Coppola & Marc Jacobs (20 picks) #1 and Barry Jenkins (17 picks) #2, launches a case directly from a Barry Jenkins miniature spine (`celebrity-card-mini-spine-closet-470-*`), closes modal, switches to Sofia Coppola & Marc Jacobs via `celebrity-rail` (20 spines), and resets filters back to all 18 lists.

---

## 5. Coverage Thresholds & Gate Criteria

### E2E Track Readiness Gate (Before Publishing `TEST_READY.md`)
- **Feature Coverage**: `100%` of `PROJECT.md § Feature Inventory` (F01–F12) mapped and implemented across Tiers 1–4.
- **Tier Depth**:
  - Tier 1: `>= 5` tests per core feature area (`>= 40` isolated happy-path tests).
  - Tier 2: Comprehensive boundary suite (`>= 25` tests covering search edge cases, duos, repeat guests, Box Sets, Eclipse unnumbered, dual-CDN offline fallback, invalid URLs, reduced motion, mobile touch, keyboard focus trap).
  - Tier 3: `>= 7` pairwise cross-feature combination tests.
  - Tier 4: `>= 6` (`7` implemented) multi-step end-user scenarios.
- **Opaque-Box Purity**: `0` imports from `src/` anywhere in `playwright.config.ts` or `e2e/**`.
- **Ownership Compliance**: Zero edits to `package.json`, `package-lock.json`, or `src/**`.
- **Static & Parser Validation**: Zero TypeScript syntax errors; `npx playwright test --list` (once M1 installs `@playwright/test`) registers 100% of tests cleanly with zero parse/config errors.
- **Verification Wave**: Strict AND pass across 2 Reviewers (`APPROVE`), 2 Challengers (`APPROVE`/PASS), and 1 Forensic Auditor (`CLEAN`).

### Final Integration Execution Gate (M4 Phase 1)
- **Pass Rate**: `100%` passing across Tiers 1 → 2 → 3 → 4 against `vite preview` (`0` failed, `0` skipped, `0` `test.fixme`).
- **Runtime Hygiene**: `0` uncaught `pageerror`, `0` unexpected console errors, `0` broken visible images (`naturalWidth === 0`), and `0` horizontal overflow on desktop (`1440×900`) and mobile (`390×844`).
