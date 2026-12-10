# base.md

# Before we begin review:
- pre-start-checklist.md

# Core Engineering Principles

All changes in this repository should consider the following areas before implementation.

## Accessibility (ADA / WCAG)

Accessibility is a core requirement.

Changes should:

* preserve keyboard accessibility
* preserve screen reader compatibility
* preserve semantic HTML structure
* preserve focus management behavior
* preserve ARIA relationships and announcements
* support WCAG-compliant interactions
* avoid accessibility regressions during refactors

Interactive components should support:

* keyboard navigation
* visible focus states
* accessible naming
* proper roles and semantics

Accessibility test naming:

* name axe-core semantic tests with `axe-core: ComponentName`
* name focused accessibility behavior tests with `ada-functional: behavior under test`

Storybook Status uses unit-test names to categorize component coverage. When adding or updating component tests, prefer these prefixes when they fit the assertion:

* `functional: behavior under test` for user interactions, callbacks, state changes, and rendered behavior
* `style: visual rule under test` for visual variants, themes, layout, icons, CSS, or token-backed styling
* `snapshot: render state under test` for snapshot coverage
* `axe-core: component or behavior under test` for axe-core accessibility checks
* `ada-functional: behavior under test` for keyboard, focus, ARIA, role, label, screen-reader, or semantic behavior tests

---

## Mobile and Responsive Support

Changes should:

* support responsive layouts
* work across supported breakpoints
* avoid introducing overflow or layout regressions
* support touch interactions where applicable
* preserve usability on smaller screens

---

## Performance

Changes should:

* avoid unnecessary rerenders
* avoid unnecessary bundle size increases
* avoid excessive runtime styling costs
* avoid unnecessary DOM complexity
* prefer scalable rendering patterns
* preserve SSR compatibility where applicable

Large architectural changes should consider:

* lazy loading
* code splitting
* caching
* rendering performance

---

## Scalability and Maintainability

Code should:

* follow existing repository patterns
* avoid duplication
* prefer reusable solutions
* remain readable and maintainable
* avoid overengineering
* support long-term scalability

Prefer extending existing systems over creating parallel systems.

---

## Backwards Compatibility

Unless explicitly instructed otherwise:

* preserve public APIs
* preserve prop behavior
* preserve existing integrations
* preserve existing CSS contract behavior
* preserve existing runtime behavior

Avoid introducing breaking changes unnecessarily.

---

## Analytics and Tracking

Do not remove or unintentionally break:

* analytics events
* tracking hooks
* instrumentation
* telemetry
* monitoring integrations

Behavioral tracking may be business critical.

---

## Testing

Changes should remain testable.

When appropriate:

* preserve existing tests
* add or update unit tests
* preserve accessibility test coverage
* avoid introducing nondeterministic behavior
* avoid unnecessary snapshot churn
* do not use `curl` to test or diagnose page issues; use browser-based inspection or the relevant automated page tests instead

Components should remain test-friendly.

When reducing Jest or React warning output, review:

- test-warning-cleanup.md

---

## Styling and Design Systems

Prefer:

* design tokens
* shared theme values
* shared utilities
* existing component patterns

Avoid:

* hardcoded design values
* duplicate styling systems
* inconsistent naming patterns

---

## Refactoring Expectations

Refactors should:

* preserve functionality
* preserve accessibility behavior
* preserve analytics behavior
* preserve edge case handling
* minimize unnecessary diffs

Do not remove logic unless explicitly instructed.

---

## Documentation

Before writing or revising release notes, Storybook copy, migration guides, README content, publish emails, or other consumer-facing documentation, review [Writing voice](./writing-voice.md).

Before making major changes:

* review related markdown documentation
* review migration documentation
* review architectural guidance
* review component usage patterns

Before authoring or revising a Storybook migration, rollout, or integration-documentation story, review [Storybook migration documentation](./storybook-migration-documentation.md). It covers audience layering, Figma-led review, test-versus-production behavior, tracker priority guidance, and completion checks.

Additional repository-specific guidance may exist in:

* migration documents
* architecture documents
* component-specific documentation
* styling documentation

