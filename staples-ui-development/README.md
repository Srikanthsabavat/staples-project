# Staples UI Library

`staples-ui` is a consumable React component library. It builds JavaScript source from `src` into `dist`, publishes direct component entry points, and includes Storybook, generated AI component docs, token output, tests, linting, and release notes as part of the library workflow.

## Install

This repo currently contains both `package-lock.json` and `yarn.lock`. Use the npm scripts below for local validation unless a release workflow specifically requires the legacy Yarn package script.

```sh
npm ci
```

If `npm ci` fails on Windows with a locked binary under `node_modules`, close any running Storybook, build, or esbuild processes and retry.

## Common Scripts

```sh
npm run storybook
npm run build-storybook
npm run lint:all
npm run test:fast -- ComponentName
npm test
npm run tokens:check
npm run deps:check
npm run build
npm pack --dry-run --cache ./node_modules/.cache/npm
npm run validate
```

Use `npm run test:fast -- ComponentName` for focused component work. Use `npm test` or `npm run validate` for coverage-producing validation.

`npm run validate` is the local all-up check. It runs lint, token checks, coverage tests, build, and dry-pack validation.

## Commit Checks

Use Node.js 20.17 or newer for commit checks. Dependency installation enables the
Husky pre-commit hook. Each commit runs the same checks as
`npm run lint:staged`: ESLint fixes staged `src/**/*.{js,jsx}` files and Stylelint
fixes staged `src/**/*.scss` files. Once lint succeeds, Jest runs once: related
tests for ordinary commits, or one fail-fast full suite when more than 80 source
files are staged. This prevents duplicate tests when lint-staged splits a large
file list for Windows command-line limits. Unfixable lint errors or failing tests
stop the commit and no later check starts. Tests run without watch mode or coverage;
files without related tests are allowed. Shared source changes can select several
component suites.

lint-staged includes automatic fixes in the commit and temporarily hides unstaged
changes in partially staged files. You can also run `npm run lint:staged` manually
after staging files. Documentation-only commits skip these checks. Full CI lint
and coverage checks remain required.

The call chain is Git -> Husky (`.husky/_/pre-commit`) -> `.husky/pre-commit`
-> `node scripts/commit-checks.js check` -> lint-staged -> ESLint/Stylelint -> one
Jest command. `npm run lint:staged` invokes the same runner manually.
On Windows the runner calls `scripts/open-commit-checks.ps1`, which opens
`scripts/watch-commit-checks.ps1` in a separate console. Viewer startup success,
failure, or the reason for skipping it is recorded in `.tmp/commit-checks.log`.

On Windows, the hook automatically opens a PowerShell progress window, including
when committing from GitKraken. The window explains the checks and streams their
output. Closing it is independent of the commit; Git does not wait for a keypress.
CI skips the window. Set `COMMIT_CHECKS_VIEWER=0` to disable automatic opening.
To open a viewer manually, run this from the repository root:

```powershell
Start-Process powershell.exe -ArgumentList '-File', './scripts/watch-commit-checks.ps1'
```

The log is created when checks first run and reset for each commit. It shows each
command, Jest results as they arrive, and elapsed-time updates every 15 seconds.
The viewer shows the latest run and waits for the overall hook result, then shows
PASSED or FAILED and prompts you to press any key to close. Passing checks lets
Git continue; it does not confirm that Git completed the commit. Add `-NoPause`
after the script path to close automatically when checks finish. Ctrl+C closes
the viewer only. A shared file such as `src/styles/svg.js` can select many related
suites and take minutes.

## Storybook

Each component should have a corresponding `*.stories.js` file that documents realistic consumer usage. Stories should be useful examples, not only internal demos.

Run Storybook locally with:

```sh
npm run storybook
```

Build the static Storybook with:

```sh
npm run build-storybook
```

When a story advertises accessibility coverage, keep its `parameters.staplesCustom.axeCore` value aligned with `src/stories/adaComplianceStatusConfig.js`.

## AI Component Docs

AI integration guidance starts in `AI_COMPONENT_GUIDE.md`. Generated per-component docs live in `ai-component-docs/` and are included in the package.

Regenerate docs after public component API, token, form integration, or import guidance changes:

```sh
npm run ai
npm run ai:check
npm run ai:test
```

## Styling And Tokens

The library uses styled-components and token exports. Prefer staples-ui tokens over raw colors, fonts, and spacing when changing components or examples.

Validate generated token files with:

```sh
npm run tokens:check
```

## Formatting

Prettier and Stylelint are configured, but broad repository formatting drift exists. Keep formatting changes scoped unless doing a dedicated formatting-only cleanup.

```sh
npm run format:check
npm run format
npm run lint:scss
```

## Testing

Jest is integrated through React Scripts. Test files use the `*.test.js` pattern.

```sh
npm run test:fast -- ComponentName
npm test
```

Accessibility tests should use the shared `axeCore` helper from `src/setupTests.js`. Name axe tests with the `axe-core:` prefix and focused accessibility behavior tests with the `ada-functional:` prefix.

Snapshot updates should be intentional and reviewed:

```sh
npm run test:updateSnapshot
```

## Release Notes

For component behavior, styling, tests, Storybook, build output, public docs, or package workflow changes, update `src/release-notes/versionData/staged.js` or the relevant release file before finishing.

Release-note summaries should be written for consumers and QA: mention the component, prop, token, state, workflow, or validation behavior they may need to regression test.

## Component API Guidance

Prefer simple, conventional prop names and avoid adding props that duplicate native React behavior.

When an icon name is known at build time, use its individual module so the consumer
only loads that SVG definition:

```jsx
import AccountIcon from 'staples-ui/dist/icons/account'

<AccountIcon size={24} color="brand" title="Account" />
```

The registry-backed `Icon`, `DoubleIcon`, and `Logo` components are deprecated because
they load complete registries. When an icon changes with UI state, import the direct
icons and render them in the existing condition.
See `dist/icons/README.md` and the Storybook **Individual Icon Import Migration** page
for direct icon and logo migration details.

The numeric icon uses `NumberIcon` from `staples-ui/dist/icons/number`; pass its
value as children. Components that retain arbitrary legacy icon-name props still
import a registry fallback, even when you pass a direct icon. See the migration
guide's bundle compatibility boundary before assessing application bundle savings.
As a reference point, a built-package production benchmark using five common icons
and one logo cut the icon-related gzip bundle from 259 kB to 26 kB: about 233 kB (90%)
smaller when fully migrated to direct imports. Shaving nearly a quarter-megabyte from
a gzip-compressed primary bundle is a meaningful reduction in first-load download,
parsing, and execution work. Exact first-load savings depend on application chunking
because icons used by shared layouts or above-the-fold components may be grouped into
a common bundle that loads on every route.

Maintainers can register a new raw icon definition without editing the manifest by
running `npm run icons:add -- <name> <definition.json>`. Add `oversize` as the final
argument for a logo. See `src/icons/README.md` for validation rules and the explicit
alias, rotation, and composite workflows.

- Use `size` for component sizing, with values such as `xs`, `sm`, `md`, `lg`, and `xl`.
- Use `variant` for style variants.
- Prefer native React handler names such as `onClick` when no additional component behavior is needed.
- Name callbacks for the action they respond to, such as `onResize` or `onDataChange`.
- For simple style props, use camel-cased CSS names such as `maxWidth` or `backgroundColor`.
