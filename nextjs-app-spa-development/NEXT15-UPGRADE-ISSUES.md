# Next.js 15 Upgrade — Combined Issues Tracker

**Generated:** April 1, 2026  
**Sources:** `UPGRADE-AUDIT.md` (deep audit) + `POD-TEAM-ISSUES.md` (runtime issues + SBA)  
**Upgrade Path:** Next.js 10→15 | React 16→18 | Webpack 4→5  
**Shell Repo:** `nextjs-app-spa` (Tier-A)

---

## How to Read This Document

- **[BLOCKER]** — Must fix before merge to master. Crashes, data corruption, broken pages.
- **[HIGH]** — Must fix before QA/Perf testing. SSR crashes, hydration failures, bundle issues.
- **[RECOMMENDATION]** — Good to have. Console warnings, tech debt, future-proofing.
- **[FIXED]** — Already resolved in this upgrade branch.
- **Owner** column: `Shell` = nextjs-app-spa team, others = POD team name.

---

## Table of Contents

1. [Part 1: BLOCKERS](#part-1-blockers)
2. [Part 2: HIGH PRIORITY](#part-2-high-priority)
3. [Part 3: RECOMMENDATIONS](#part-3-recommendations)
4. [Part 4: Per-Client Reference](#part-4-per-client-reference)
5. [Part 5: Cross-Cutting Concerns](#part-5-cross-cutting-concerns)
6. [Shell Mitigations Already Applied](#shell-mitigations-already-applied)
7. [Shared Utility for POD Teams](#shared-utility-for-pod-teams)

---

## Part 1: BLOCKERS

> Must fix before merge to master. Crashes, data corruption, broken pages.

### B-1: `TestLink.js` — React Hook Called Conditionally [BLOCKER] [Shell]

**File:** `src/components/TestLink.js` (line ~35)  
**Status:** Needs fix  
**Problem:** `useMemo` is called after early `return` statements (lines 22-30). Violates Rules of Hooks → unpredictable behavior or crashes.  
**Fix:** Move `useMemo` call above all early returns. Compute `match`/`route`/`targetParams` unconditionally, then branch on the result.

### B-2: `create-page-files.js` — Global Prototype Pollution [BLOCKER] [Shell]

**File:** `build/page-routes/create-page-files.js` (template line ~10)  
**Status:** Needs fix  
**Problem:** Every generated page contains `Object.prototype[Symbol.toStringTag] = Object.prototype[Symbol.toStringTag];` — mutates `Object.prototype` globally. Breaks `for...in` loops, `JSON.stringify`, causes hard-to-trace bugs.  
**Fix:** Investigate original polyfill bug. If no longer needed (React 18 + Node 22), remove. If still needed, scope to module-level variable.

### B-3: `create-page-files.js` — `protected` Always Truthy [BLOCKER] [Shell]

**File:** `build/page-routes/create-page-files.js` (template line ~8)  
**Status:** Needs fix  
**Problem:** Template writes `${componentName}.protected = '${protectedApi}'` — value is always stringified. When `protectedApi` is `undefined`, it becomes the **string** `'undefined'` (truthy). Every page marked as "protected."  
**Fix:** Use ternary: output `true`/`false` as boolean literals, or omit line when `protectedApi` is falsy.

### B-4: `next-document-overrides.js` — Extends Next.js Internals [BLOCKER] [Shell]

**File:** `src/components/next-document-overrides.js`  
**Status:** Needs fix  
**Problem:** `NextHeadOverride` extends `Head` and `NextScriptOverride` extends `NextScript` from `next/document`. Uses internal APIs (`this.context`, `HtmlContext`, `getPreloadMainLinks`, `getDynamicChunks`, `getScripts`, `getCssLinks`) that are **not public** and change between Next.js major versions. #1 fragility risk.  
**Fix:** Audit which optimizations these overrides provide. Rewrite using public Next.js APIs (`beforeInteractive`/`afterInteractive` Script component, `next/head`, custom `<link>` preloads).

### B-5: `_document.js` — Double Script Injection [BLOCKER] [Shell]

**File:** `src/pages/_document.js` (lines ~193-194)  
**Status:** Needs fix  
**Problem:** Both `<NextScript />` AND `<NextScriptOverride />` rendered in body. `NextScript` renders all default scripts, then `NextScriptOverride` may render them again → **duplicate script tags** in HTML.  
**Fix:** Use ONLY `<NextScriptOverride />` (extends `NextScript`), or only `<NextScript />`. Not both.

### B-6: `@ecuf/common` Link Wrapper — Double Nested `<a>` [BLOCKER] [Shell/ecuf-common]

**File:** `workspace-modules/ecuf-common/src/components/link-nextjs.js` (line ~62-65)  
**Status:** Needs fix  
**Problem:** Wraps `<a>` inside `<NextLink>`. In Next 13+, `<Link>` renders `<a>` automatically → `<a><a>...</a></a>` — invalid HTML, breaks click handlers, accessibility, styling.  
**Fix:** Add `legacyBehavior` prop to `<NextLink>` (quick fix) or restructure to pass props directly without nested `<a>` (proper fix).

### B-7: `closeCallBack` Crash in ATC Drawer [BLOCKER] [cc-ui-cart]

**Trigger:** Click "View Cart" in ATC drawer after adding item  
**Status:** FIXED (temp fix in node_modules — will be lost on npm install)  
**Problem:** `dotcom-index.jsx` line ~218 passes `setup?.closeCallBack` raw to ATCDrawer. When undefined, `atcDrawer.jsx` line ~66 calls `closeCallBack()` without null-check → crash.  
**Fix Required (2 changes):**
- `dotcom-index.jsx`: Use the existing safe wrapper `closeCallBack` instead of `setup?.closeCallBack`
- `atcDrawer.jsx`: Add default param `closeCallBack = () => {}`

### B-8: `pdfjs-dist` workerSrc Crash [BLOCKER] [ele-tpv-ui/itf-ui-client]

**Route:** `/itf-home` (any page importing `@euf/ele-tpv-ui`)  
**Status:** FIXED (shell fix in next.config.js — `type: 'javascript/auto'`)  
**Problem:** `react-pdf/dist/entry.js` does `_pdfjsDist.default.GlobalWorkerOptions.workerSrc = ...` — old `pdfjs-dist` has no `.default` in Webpack 5, interop fails → crash.  
**Long-term fix:** Upgrade `react-pdf` to v7+ or `pdfjs-dist` to v3+.

### B-9: `@ecuf/itf-ui-client` — `@ecuf/common` Missing from Dependencies [BLOCKER] [itf-ui-client]

**File:** `workspace-modules/itf-ui-client/package.json`  
**Status:** Needs fix  
**Problem:** `@ecuf/common` is completely missing from dependencies. Client relies on shell hoisting.  
**Fix:** Add `"@ecuf/common": "^4.0.0"` to dependencies.

### B-10: SBA `localStorage` in Redux Selectors [BLOCKER] [cc-ui-client]

**File:** `src/sba/cart/redux/selectors/staplesPay.js` (lines ~177, ~193)  
**Status:** Needs POD fix  
**Problem:** `localStorage.getItem('aciTransactionId')` and `localStorage.getItem('aciCheckoutId')` in selectors — selectors run during SSR → server crash.  
**Fix:** Replace with `safeLocalStorage().getItem(...)`

### B-11: SBA `sessionStorageHandler` Without Guards [BLOCKER] [user-ui-client]

**File:** `src/sba/components/util.js` (line ~132)  
**Status:** Needs POD fix  
**Problem:** Direct `sessionStorage` access without `typeof window` check → crashes during SSR.  
**Fix:** Replace with `safeSessionStorage()` from `@ecuf/common/src/utils/safe-browser`.

---

## Part 2: HIGH PRIORITY

> Must fix before QA/Perf testing. SSR crashes, hydration failures, bundle issues.

### H-1: `_app.js` Uses `App.getInitialProps` [HIGH] [Shell]

**Impact:** Opts entire app out of Automatic Static Optimization. Every page SSR'd on every request. Primary cause of Perf-env ~2x response time regression.  
**Fix:** Long-term: migrate to per-page `getServerSideProps`. Short-term: audit and minimize `getInitialProps` work.

### H-2: `dynamic-nextjs-wrapper.js` — Private Next.js Import [HIGH] [Shell]

**Import:** `next/dist/shared/lib/dynamic` (internal, not public API)  
**Fix:** Use public `next/dynamic` import. Wrap if custom coercion needed.

### H-3: `string-replace-loader` v2 — Webpack 5 Incompatible [HIGH] [Shell]

**Package:** `"string-replace-loader": "^2.3.0"` — v2 targets Webpack 4.  
**Fix:** Upgrade to `"string-replace-loader": "^3.1.0"`.

### H-4: `@ecuf/list-ui-client` Missing from `transpilePackages` [HIGH] [Shell]

**Problem:** Every `@ecuf/*-ui-client` is in `transpilePackages` except list-ui-client. Ships untranspiled ES6+ to browsers.  
**Fix:** Add `'@ecuf/list-ui-client'` to `transpilePackages` array.

### H-5: `regenerator-runtime` Import Unnecessary [HIGH] [Shell]

**File:** `src/pages/_app.js` (line 1)  
**Problem:** SWC handles async/await natively. Import adds ~5KB dead weight.  
**Fix:** Remove `import 'regenerator-runtime/runtime'`. Test async/await in dev and prod.

### H-6: `sass-loader`/`style-loader` Major Version Conflicts [HIGH] [Shell]

**Problem:** Both in `dependencies` AND `devDependencies` with conflicting majors. npm installs the `dependencies` (old Webpack 4-era) versions:
- `sass-loader`: deps `^10.5.2` vs devDeps `^13.3.2`
- `style-loader`: deps `^1.2.1` vs devDeps `^3.3.4`

**Fix:** Remove old entries from `dependencies`. Keep only `devDependencies` versions.

### H-7: `next-compose-plugins` — Dead Dependency [HIGH] [Shell]

**Package:** `"next-compose-plugins": "^2.2.0"` — Unmaintained, incompatible with Next 12+.  
**Fix:** Replace with simple function composition.

### H-8: `@ecuf/common` Peer Dep — `next: ^10.2.3` [HIGH] [Shell/ecuf-common]

**Problem:** Peer dependency on `next ^10.2.3` doesn't include Next 15. npm will warn/error.  
**Fix:** Update to `"next": ">=10.2.3"` or `"next": "^10.2.3 || ^15.0.0"`.

### H-9: `styledComponents.displayName` Inverted [HIGH] [Shell]

**File:** `next.config.js`  
**Problem:** `displayName: isProd` means displayName is ON in prod (larger output) and OFF in dev (unreadable). Should be `!isProd`.

### H-10: cc-ui-client — 25+ Unsafe Browser API Accesses [HIGH] [cc-ui-client]

**Files:** `src/mmx/common/redux/selectors.js`, `src/common/redux/selectors.js`, multiple action files  
**Problem:** `localStorage`/`sessionStorage` access in selectors and actions without SSR guards.  
**Fix:** Replace all with `safeLocalStorage()`/`safeSessionStorage()` from safe-browser.js.

### H-11: orders-ui-client — `useServerOnlyEffect` Anti-Pattern [HIGH] [orders-ui-client]

**File:** `src/components/ux2/common/useServerOnlyEffect.js`  
**Problem:** Executes callback during SSR render phase. Violates React 18 rules, causes hydration mismatches.  
**Fix:** Restructure as `useClientOnlyEffect` using `useEffect` + `useRef`.

### H-12: user-ui-client — SSR Crash Risks [HIGH] [user-ui-client]

**Instance Count:** 12+ unsafe accesses across `src/sdc/redux/cardsActions.jsx`, `src/sba/redux/userActions.jsx`  
**Problem:** Direct `localStorage`/`sessionStorage` access without guards.  
**Fix:** Replace with `safeLocalStorage()`/`safeSessionStorage()`.

### H-13: lpd-ui-client — DOM Access on Module Load [HIGH] [lpd-ui-client]

**File:** `src/client/sku-page/.../sticky-left.js` (lines ~1-50)  
**Problem:** Class instantiated at module scope — `document.getElementById()`, `window.addEventListener()` at import time. SSR crashes.  
**Fix:** Lazy-initialize with `typeof window` guard.

### H-14: lpd-ui-client — 63 Direct `next/*` Imports [HIGH] [lpd-ui-client]

**Problem:** 63 files bypass `@ecuf/common` wrappers (next/dynamic, next/router, next/head, next/link). Highest count of any client. Will break independently when Next APIs change.  
**Fix:** Migrate all to `@ecuf/common` wrapper imports.

### H-15: search-ui-client — Hydration Failures [HIGH] [search-ui-client]

**Route:** `/paper/directory_paper` (likely other search routes)  
**Errors:** Hydration mismatch, entire root falls back to client rendering, `Analytics.tracking.buywidget` undefined.  
**Status:** Partially mitigated (Analytics scaffold in _app.js).  
**Remaining fix:** Move `typeof window` checks from render to `useEffect`, guard thunks.

### H-16: SBA cc-ui-client — 20+ localStorage/document in Redux [HIGH] [cc-ui-client]

**Files:** `sba/cart/redux/actions/staplesPay.js` (12+ localStorage), `sba/cart/redux/actions/form.js` (`document.createElement`), `sba/cart/redux/reducers/cart.js` (`document.getElementById`), `sba/ocp/redux/actions.js` (window.location + document)  
**Fix:** Guard all with `typeof window`/`typeof document` or use safe-browser utilities.

### H-17: SBA user-ui-client — document/window in Account Components [HIGH] [user-ui-client]

**Files:** `sba/components/account/ManageShippingLocationHome.jsx` (6+ DOM accesses), `AccountMaintenancePlusHome.jsx`, `BillingLocationList.jsx`, `ShippingLocationList.jsx`, `sba/redux/userActions.jsx` (5 localStorage calls)  
**Fix:** Guard with `typeof window`/`typeof document` or move to `useEffect`.

### H-18: SBA ars-ui-client — `window.innerWidth` in Render Path [HIGH] [ars-ui-client]

**File:** `src/sparq/sba/components/SAsubscriptionDetailsPage/SAproductTile/SAproductTile.jsx`  
**Problem:** `window.innerWidth` comparisons in render path → server has no `window.innerWidth` → different HTML → React 18 hydration error.  
**Fix:** Use CSS media queries or `useEffect` + `useState`.

### H-19: SBA orders-ui-client — 100+ `window.*` in Analytics [HIGH] [orders-ui-client]

**File:** `src/services/PTDAnalyticsService.js` (lines ~23-109)  
**Status:** Mitigated (shell scaffold). Proper fix: add `if (typeof window === 'undefined') return;` at top of each function.

---

## Part 3: RECOMMENDATIONS

> Good to have. Console warnings, tech debt, future-proofing.

### R-1: `with-base-settings.js` Silently Swallows Errors [Shell]

**File:** `src/wrappers/with-base-settings.js` (line ~82)  
**Fix:** Log errors in `getInitialProps` catch block.

### R-2: `side-effects/index.js` Mutates `node_modules` [Shell]

**File:** `build/side-effects/index.js`  
**Fix:** Use Webpack `module.rules` with `sideEffects: false` instead.

### R-3: `layout.js` — Hydration Mismatch via `typeof window` [Shell]

**File:** `src/components/layout.js` (line ~57)  
**Fix:** Use `useEffect`-based mounting detection.

### R-4: `imageRule` Double Assignment [Shell]

**File:** `next.config.js` (lines ~340-349)  
**Fix:** Remove duplicate bare assignment outside `if (imageRule)` block.

### R-5: `--openssl-legacy-provider` Likely Unnecessary [Shell]

**File:** `package.json` scripts  
**Fix:** Test removing flag. Webpack 5 uses xxhash, not MD4.

### R-6: `raw-loader` in `_document.js` [Shell]

**File:** `src/pages/_document.js` (line ~35)  
**Fix:** Replace with Webpack 5 `asset/source` type or `?raw` suffix.

### R-7: Config File Duplication [Shell]

**Fix:** Extract shared `domainServers` to separate file, import into both configs.

### R-8: `.browserslistrc` Has No Effect on JS [Shell]

SWC doesn't read `.browserslistrc`. Only affects PostCSS. Document or configure SWC targets explicitly.

### R-9: Link Alias → TestLink.js [Shell]

`@ecuf/common/src/components/link` aliased to `TestLink.js` which has P0 hooks bug + `data-testing="abc"` debug attribute. Every link in the app is affected.

### R-10: `legacyBehavior` Injected via string-replace-loader [Shell]

Blanket workaround adding `legacyBehavior prefetch={false}` to every `<NextLink>` via regex. Disables all prefetching. May double-inject.

### R-11: `sideEffects: false` in Root `package.json` [Shell]

Tells webpack entire shell has no side-effects. Risky: CSS imports, polyfills, global assignments ARE side-effects.

### R-12: staples-ui — `useLayoutEffect` SSR Warning [staples-ui]

**Source:** `staples-ui/dist/components/OffsetCarousel/OffsetCarousel.js:146`  
**Fix:** Replace with isomorphic pattern (`typeof window !== 'undefined' ? useLayoutEffect : useEffect`).

### R-13: `<title>` in `_document.js` Warning [Shell]

**File:** `src/pages/_document.js:133`  
**Status:** Accepted noise. Architecture intentionally uses `react-helmet-async` for SSR SEO.

### R-14: P3 Cleanup Items [Shell]

- `jscodeshift` in production deps → move to devDeps
- `isomorphic-loader` pinned at 3.0.0 → Electrode-era, likely unused
- `picturefill`/`lazysizes` → IE-era polyfills, no longer needed
- `es6-promise` → native in all targeted browsers
- `bluebird` alias → remove both if unused
- `redux-devtools-extension` → deprecated, use `@redux-devtools/extension`
- `react-intl` v3 → latest is v6
- `query-string` v4 → latest is v9
- `react-datepicker` 2.14.0 → latest is v6+
- `window.React = window.React` in `_document.js` → no-op
- `"test": "echo 'No tests'"` → add real tests
- Duplicate `url-loader` in deps and devDeps
- `cross-env` doubled in script `e`

### R-15: Version Drift — `dependencies` vs `spaUiClientDependencies` [Shell]

| Package | deps | spaUiClientDeps | Status |
|---------|------|-----------------|--------|
| cc-ui-client | ^1.0.73 | 1.0.74 | deps behind |
| hc-ui-client | ^1.0.4 | 1.0.3 | **deps AHEAD (conflict!)** |
| idm-ui-client | ^1.20.0 | 1.20.7 | deps behind |
| itf-ui-client | ^1.0.26 | 1.0.20 | **deps AHEAD (conflict!)** |
| lpd-ui-client | ^1.0.59 | 1.0.64 | deps behind |
| orders-ui-client | ^1.24.1 | 1.25.0 | deps behind |
| search-ui-client | ^1.0.45 | 1.0.47 | deps behind |
| user-ui-client | ^1.18.0 | 1.20.0 | deps behind |

---

## Part 4: Per-Client Reference

### `@ecuf/common` (v4.1.2) — Shared Library

| Issue | Priority |
|-------|----------|
| `link-nextjs.js`: Nested `<a>` inside `<NextLink>` (B-6) | **BLOCKER** |
| `react` pinned at `^16.13.1` — needs `^18.x` | HIGH |
| `next` peer dep `^10.2.3` — needs 15 (H-8) | HIGH |
| `react-router ^3.2.0` — Electrode-era | HIGH |
| `router/index-nextjs.js`: 3-arg `router.push` — changed in Next 13+ | HIGH |
| `dynamic-nextjs.js`: `.render.preload` may not exist in Next 15 | HIGH |
| `deferred-dynamic-loader.js`: `.defaultProps` (deprecated React 18.3+) | REC |
| `.babelrc` uses renamed `@babel/plugin-proposal-class-properties` | REC |

### `@ecuf/ars-ui-client` (v1.0.25)

| Issue | Priority |
|-------|----------|
| `react ^16.12.0` — needs `^18.x` | HIGH |
| `@ecuf/common ^3.0.2` — should be `^4.x` | REC |
| SBA: `window.innerWidth` in render path (H-18) | HIGH |
| `styled-components ^6.1.13` — already on v6 | Good |

### `@ecuf/cc-ui-client` (v1.0.74)

| Issue | Priority |
|-------|----------|
| `react ^16.13.1` — needs `^18.x` | HIGH |
| **249 files** with `.defaultProps` | HIGH |
| 25+ unsafe browser API accesses (H-10) | HIGH |
| SBA: 20+ localStorage/document in Redux (H-16) | HIGH |
| `styled-components ^5.3.6` — needs v6 | REC |
| `redux-form ^8.3.5` — class-heavy internally | REC |

### `@ecuf/hc-ui-client` (v1.0.3)

| Issue | Priority |
|-------|----------|
| `react ^16.13.1` — needs `^18.x` | HIGH |
| Direct `next/head` import in `nextjs-ClientEntry.jsx` | HIGH |
| `react-router-dom ^4.3.1` — may conflict with ecuf-common | REC |
| `@ecuf/common ^3.0.1` — needs upgrade | REC |

### `@ecuf/idm-ui-client` (v1.20.7)

| Issue | Priority |
|-------|----------|
| `react ^16.13.1` — needs `^18.x` | HIGH |
| `react-test-renderer ^16.14.0` — incompatible with React 18 | REC |
| `@ecuf/common ^3.2.0` — needs upgrade | REC |

### `@ecuf/itf-ui-client` (v1.0.20)

| Issue | Priority |
|-------|----------|
| `@ecuf/common` completely MISSING (B-9) | **BLOCKER** |
| **14 files** with direct `next/dynamic` imports | HIGH |
| `react`/`react-dom` in devDeps only — relies on hoisting | REC |

### `@ecuf/list-ui-client` (v1.1.1)

| Issue | Priority |
|-------|----------|
| `react ^16.13.1` — needs `^18.x` | HIGH |
| Missing from `transpilePackages` (H-4) | HIGH |
| 51 files with `.defaultProps` | REC |
| `styled-components ^5.3.6` — needs v6 | REC |

### `@ecuf/lpd-ui-client` (v1.0.64) — HIGHEST RISK CLIENT

| Issue | Priority |
|-------|----------|
| **63 files** with direct `next/*` imports (H-14) | **HIGH** |
| **363 files** with `.defaultProps` — largest surface | HIGH |
| DOM access on module load (H-13) | HIGH |
| `styled-components 5.3.11` pinned exact — needs v6 | HIGH |
| `react-addons-test-utils ^15.6.2` — React 15 era | HIGH |
| `@ecuf/common ^3.1.1` — needs upgrade | REC |

### `@ecuf/orders-ui-client` (v1.25.0)

| Issue | Priority |
|-------|----------|
| `react ^16.13.1` — needs `^18.x` | HIGH |
| 5 files with direct `next/*` imports | HIGH |
| **169 files** with `.defaultProps` | HIGH |
| `useServerOnlyEffect` anti-pattern (H-11) | HIGH |
| `redux-form ^7.3.0` — very old, React 18 issues | HIGH |
| SBA: 100+ `window.*` in analytics (H-19) | HIGH |

### `@ecuf/rewards-ui-client` (v1.1.19)

| Issue | Priority |
|-------|----------|
| Enzyme ^3.10.0 + enzyme-adapter-react-16 — incompatible | HIGH |
| `react-test-renderer 16.8.6` — must match React 18 | HIGH |
| `styled-components ^5.2.1` — needs v6 | REC |
| `@ecuf/common ^3.0.1` — needs upgrade | REC |

### `@ecuf/rplus-ui-client` (v1.1.10)

| Issue | Priority |
|-------|----------|
| Enzyme ^3.10.0 — incompatible with React 18 | HIGH |
| `react-test-renderer ^16.5.2` — must match React 18 | HIGH |
| `styled-components ^5.3.11` — needs v6 | REC |
| `@ecuf/common ^3.0.1` — needs upgrade | REC |

### `@ecuf/search-ui-client` (v1.0.47)

| Issue | Priority |
|-------|----------|
| **20 files** with direct `next/*` imports | HIGH |
| `@ecuf/common` in devDependencies only | HIGH |
| `next 10.0.5` pinned in devDeps — resolution conflicts | HIGH |
| Hydration failures on search pages (H-15) | HIGH |

### `@ecuf/user-ui-client` (v1.20.0)

| Issue | Priority |
|-------|----------|
| `react ^16.12.0` — needs `^18.x` | HIGH |
| **9 class component files** — 2nd highest count | HIGH |
| `redux-form ^7.4.0` — oldest version across all clients | HIGH |
| SBA: document/window in account components (H-17) | HIGH |
| `styled-components ^5.3.5` — needs v6 | REC |

---

## Part 5: Cross-Cutting Concerns

### React Version Fragmentation

| React Version | Clients |
|---------------|---------|
| **^16.x** (needs upgrade) | ars, cc, hc, idm, list, orders, user (7) |
| **^18.x** (own deps) | itf, lpd, search (3) |
| **^18.x** (peer dep) | rewards, rplus (2) |

### `.defaultProps` Deprecation — ~883 Files Total

React 18.3 warns on `.defaultProps` for function components. React 19 removes support.

| Client | Files | Priority |
|--------|-------|----------|
| lpd-ui-client | 363 | Must migrate |
| cc-ui-client | 249 | Must migrate |
| orders-ui-client | 169 | Must migrate |
| list-ui-client | 51 | Should migrate |
| hc-ui-client | 13 | Should migrate |
| rplus-ui-client | 11 | Should migrate |
| search-ui-client | 11 | Should migrate |
| rewards-ui-client | 8 | Low |
| user-ui-client | 4 | Low |
| itf-ui-client | 2 | Low |
| idm-ui-client | 1 | Low |
| ars-ui-client | 1 | Low |

### Direct `next/*` Import Violations — 107 Files Total

| Client | Files | Modules |
|--------|-------|---------|
| lpd-ui-client | 63 | next/dynamic, next/router, next/head, next/link |
| search-ui-client | 20 | next/dynamic, next/router |
| itf-ui-client | 14 | next/dynamic |
| orders-ui-client | 5 | next/dynamic, next/router |
| hc-ui-client | 1 | next/head |

### `styled-components` Version Split

| Version | Clients |
|---------|---------|
| **v6** (good) | ars |
| **v5** (needs upgrade) | cc, list, lpd, rewards, rplus, user |
| **None** | hc, idm, itf, orders, search |

### `@ecuf/common` Version Fragmentation

| Version | Clients |
|---------|---------|
| **^4.x** | cc, list, search (devDep only) |
| **^3.2.0** | idm |
| **^3.1.1** | lpd |
| **^3.0.x** | ars, hc, orders, rewards, rplus, user |
| **MISSING** | itf |

### Test Infrastructure Incompatibilities

| Issue | Clients |
|-------|---------|
| Enzyme (React 18 incompatible) | rewards, rplus |
| react-test-renderer 16.x | idm, rewards, rplus |
| react-addons-test-utils (React 15 era) | lpd |

---

## Shell Mitigations Already Applied

| Mitigation | File | What It Does |
|------------|------|-------------|
| Analytics scaffold | `src/pages/_app.js` | Pre-creates `window.Analytics.*` empty objects |
| Adobe Experience scaffold | `src/pages/_app.js` | Pre-creates `window.ae.adapter.*` no-op stubs |
| CSS modules fix | `next.config.js` | Added `workspace-modules` to MODULE_PATHS |
| pdfjs-dist fix | `next.config.js` | Changed webpack rule to `type: 'javascript/auto'` |
| transpilePackages extracted | `plugins/with-transpile.js` | Centralized ~40 packages |
| Module aliases extracted | `plugins/with-module-aliases.js` | Centralized ~40 aliases |
| `allowedDevOrigins` | `next.config.js` | Added `localhost.staples.com`, `localhost.staplesadvantage.com` |
| closeCallBack temp fix | `node_modules` | Will be lost on npm install |

---

## Shared Utility for POD Teams

**File:** `workspace-modules/ecuf-common/src/utils/safe-browser.js`

| Export | Purpose |
|--------|---------|
| `isBrowser()` | Returns `true` only in browser context |
| `isServer()` | Returns `true` only in SSR context |
| `safeLocalStorage()` | Returns localStorage or no-op mock |
| `safeSessionStorage()` | Returns sessionStorage or no-op mock |
| `safeWindow(path, fallback)` | Safe deep property access on window |

**Usage:**
```js
import { isBrowser, safeLocalStorage, safeSessionStorage, safeWindow } from '@ecuf/common/src/utils/safe-browser';
```

---

## Recommended Fix Order

1. **P0/BLOCKERS first** — TestLink hooks, prototype pollution, protected stringification, document double-scripts, Link wrapper, closeCallBack, pdfjs-dist
2. **Shell HIGH issues** — string-replace-loader upgrade, list-ui-client transpilePackages, sass/style-loader cleanup, regenerator-runtime removal, displayName inversion
3. **Coordinate UI client React 16→18 upgrades** — start with smallest (ars, hc) for validation
4. **Address `.defaultProps`** — prioritize lpd (363), cc (249), orders (169)
5. **Migrate direct `next/*` imports** — prioritize lpd (63), search (20), itf (14)
6. **Fix test infrastructure** — replace Enzyme with React Testing Library in rewards, rplus
7. **Clean up P3/REC debt** — dead dependencies, config duplication

---

*Combined from `UPGRADE-AUDIT.md` + `POD-TEAM-ISSUES.md`. Original files preserved for reference.*