---

## Preferred Development Approach

1. Understand the existing implementation first.
2. Make the smallest safe change possible.
3. Preserve behavior unless intentionally changing it.
4. Avoid assumptions.
5. Keep changes incremental and reviewable.

## Local Working Files

Keep transient command output, logs captured for local inspection, Storybook scratch output, and other temporary agent files in `.tmp/`. Do not write root-level `.tmp-*.txt` files.

Keep Jira-specific task plans, ticket notes, and follow-up markdown files in `ai-general-docs/jira-notes/`. Do not add new `PLATTEAM-*.md` files to the repository root.

## Git Commit Permission

Do not create commits unless the developer explicitly asks for a commit in the current conversation. Preparing a publish, cleaning tracked files, moving notes, or staging related paths does not imply permission to commit. When work is ready, report the changed files and validation status so the developer can choose when to commit.

## When making changes to a component review:

- versioning-and-change-management.md

## Release Notes Requirement

When modifying application code, component behavior, styling, tests, build output, or public documentation, treat the version data files as part of the required change set.

Before finishing the task:

1. Review `ai-general-docs/versioning-and-change-management.md`.
2. Check whether the change needs a version data entry.
3. Add the entry using the Jira ticket from the branch or developer confirmation.
4. Verify `developer` and `requestor` attribution from the current developer, `git config user.name`, relevant commit authors, branch context, or explicit developer confirmation before writing the entry.
5. If the release target is unclear, add the entry to `stagedVersionData` in `src/release-notes/versionData/staged.js`.
6. If no entry is needed, state why in the final response.

Keep each Jira ticket in a separate changelog entry. Do not combine different Jira tickets into one release-note entry, even when they affect the same component or workflow.

Do not leave component or functionality changes without either a version entry or an explicit reason that one was not added.

## Component and Storybook Follow-ups

The canonical repository todo list for component and Storybook observations is `.component.todo.md`. Add user-requested follow-ups there immediately, under an appropriate component or feature heading, using unchecked task-list entries. Preserve existing notes and do not substitute a chat-only confirmation or create a parallel todo file.

If a task changes both component implementation and tests, add release-note coverage for both scopes as appropriate. A `components.test.id` or `components.build.id` entry is not a substitute for component-specific entries when component source files changed.

Do not add new work to a `releaseTypes.final` release object unless the task is correcting that already-published release note.

## Publish Preparation Notes

When converting staged changes into a beta publish from `development`, use a prerelease version in the relevant `src/release-notes/versionData/releases/` file and package metadata, such as `1.96.0-beta.0`. Additional beta publishes of the same base version should increment the suffix.

For a final publish, promote the beta entry by removing the `-beta.x` suffix and setting both `type` and `released` to `releaseTypes.final`. Before finalizing, verify `releaseDate` against the matching version row in `src/stories/Schedule.stories.js` and use **Final publish**. Do not derive the date from the beta publish or the **included in Ecomm release** column. Correct stale beta dates before finalizing, and preserve the validated beta change entries unless a release-note correction is needed.

Alpha publishes can be prepared from non-`development` branches with an `-alpha.x` prerelease version. Include only the branch scope in the alpha notes.

## Storybook Routes

For Storybook hook-order errors, review [Storybook troubleshooting](./storybook-troubleshooting.md). It covers React demo boundaries, Storybook preview hooks, and browser verification.

Use `src/stories/storybookRoutes.js` for Storybook page links and deployed Storybook domains. Do not hardcode Storybook story path strings in Storybook runtime code, tracker data, or JSON data; add route key constants and path constants in `storybookRoutes.js`, store the route key, and resolve it through the shared route helper instead. Storybook CSF `title` values must stay string literals so Storybook can index files; when a title changes, update the matching route constants in the same change. Paste-ready email HTML can contain absolute links, but rebuild those links from the shared route constants when preparing the email.

### Authored Storybook Page Structure

