# PLATTEAM-5096 Component Library Modernization Todo

Jira: [PLATTEAM-5096](https://jiraent.staples.com/browse/PLATTEAM-5096)

Purpose: track the useful front-end repo standardization ideas that apply to `staples-ui` as a consumable React component library. This is not a Tier-A application compliance checklist. Work one item at a time, validate after each item, and commit only green changes.

## Repo Snapshot

- Repo: `staples-ui`
- Current package shape: JavaScript React component library, Babel build to `dist`
- Existing baseline signals: `package-lock.json`, `.prettierrc`, `eslint.config.js`, `sonar-project.properties`, `stylelint.config.js`, `.husky/`, `yarn.lock`
- Follow-up decision: confirm whether this repo should remain npm-first, yarn-first, or support both before changing install/lockfile workflow.

## Grounding And Scope

- [x] Generate or refresh `.github/copilot-instructions.md` for this repo: defer because no `.github` guidance path currently exists and `AGENTS.md` plus `ai-general-docs/` are the active local instructions.
- [x] Capture a current repo context snapshot after the next meaningful `package.json` change.
- [x] Identify which existing scripts are consumer-library critical: build, test, lint, Storybook, tokens, release notes, and package validation.
- [x] Confirm whether this repo has any active package workspace or Lerna-style structure before considering structural changes.
- [x] Define the authoritative local validation command for this repo: `npm run validate`.

## Dependency And Install Health

- [x] Package lock: confirm `package-lock.json` is current, committed, and compatible with `npm ci --dry-run --ignore-scripts`; full `npm ci` is locally blocked by locked `node_modules/@esbuild/win32-x64/esbuild.exe` processes.
- [x] Lockfile policy: keeping both `package-lock.json` and `yarn.lock` is current repo reality; defer choosing a single package manager because README and legacy scripts still reference Yarn while validation now uses npm.
- [x] Dependency hygiene: add or confirm a `deps:check` script that reports package-lock dependency tree health without requiring a clean `node_modules` install.
- [x] Dependency hygiene: run the report and classify current findings before removing or adding anything: missing transitive peers from `@ecuf/common`/Storybook TypeScript tooling, invalid `eslint-plugin-react-hooks` range under Airbnb config, and invalid `postcss` range under `postcss-scss`.
- [x] Peer dependency health: confirm public peer dependencies are intentional for consumers, but note `formik`, `react`, and `react-dom` are also direct dependencies and should be reviewed before changing because that may affect bundled/consumer resolution.
- [x] Package contents: run a dry-pack check and verify `files` excludes tests, stories, release-note internals, and generated noise.

## Linting And Formatting

- [x] Formatting baseline: confirm Prettier configuration is present and appropriate for this repo.
- [x] Formatting baseline: introduce Prettier as an audit/manual cleanup command only; defer broad formatting to smaller formatting-only changes before making `format:check` a validation gate.
- [x] Formatting baseline: confirm Stylelint configuration and script coverage for SCSS/CSS.
- [x] Script contract: add or confirm `format` and `format:check`.
- [x] Script contract: add or confirm `lint`, `lint:fix`, `lint:scss`, `lint:scss:fix`, `lint:all`, and `lint:all:fix`.
- [x] ESLint flat config: review current `eslint.config.js` and preserve repo-specific rules.
- [x] ESLint flat config: ensure file-type globals cover Node scripts, Jest tests/mocks, Storybook, and React JSX.
- [x] Warning cleanup: reduce existing JS lint output to zero warnings without broad component refactors.

## Build And Validation

- [x] Build gate: confirm `npm run build` produces only intended distributable output.
- [x] Parse-check or compile gate: use the Babel build as the compile/parse signal for now; do not add a separate parse-check unless build stops catching syntax errors quickly enough.
- [x] Validate script: add or confirm `npm run validate` runs the right library gates in order, such as lint, SCSS lint, tests, tokens checks, build, and package dry-run.
- [x] Generated output: confirm `dist/`, coverage, Storybook static output, reports, and temporary files stay ignored or excluded from publish as appropriate.

## Tests And Coverage

- [x] Jest standardization: keep the current Create React App-supported Jest config in `package.json` for now; defer a dedicated Jest config file until the repo moves away from `react-scripts` or confirms custom config loading.
- [x] Jest standardization: confirm setup files, coverage reporters, and current test layout are intentional; `src/setupTests.js` owns `jest-dom`, axe-core, scroll/matchMedia, and ResizeObserver test environment helpers.
- [x] Script contract: add an explicit `test:coverage` script matching the current `npm test` coverage run so coverage intent is discoverable.
- [x] Coverage gate: reviewed current coverage behavior; keep coverage reporting focused on component-library source and defer global thresholds until the team agrees on realistic baselines.
- [x] ADA testing: preserve existing axe-core and `ada-functional:` expectations from `ai-general-docs/axe-core-testing.md` for component changes.
- [x] Warning hygiene: keep `test:warnings` and `test:warnings:update` as the warning baseline workflow and continue avoiding normalized noisy tests.

## Storybook And Consumer Docs

- [x] README: refresh install, peer dependency, local development, build, test, Storybook, and publish guidance.
- [x] Storybook: confirm component stories remain accurate consumer examples, not only internal demos; Storybook indexes 73 component stories through `.storybook/main.js` and shared preview metadata.
- [x] AI component docs: confirm generated docs workflow remains aligned with the current component API surface.
- [x] Release notes: keep release-note requirements clear for component behavior, styling, tests, Storybook, build, and documentation changes.
- [x] Contributor guidance: refresh `.github/copilot-instructions.md` or repo instructions only where they help maintainers work consistently; deferred because active guidance lives in `AGENTS.md` and `ai-general-docs/`.

## CI, Hooks, And Quality Gates

- [x] SonarQube: confirm `sonar-project.properties` uses the repo-specific key/name and `coverage/lcov.info`.
- [x] Commit messages: reviewed repo guidance and hooks; do not add Conventional Commit requirements without team release-workflow agreement.
- [x] Husky hooks: confirm local hooks are currently passive; `pre-commit` only contains a commented lint command and no active top-level `pre-push` hook exists.
- [x] CI parity: add a local `validate` script that maps the observable library gates; Jenkins delegates to the shared dynamic pipeline.

## Formatter And Lint Rule Rollout

Purpose: keep formatter and lint rule changes reviewable by accepting or rejecting them one at a time. Prefer a tiny config diff plus a tiny representative source diff before applying any rule broadly.

### Current Accepted Config

- [x] Current Prettier contract: keep `semi: false`, `singleQuote: true`, `trailingComma: es5`, `tabWidth: 2`, `printWidth: 20000`, and the existing `*.styles.js` `printWidth` override aligned to `20000`.
- [x] Current ESLint contract: keep repo-specific React JSX prop layout rules, import checks/order warnings, React Hooks checks, explicit JS globals, and whitespace rules.
- [x] Rule compatibility: load `eslint-config-prettier`, but layer repo-specific ESLint rules after it so local rules can intentionally supersede generic Prettier conflict handling.
- [x] JSX props: preserve one prop per line with Prettier `singleAttributePerLine: true` plus ESLint `react/jsx-max-props-per-line`.
- [x] Story/docs JSX first prop: require props to start on a new line in story and docs files, even when there is only one prop; apply this with ESLint after Prettier because Prettier collapses single-prop tags.
- [x] Story/docs JSX children: require JSX children and closing tags to be on their own lines in story and docs files; apply with ESLint after Prettier because Prettier collapses simple literal children.
- [x] Single-argument arrow functions: require `(item) => item` with Prettier `arrowParens: always` so arrow functions use one consistent parameter shape.

### Candidate Formatting Changes To Split

- [x] Numeric CSS values: evaluated Prettier's `.6` to `0.6` normalization and rejected it for this repo because it does not change browser behavior, conflicts with local typing preference, and can cause styled-components snapshot churn.
- [x] Trailing commas: enforce and apply separately because this is useful diff hygiene when adding the next object prop, array item, import, or function argument. Current Prettier config already has `trailingComma: es5`; ESLint now enforces the same shape for human-maintained LF JS/JSX and normalized deferred files while generated token/SVG data remains deferred.
- [x] Semicolon removal: enforce and apply separately for human-maintained LF JS/JSX and normalized deferred files because current Prettier config already prefers no semicolons. This is cosmetic churn, so keep it isolated from other formatting rules.
- [x] Quote normalization: enforce and apply separately for human-maintained LF JS/JSX and normalized deferred files because current Prettier config already prefers single quotes. This is mostly cosmetic churn, so keep it isolated from other formatting rules.
- [x] Bracket spacing: enforce and apply separately for human-maintained LF JS/JSX and normalized deferred files because current Prettier config already prefers `{ value }` spacing.
- [x] Script JS simple formatting: include `scripts/**/*.js` in the accepted simple formatter rules so semis, quotes, trailing commas, and object spacing stay aligned outside `src`.
- [x] Root JS simple formatting: include repo-root `*.js` config/fixture files in the accepted simple formatter rules; keep intentional fixture lint errors out of validation expectations.
- [x] Storybook config simple formatting: include `.storybook/**/*.js` in the accepted simple formatter rules while keeping Storybook config files out of the story/docs JSX layout override.
- [x] Root JS file placement: keep tool-discovered configs at the repo root, move the Husky postinstall helper to `scripts/`, and move token migration fixtures to `scripts/tokens/fixtures/`.
- [x] Remaining JS scope audit: confirmed all tracked JS paths are covered by root `*.js`, `.storybook/**/*.js`, `src/**/*.js(x)`, or `scripts/**/*.js`.
- [x] Object, array, and function-call wrapping: evaluated as a broad automatic rule and rejected because Prettier cannot isolate this from JSX expression wrapping and incidental whitespace churn; keep this as manual, focused formatting only when a touched file benefits.
- [x] Function parameter wrapping: evaluated as a broad automatic rule and rejected because Prettier cannot isolate long signatures from arrow-paren, expression, object, and call wrapping churn; keep this as manual, focused formatting only when a touched signature is hard to scan.
- [x] Arrow expression wrapping: evaluated Prettier's parenthesized ternary/interpolation wrapping in styled-components files and rejected it as an automatic rule because readability is case-specific and it is not cleanly separable from other unwanted formatting churn.
- [x] Template literal wrapping: evaluated Prettier's multiline formatting for helper calls such as `mixinBreakpoint(...)` and rejected it as an automatic rule because short helper calls often read better in the existing style.
- [x] Long condition readability: do not rely on Prettier alone; prefer manual extraction to named booleans when a multiline `if` becomes hard to read.
- [x] JSX child/text wrapping: avoid automatic wrapping by using the repo's intentionally wide Prettier `printWidth`; keep any manual JSX text wrapping as touched-file review only.
- [x] SCSS formatting: evaluated separately from JS/JSX and rejected as a broad automatic rewrite because shared legacy ele-ui/reset styles and `staplesui.scss` need focused review; keep Stylelint as the SCSS lint gate and use Prettier only for touched/new component SCSS modules.
- [x] JSX/text whitespace snapshots: do not treat as generic formatting; review file by file only when the rendered text or snapshot impact matters to consumers.
- [x] End-of-file newlines and trailing whitespace: safe to clean opportunistically because `git diff --check` and ESLint already enforce this class of issue.
- [x] Formatting rollout plan: split any accepted broad formatting into focused PRs by rule or small component group, then update snapshots only where the rendered output difference is understood.

### Rule Decision Matrix

| Rule or formatter behavior | Example diff | Review risk | Preferred decision path | Fast validation |
| --- | --- | --- | --- | --- |
| JSX props one per line | `<Button a b />` to multiline props | Low; matches repo preference | Keep in config, avoid broad source churn unless needed | `npm run lint:all` |
| Story/docs JSX first prop newline | `<Story {...args}>` to multiline first prop | Low behavior risk, medium docs/story churn | Accept for story/docs files only via ESLint; run ESLint fixes after Prettier | `npm run lint` |
| Story/docs JSX child newline | `<a>4.5</a>` to multiline child and closing tag | Low behavior risk, medium docs/story churn | Accept for story/docs files only via ESLint; run ESLint fixes after Prettier | `npm run lint` |
| Single-argument arrow parens | `item => item` to `(item) => item` | Medium churn, low behavior risk | Accept `arrowParens: always`; apply in focused formatting slices | `npm run lint:all` |
| Trailing commas | Add comma after final multiline object/array/import/function item | Low behavior risk, useful future diff reduction | Accepted for human-maintained LF JS/JSX and normalized deferred files; defer generated token/SVG data | `npm run lint` plus focused tests only if snapshots change |
| Semicolon removal | `const value = true;` to `const value = true` | Low behavior risk, high cosmetic churn | Accepted as its own rule-only PR for human-maintained LF JS/JSX | `npm run lint` |
| Quote normalization | `"value"` to `'value'` | Low behavior risk, medium cosmetic churn | Accepted as its own rule-only PR for human-maintained LF JS/JSX | `npm run lint` |
| Bracket spacing | `{value}` to `{ value }` | Low behavior risk, medium cosmetic churn | Accepted as its own rule-only PR for human-maintained LF JS/JSX | `npm run lint` |
| Object/array/call wrapping | Compact literals or calls split over multiple lines | Medium readability risk | Reject as a generic lint rule; apply manually in focused touched files only when readability improves | `npm run lint` plus focused tests if touched |
| Function parameter wrapping | Long signature split over multiple lines | Low behavior risk, medium readability risk | Reject as a generic lint rule; apply manually in touched files only when the signature is hard to scan | `npm run lint` |
| Numeric CSS leading zero | `opacity: .6` to `opacity: 0.6` | Low visual risk, medium snapshot churn for styled-components | Reject as an enforced rule; keep existing `.x` style acceptable | Focused `npm run test:fast -- ComponentName` if revisited |
| Styled-components interpolation wrapping | `${props => condition ? a : b}` to parenthesized multiline expression | Medium readability risk because some cases get noisier | Reject as an automatic rule; use manual extraction/wrapping where it improves readability | `npm run lint:all` plus focused tests if touched |
| Helper/template wrapping | `mixinBreakpoint('sm', \`...\`)` split across lines | Medium readability risk in CSS-in-JS | Reject as an automatic rule; preserve short helper calls unless a touched file benefits from wrapping | Focused `npm run test:fast -- ComponentName` if touched |
| Long conditional wrapping | Nested `if (...)` wrapping changes only | Medium; formatter cannot infer intent | Prefer manual named booleans instead of a broad rule | Focused component test if behavior-adjacent |
| JSX/text whitespace | Wrapped JSX text or inline strings | High if visible text or accessible names change | Avoid automatic wrapping through the wide Prettier `printWidth`; review any manual JSX text wrapping file by file | Focused snapshot tests |
| SCSS whitespace/wrapping | Selector/property/value wrapping changes | Medium visual-review risk | Reject broad shared-style rewrites; keep Stylelint authoritative and apply Prettier only to touched/new component SCSS modules | `npm run lint:scss` |
| EOF/trailing whitespace | Missing final newline, trailing spaces | Low | Safe opportunistic cleanup | `git diff --check` |

### Suggested PR Order

- [x] PR 1: formatting tool contract only: scripts, `.prettierrc`, `.prettierignore`, ESLint compatibility layering, and todo/docs. Fast checks passed with `npm run lint`, `npm run lint:scss`, `npm run tokens:check`, and `git diff --check`.
- [x] PR 2: JSX prop layout only if needed after config adoption. Resolved with config only because Prettier `singleAttributePerLine: true` and ESLint `react/jsx-max-props-per-line` now agree; no source churn needed.
- [x] PR 3: single-argument arrow function decision updated to `arrowParens: always`; apply source churn in focused formatting slices rather than broad repo rewrites.
- [x] PR 4: numeric CSS leading-zero normalization only. Evaluated and reverted; do not enforce because the change is cosmetic, creates snapshot churn, and conflicts with local style preference.
- [x] PR 5: styled-components interpolation/template wrapping only. Evaluated and rejected as an automatic formatting slice because it is readability-subjective and cannot be applied with Prettier without also pulling in other formatting behaviors the repo does not want.
- [x] PR 6: manual readability cleanups, such as extracting long conditions to named booleans, only when touching those components for functional or lint reasons. Applied to Accordion keyboard handling only.
- [x] PR 7: trailing commas only. Applied with ESLint `comma-dangle` aligned to Prettier `trailingComma: es5`; generated token/SVG data and CRLF files were excluded from the first pass to avoid generated-file and line-ending churn.
- [x] PR 7 follow-up: normalized human-maintained deferred CRLF files to LF and applied accepted formatter lint rules there; keep generated token/SVG data deferred from formatter lint fixes.
- [x] PR 8a: semicolon removal only. Applied with ESLint `semi` aligned to Prettier `semi: false`; generated token/SVG data remains excluded.
- [x] PR 8b: quote normalization only. Applied with ESLint `quotes` aligned to Prettier `singleQuote: true`; generated token/SVG data remains excluded.
- [x] PR 8c: bracket-spacing cleanup only. Applied with ESLint `object-curly-spacing` aligned to Prettier `bracketSpacing: true`; generated token/SVG data remains excluded.
- [x] PR 9: object/array/function wrapping only. Evaluated with an Icon component sample and rejected as a generic rule because Prettier mixed the slice with JSX expression wrapping and whitespace churn; keep future changes manual and focused.
- [x] PR 9 follow-up: function parameter wrapping only. Evaluated with a DatePicker utility sample and rejected as a generic rule because Prettier mixed the slice with arrow-paren, expression, object, and call wrapping churn; keep future changes manual and focused.
- [x] PR 10: SCSS formatting only. Evaluated component SCSS modules and shared SCSS samples; component modules already pass Prettier, while shared legacy styles would create quote and value-wrapping churn, so keep broad SCSS formatting out of linting.
- [x] PR 11: JSX child/text wrapping only. Evaluated simple StickyContainer, Grid, and QuantityBadge story prose samples, then set Prettier `printWidth` to `20000` so automatic JSX text wrapping is avoided by default.

## Fast Validation Preference

- [x] Use `npm run lint:all`, `npm run tokens:check`, focused `npm run test:fast -- ComponentName`, and `git diff --check` while iterating.
- [x] Keep `npm run validate` available as the full confidence gate, but reserve it for late PR readiness, release prep, or when a change touches shared build/package behavior.

## Out Of Scope Unless Separately Approved

- [x] Tier-A application compliance work: confirmed out of scope for this component-library pass.
- [x] Locust smoke/perf harnesses for HTTP apps: confirmed out of scope for this component-library pass.
- [x] Lerna exit or package workspace restructuring: confirmed out of scope because no active workspace/Lerna structure was found.
- [x] Jasmine to Jest migration: confirmed out of scope because no legacy Jasmine migration need was found.
- [x] JS to TS migration: confirmed out of scope unless separately approved.
- [x] App route, cold-start, or server health metrics: confirmed out of scope for this component-library pass.

## Validation Checklist

- [x] `npm ci --dry-run --ignore-scripts --cache ./node_modules/.cache/npm`
- [ ] Full `npm ci` (locally blocked by locked `node_modules/@esbuild/win32-x64/esbuild.exe`; defer because it would rebuild local `node_modules`)
- [ ] `npm run deps:check` (refreshed; still reports known dependency tree health issues, so keep advisory)
- [x] `npm run lint`
- [x] `npm run lint:scss`
- [x] `npm run lint:all`
- [ ] `npm run format:check` (refreshed; broad repo formatting drift remains at 501 files, so keep advisory until formatting is split into focused PRs)
- [x] `npm run test:coverage` (covered by the same coverage command through `npm test` and `npm run validate`)
- [x] `npm test`
- [x] `npm run tokens:check`
- [x] `npm run build`
- [x] `npm pack --dry-run`
- [x] `npm run validate`
- [x] Confirm Husky pre-commit hook behavior.
- [x] Confirm Husky pre-push hook behavior.

## Working Notes

- User workflow preference: do not stage files unless explicitly asked. The user uses the staged/index view for review.
- Final status: applicable PLATTEAM-5096 component-library modernization items are complete. Remaining open validation entries are known dependency/install blockers plus deferred broad formatting cleanup.
- Remaining blockers/deferred work: `npm ci --dry-run --ignore-scripts --cache ./node_modules/.cache/npm` passes, but full `npm ci` is blocked by locked Windows `esbuild.exe` processes; refreshed `npm run deps:check` intentionally reports dependency tree issues to resolve separately; refreshed `npm run format:check` reports 501 existing formatting-drift files and remains advisory until formatting cleanup is split into focused PRs.
- Dependency-health findings to resolve separately: `@ecuf/common` reports missing `next`, `react-intl-redux` reports missing `react-intl`, Storybook/webpack TypeScript tooling reports missing `typescript`, Airbnb config reports invalid `eslint-plugin-react-hooks@5.2.0`, and `postcss-scss` reports invalid hoisted `postcss@8.4.24`.
- Suggested follow-ups: choose npm/yarn lockfile policy and resolve dependency tree health findings.
- Grounding snapshot: `staples-ui` is a single-package JavaScript React component library on `development`, version `1.99.0-beta.12`, with Babel output to `dist`, direct package files configured in `package.json`, no `workspaces`, no `packageManager`, no `engines`, and no Lerna/workspace config files found.
- Consumer-library critical scripts: `build`, `test`, `test:coverage`, `test:fast`, `lint`, `lint:scss`, `lint:all`, `format:check`, `tokens:check`, `deps:check`, `storybook`, `build-storybook`, `package`, and `validate`.
- Iteration preference: use fast validation while deciding formatter/linter rules; save `npm run validate` for final PR confidence or version publish readiness because it is intentionally slow.
- PR 1 validation note: `npm run lint` and `npm run lint:scss` passed separately; `npm run lint:all` reached both lint steps but the shell wrapper timed out before returning, so use the separate commands as the current fast signal.
- PR 2 and PR 3 validation note: verified `.prettierrc` and ESLint config agree on JSX prop layout, and `.prettierrc` now requires single-argument arrows with `arrowParens: always`.
- PR 4 decision note: a numeric-leading-zero slice was tested and then reverted. Keep generated token files and SVG path data untouched, and allow existing `.x` CSS values unless a future team standard explicitly requires leading zeroes.
- PR 5 decision note: do not run broad Prettier rewrites over styled-components just to wrap interpolations or helper calls. Prefer manual edits for cases where a specific interpolation, ternary, or helper call is hard to read.
- PR 6 implementation note: extracted Accordion keyboard handling into `eventKey`, `isSpaceOpeningClosedPanel`, and `isEnterKey` to make the condition readable without changing behavior; no release note because there is no consumer-visible change.
- Release-note principle: write entries from the consumer's perspective. Include API, behavior, styling, docs, package, build, or migration impacts consumers would care about; skip purely internal readability-only edits.
- Scope boundary: prefer improving the consumable component-library contract, docs, Storybook examples, package contents, release notes, tokens, tests, and validation scripts; leave app runtime, route health, HTTP smoke/perf, and Tier-A-only controls out unless separately approved.
- Treat dependency-health output as advisory until every removal is proven by source and config searches.
- Formatting baseline is configured but not applied repo-wide in this PR. Prettier now requires parenthesized single-argument arrow functions and one JSX prop per line, generated token files are ignored so `tokens:check` remains authoritative, and repo-specific ESLint rules are layered after Prettier compatibility so explicit local rules can supersede generic Prettier conflict handling.
- Formatting rollout preference: make one rule/slice change at a time, avoid broad Prettier rewrites, and prefer fast validation while iterating.
- Trailing-comma rollout note: accepted as useful diff hygiene; generated token/SVG data remains deferred from formatter lint fixes to avoid generated-file and asset churn.
- CRLF rollout note: tracked text files were normalized to LF across human-maintained source, docs, scripts, SCSS, and ErrorPage SVG image components; generated token/SVG data remains deferred from formatter lint fixes.
- Line-ending guardrail note: `.editorconfig` already asks editors to write LF, and `.gitattributes` now asks Git to normalize text files to LF while treating common image/font assets as binary.
- Generated-output guardrail note: AI docs and token generation writers now normalize CRLF to LF before writing generated files.
- Preserve existing build, Storybook, token, migration, and release-note workflows while tightening the component-library quality contract.
- Release-note entries were added for the package/script, component API, Storybook helper, README, and generated AI docs changes completed under this ticket.
