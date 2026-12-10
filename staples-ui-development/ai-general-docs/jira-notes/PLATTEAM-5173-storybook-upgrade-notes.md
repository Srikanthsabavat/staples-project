# PLATTEAM-5173 Storybook Upgrade Notes

## Upgrade Summary

- Upgraded Storybook packages from Storybook 8 to Storybook 10.5.6.
- Replaced removed Storybook 8 package imports with Storybook 9/10 package structure:
  - `@storybook/addon-actions` to `storybook/actions`
  - `@storybook/test` to `storybook/test`
  - `@storybook/blocks` to `@storybook/addon-docs/blocks`
  - `@storybook/manager-api` to `storybook/manager-api`
  - `@storybook/theming/create` to `storybook/theming/create`
- Removed Storybook packages that are no longer published or no longer needed as direct dependencies in Storybook 10:
  - `@storybook/addon-actions`
  - `@storybook/addon-essentials`
  - `@storybook/addon-links`
  - `@storybook/addon-measure`
  - `@storybook/cli`
  - `@storybook/react`
  - `@storybook/theming`
- Converted `.storybook/main.js` to `.storybook/main.mjs` because Storybook 10 requires ESM-compatible main configuration.
- Added `@storybook/preset-create-react-app` and removed the local Storybook SCSS loader rule so Sass handling follows the CRA preset.
- Removed the unused MDX story glob because the repo currently uses JavaScript story files.
- Disabled Storybook-only Webpack performance hints so known iframe bundle size noise does not obscure actionable build warnings.

## Validation

- `npm run build-storybook -- --quiet` completed successfully after the upgrade.
- `git diff --check` completed with no whitespace errors.

## Resolved Build Warnings

- Removed the `src/**/*.stories.mdx` Storybook glob warning.
- Resolved the Create React App preset warning by adding `@storybook/preset-create-react-app`.
- Removed Storybook-only Webpack asset and entrypoint size warnings by disabling performance hints for the Storybook build.
- Refreshed Browserslist data by updating `caniuse-lite` and `baseline-browser-mapping`.

## Future Work

- Periodically check Storybook 10 patch releases and keep `storybook`, `@storybook/addon-a11y`, `@storybook/addon-docs`, and `@storybook/react-webpack5` aligned on the same version.
- Review custom docs pages after any future Storybook docs-block migration. `Controls` replaced the old `PureArgsTable` usage for Swipe docs during this upgrade.
- Evaluate whether Storybook build output size can be improved with story-level lazy loading, smaller demo data, or splitting large shared assets such as `src/styles/svg.js`.

## Storybook 10 Follow-up Opportunities

### Tags

Storybook 10 supports sidebar filtering with built-in and custom tags. Use tags to make the current large Storybook easier to scan without changing the existing title hierarchy.

Current custom tag vocabulary:

- `stable`: mature component stories that represent supported component behavior.
- `a11y-reviewed`: stories whose component docs are tied to the existing axe-core tracking status.
- `needs-a11y`: stories whose component docs are tied to axe-core tracking but still need axe-core unit test coverage.
- `internal`: repo maintenance, migration, release, or developer-only stories. This tag is excluded from the sidebar by default so consumer-facing component docs stay prominent.

Component story files now use `stable` plus one of the existing axe-core status tags where applicable:

- `a11y-reviewed` for components with completed axe-core unit test coverage.
- `needs-a11y` for components tracked as needing axe-core unit test coverage.
- no a11y tag for components whose axe-core status is intentionally neutral or not applicable.

Current tag coverage:

- All Storybook story files have at least one tag.
- Component stories use `autodocs`, `stable`, and the relevant a11y status from `src/stories/adaComplianceStatusConfig.js`.
- Storybook uses project-level `tags: ['autodocs']` in `.storybook/preview.js` so component stories keep generated docs pages with prop tables and collected stories by default.
- Top-level maintenance, migration, release, and test utility stories use `!autodocs` and `internal`.
- Token, style, typography, elevation, color, and AI guide stories use `!autodocs` and `stable`.
- Keep `autodocs` on component stories so Storybook generates the component docs page with the prop table and collected stories. Without `autodocs`, Storybook shows the individual stories but does not generate the component-level docs page.

Recommended next pass:

- Keep `internal` on top-level maintenance stories such as release notes, migration docs, CLI docs, token migration docs, and test utility stories.
- Keep component story tags aligned with `src/stories/adaComplianceStatusConfig.js` when axe-core status changes.
- Do not remove `autodocs` from component-level story metadata unless the component intentionally should not have a generated docs page.
- Add `!autodocs` to non-component story metadata when adding repo docs, migration guides, or utility-only stories that should not get generated component docs pages.
- Avoid tagging experimental or incomplete component stories as `stable`; add a new `experimental` tag only when the team wants a separate filter for in-progress work.

### Autodocs

Keep Autodocs rollout component-by-component. Many current stories contain hand-authored descriptions and custom docs sections, so global tagging could create docs pages before the underlying argTypes and examples are ready.

Good first candidates are small, mature components with clear props and existing docs descriptions, such as Badge, Button, Link, Toggle, and SegmentedControls.

### Explicit Story Spies

Move callback args from implicit action matching toward explicit `fn()` spies from `storybook/test` as stories are touched. Accordion already uses this pattern and can be used as the local example. This makes callbacks easier to assert in future interaction tests.

### Accessibility Test Behavior

Use `parameters.a11y.test` to align Storybook's a11y checks with the repo's axe-core status tracking:

- `error`: mature reviewed stories where violations should fail Storybook tests.
- `todo`: known issues that should stay visible without blocking immediate work.
- `off`: stories that intentionally demonstrate unsupported or non-accessible patterns.

Start with component-level settings on mature stories rather than enabling failures globally.