For authored overview, guide, reference, and utility pages, create a single flat story in its sidebar parent unless the developer specifically requests generated docs or a nested group. Set the default export `title` to the parent label, disable generated docs with `tags: ['!autodocs']`, and name the exported story after the page. For example, `title: 'Utilities'` and `export const Themes` renders `Utilities → Themes` as one selectable story. Do not use a nested title such as `Utilities/Themes` or enable Autodocs for these pages, because that produces a group containing separate Docs and story entries.

## ADA Compliance Status

Write the Storybook ADA compliance status page for consumers who are deciding whether a component has enough accessibility coverage for adoption or regression planning. Do not describe implementation details such as config file names or boolean meanings in the rendered story copy.

For maintainers, use `src/stories/adaComplianceStatusConfig.js` as the source of truth for component ADA status page metadata, Storybook route keys, and `parameters.staplesCustom.axeCore` values. Component stories should import `adaComplianceAxeCoreStatus` from that config instead of hardcoding coverage values.

Keep measured test counts in `src/stories/adaComplianceStatusData.js`. In the shared config only, use `true` for meaningful axe-core unit coverage, `false` for queued coverage, `null` for not-applicable components, and leave the config value `undefined` only when a component has not been classified.

## Migration Status Tracker Log Pulls

Manual Splunk exports for the Storybook migration status tracker belong in the local `logs/` folder. Do not commit these exports.

Use the Storybook tracker's new status updates Splunk search link to pull status updates from `/cc/api/log`. The search must use the configured `statusApi.splunkIndexes` values from `src/stories/migrationStatusData.json`; do not replace them with a broad wildcard index. Export rows with `statusUpdateJson` when possible because that field is the easiest source to apply back into the tracker data. Save parsed refresh exports as `status-updates.csv`; save raw debug exports as `raw.csv`. The readable timestamp columns are for review only; keep the original `updatedAt` values when applying status data.

The parsed Splunk search supports direct app-log payloads under `metadata`, frontend log rows under `body.metadata`, and duplicate request logs under `requestBody.metadata`. Dedupe by `projectId`, `migration`, `status`, and `updatedAt` before exporting refresh rows.

Tracker edits are cached locally before the `/cc/api/log` request completes. A locally visible pending edit only proves the browser recorded the attempted update; Splunk will only show it after the API request succeeds.

Open the Storybook tracker's Splunk links with the generated URL `earliest` value from `statusApi.splunkEarliest`; keep that value as epoch seconds so Splunk parses it reliably. Narrow the Splunk time picker manually when needed. Do not put the ISO `statusApi.lastPulledAt` value into the SPL search's `earliest`. For normal refreshes, apply `lastPulledAt` after `spath` extracts `updatedAt` so the query shows only unprocessed status updates. Keep the raw status logs link for verification when parsed rows do not appear.

When testing query changes before a Storybook publish, paste the locally generated SPL into Splunk manually. The QE1 Storybook buttons keep using the last deployed query until the updated Storybook build is published.

When refreshing `src/stories/migrationStatusData.json`:

1. Read every local export in `logs/`.
2. Parse `statusUpdateJson`, `requestBody.metadata`, or `body.metadata`.
3. Keep only the newest `updatedAt` for each `projectId` and `migration`.
4. Match `projectId` to the repository `id` or `repo` value.
5. Update that repository's migration status and set `statusApi.lastPulledAt` to the newest `updatedAt` included in the refresh.

## Styling Migration Decision Check

When migrating styled-components usage, use `ai-migration-docs/migrate-styled-components.md` as the source of truth before editing.

Prefer migrations that:

* keep React responsible for state and variant selection
* move visual rules into SCSS/CSS
* use `data-*` attributes for finite variants and states
* use CSS variables for truly dynamic runtime values
* preserve the public API and DOM semantics unless the task explicitly changes them
* keep legacy escape hatches such as `customCSS` working through a tested, scoped compatibility path

Avoid migrations that:

* replace styled-components with broad inline style objects
* use `style={{ cssText: customCSS }}` for raw CSS strings
* pass styling-only props through to the DOM
* rewrite component behavior, accessibility, or state management as part of a styling-only task
* append units blindly to values that may already be valid CSS strings
