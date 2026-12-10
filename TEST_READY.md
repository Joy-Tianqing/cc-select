# TEST_READY — `cc-select` Opaque-Box 4-Tier Playwright E2E Suite

**Status**: `READY`  
**Published**: 2026-12-09 UTC  
**Track**: E2E Testing Track (`sub_orch_e2e`)  
**Gate Verdict**: **PASS** (Unanimous 5/5 verification wave: `reviewer_5` `APPROVE`, `reviewer_6` `APPROVE`, `challenger_5` `APPROVE`, `challenger_6` `APPROVE`, `auditor_3` `CLEAN`)

---

## 1. Suite Inventory & Registered Test Counts

Verified via `npx playwright test --list` (`exit 0`, **93 tests in 4 files**) and strict TypeScript checking (`npx tsc --noEmit --target ES2022 --module ESNext --moduleResolution Bundler --strict --noUnusedLocals --noUnusedParameters --skipLibCheck playwright.config.ts e2e/*.ts`, `exit 0`, **0 diagnostics**):

| Tier | File | Registered Tests | Coverage Focus |
|---|---|---:|---|
| **Infra** | `playwright.config.ts` | — | `vite preview` (`http://127.0.0.1:4173`), `/usr/bin/google-chrome` (`CHROME_EXECUTABLE`), `workers: 2`, `desktop-chromium` (`1440×900`) |
| **Helpers** | `e2e/helpers.ts` | — | Pure opaque-box helpers (`@playwright/test` only, 0 `src/` imports): fail-fast `attachErrorCollector`, `expectUrlParams`, dual-CDN `blockCriterionImages`, guarded prefix locators |
| **Tier 1** | `e2e/tier1-features.spec.ts` | **44** | Isolated happy-path tests across Suites `1A`–`1G` (`T1-A01`–`T1-G06`) covering **100% of F01–F12** (`5–7` tests per core feature area) |
| **Tier 2** | `e2e/tier2-boundaries.spec.ts` | **35** | Exhaustive boundary & edge-case tests across Suites `2A`–`2I` (`T2-A01`–`T2-I04`): empty/whitespace/regex/XSS/unicode/spine#/case-insensitive search, duos & repeat guest, first/last disc & list boundaries, Box Set (`box-22mm`), unnumbered Eclipse (`boxset-720`), `.png` portrait (`closet-652`), dual-CDN offline/404 fallback, invalid/mismatched URLs, `prefers-reduced-motion`, mobile `390×844` touch tap-to-peek/overflow, keyboard `Escape` focus return + `Tab`/`Shift+Tab` modal focus trap |
| **Tier 3** | `e2e/tier3-combinations.spec.ts` | **7** | Cross-feature pairwise combinations (`T3.1`–`T3.7`): Search + ListType + Role + Sort + Reset; Grid ↔ Rail ↔ Mini-Spine sync; Spines ↔ Covers persistence; Case 3D state machine + disc stepping view reset; "Also Picked By" cross-list jump; URL `?list=&film=` deep-link reload & close-modal cleanup; search filter retention across list switching & modal inspection |
| **Tier 4** | `e2e/tier4-workloads.spec.ts` | **7** | 7 multi-step real-world end-user scenarios (`Scenario 1`–`Scenario 7`): Bong Joon Ho shelf + *Tess* 3D inspection; Martin Scorsese Top 10 verbatim booklet essays; *8½* cross-director "Also Picked By" jumps; Mobile `390×844` touch "Kurosawa" + Covers + Case; Keyboard-only zero-mouse flow + focus trap; Deep-link + offline dual-CDN degradation resilience; Multi-facet sort + Mini-Spine launch + Rail hop |
| **Total** | **4 spec files** | **93** | **100% F01–F12 coverage** (see `TEST_INFRA.md` for full traceability matrix) |

---

## 2. How to Execute (For M4 Final Integration Phase 1 & Phase 2)

Build the production bundle first (`npm run build`), then execute tiers progressively or as a full suite against `vite preview` (`http://127.0.0.1:4173`):

```bash
# 1. Build production bundle (required before vite preview)
npm run build

# 2. Progressive Tier Execution (Recommended for M4 Phase 1)
npx playwright test e2e/tier1-features.spec.ts
npx playwright test e2e/tier2-boundaries.spec.ts
npx playwright test e2e/tier3-combinations.spec.ts
npx playwright test e2e/tier4-workloads.spec.ts

# 3. Full E2E Suite Execution (all 93 tests)
npm run test:e2e
# or:
npx playwright test
```

### Runtime Notes for M4
- `playwright.config.ts` launches `npm run preview` (`http://127.0.0.1:4173`) automatically via `webServer` (reuses an already-running preview server when `CI` is unset).
- Uses preinstalled `/usr/bin/google-chrome` (`CHROME_EXECUTABLE` override supported) with `--no-sandbox --disable-dev-shm-usage` and `workers: 2`.
- Mobile `390×844` (`hasTouch: true, isMobile: true`) tests run automatically inside dedicated `test.use(...)` blocks in `e2e/tier2-boundaries.spec.ts` (Suite 2H) and `e2e/tier4-workloads.spec.ts` (Scenario 4).

---

## 3. Contract & Integrity Guarantees Verified Before Publication

- **Strict Opaque-Box Purity**: `0` imports from `src/` across `playwright.config.ts` and `e2e/**`.
- **100% Contract Fidelity**: All `data-testid` and `data-*` selectors conform verbatim to `PROJECT.md § Interface Contracts § 5`, with prefix-collision guards (`:not([data-testid^="celebrity-card-mini-spine-"])`, `:not([data-testid="filter-role-all"])`) and flexible barcode matching (`.locator('rect')`).
- **100% Verified Catalog Accuracy**: Every referenced `listId`, `filmId`, pick count, spine number (`#2`, `#587`, `#697`, `null` Eclipse), overlap set, Vimeo URL, `.png` portrait, and verbatim Scorsese quote matches `.agents/teamwork/spec_miner_survey_2/verified_catalog_spec.md`.
- **Zero Anti-Patterns**: `0` `test.skip`, `0` `test.fixme`, `0` `test.only`, `0` `waitForTimeout`, `0` vacuous assertions, `0` silent `try/catch`, `0` app/API mocking (only external Criterion CDN image abort/404 injection for offline resilience tests).
- **Exclusive Ownership Respected**: Zero modifications to `package.json`, `package-lock.json`, or `src/**`.
