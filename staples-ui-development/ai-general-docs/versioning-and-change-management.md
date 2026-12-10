# versioning-and-change-management.md

# Version and Change Management

This repository maintains release notes and version tracking through:

* `src/release-notes/versions.js` as the Storybook/docs export facade
* `src/release-notes/versionData/staged.js` for completed work that is not assigned to a release yet
* `src/release-notes/versionData/releases/` for one release object per file

Changes to components, functionality, styling behavior, tests, build behavior, or public documentation must include a corresponding change entry unless the developer explicitly confirms that release notes are not needed.

This is part of the definition of done. Do not finish application code or migration work while leaving the version data untouched without explaining why.

Use `stagedVersionData` in `src/release-notes/versionData/staged.js` for completed work that is not assigned to an unpublished release yet.

When updating an active release file, cross-check the release object's `version` against `package.json`. If package lock files are present, confirm their root package version is aligned too. When working on `development`, pull the latest branch state before making this comparison because beta publish builds can auto-increment the package version after a prior push. Update stale package metadata or stale release-note version data in the same change when the intended publish version is clear.

After pulling or merging work from another branch or PR, inspect the incoming commits for component, behavior, styling, build, test, or documentation changes that are not already represented in the active release notes or `stagedVersionData`. Add any missing entries before finishing the merge follow-up.

---

# Jira Requirements

Each change should be associated with a Jira ticket.

Preferred workflow:

1. Detect Jira ticket from the current git branch name.
2. If no Jira ticket can be determined, ask the developer.
3. Do not invent Jira ticket numbers.

Example:

* `feature/PLATTEAM-4942-update-icons`
* `bugfix/PLATTEAM-5100-dropdown-fix`

---

# Release Version Workflow

Multiple developers may work simultaneously against different upcoming releases.

Do not assume:

* the next chronological version
* the next release date
* the target sprint
* that a final release object can be updated

If unclear, ask the developer:

* which release version this change belongs to
* whether the change should immediately appear in release notes
* whether the change should be placed into a temporary holding area

If the current task already modified code and no target release is known, add the entry to `stagedVersionData` unless the developer gives a specific release target. Do not silently skip the version data.

Never add new work to a release object whose `type` or `released` value is `releaseTypes.final`. Final release objects represent already-published notes and should only be changed to correct an error in that published release.

---

# Publish Version Workflows

## Beta publish from development

When preparing a beta publish from the `development` branch:

* move the relevant `stagedVersionData` entries into a new top-level `versionData` object
* verify each moved staged entry's `developer` and `requestor` fields against the current developer, `git config user.name`, relevant commit authors, branch context, or explicit developer confirmation; do not blindly preserve stale placeholder or copied attribution
* use an explicit prerelease version string in `versions.js`, such as `1.96.0-beta.0`
* keep the same prerelease version in package metadata used for publishing, including `package.json` and lock files when present
* set `type: releaseTypes.beta`
* set `released: releaseTypes.beta`
* find the matching version row in `src/stories/Schedule.stories.js` before setting the date; use its **Final publish** date for `releaseDate`
* use the beta Storybook domain on QE1 when preparing release links or publish emails
* keep `breakingBeta` and `breakingChanges` accurate for any consumer-facing breaking changes
* clear only the staged entries that were moved into the beta release, leaving the empty `changes` array and commented template entry in place for future staged changes

For a new beta train after the latest final minor release, start the next minor base version at `.0-beta.0`. For example, if `1.99.0` is final and the developer asks for the next beta from `development`, prepare `1.100.0-beta.0` in `package.json`, lock-file root metadata, and `src/release-notes/versionData/releases/1.100.0.js`. Do not prepare `1.99.1-beta.0` unless the developer explicitly asks for a patch beta or a follow-up publish on the current production patch train.

Increment the beta suffix for additional beta publishes of the same base version, for example `1.96.0-beta.1`, `1.96.0-beta.2`, and so on. Do not use the final base version, such as `1.96.0`, for a beta publish.

For active beta releases, keep the release-note file and import named after the base version, such as `1.96.0.js` and `release1_96_0`. Track the current beta publish suffix in the release object's `version` value and package metadata only. This avoids renaming release-note files and import references for every beta suffix increment.

Treat the base version, such as `1.96.0`, as the real release record. Beta suffixes are publish snapshots of that same release, not separate release-note buckets. When appending follow-up beta work to an active base version, consolidate with an existing change entry if it updates the same component behavior, prop, styling outcome, or workflow. Update the existing entry's Jira, requestor, summary, and change type as needed instead of adding a second near-duplicate note.

Before adding entries to an active beta release, compare the release object's beta suffix to `package.json` and lock-file metadata. On `development`, pull first so the comparison includes any build-triggered beta suffix increment from earlier pushes. If they differ, determine which value is current and align the stale files before finishing.

## Final publish from development

When preparing the final publish from `development`:

* remove the prerelease suffix from the active release object's `version`, for example change `1.96.0-beta.2` to `1.96.0`
* remove the prerelease suffix from package metadata used for publishing
* change `type` to `releaseTypes.final`
* change `released` to `releaseTypes.final`
* re-check `developer` and `requestor` attribution for any entries added during the beta cycle or moved from staging; correct stale copied names before finalizing
* verify `releaseDate` against the matching version row in `src/stories/Schedule.stories.js`, even when the beta entry already contains a date; set `releaseDate` to **Final publish**
* do not use the beta-publish date, the package build date, or the **included in Ecomm release** date for either release-note date
* preserve the change entries that were validated during beta unless a correction is needed

Do not create a separate duplicate final release object for the same work. Promote the beta release object by removing the prerelease suffix and marking it final.

For follow-up final publishes on an existing release train, keep the release-note file named after the base version and increment the patch value in the release object and package metadata. For example, if `src/release-notes/versionData/releases/1.96.0.js` currently publishes `version: '1.96.3'`, the next follow-up final publish is `1.96.4`, not `1.97.0`, unless the developer explicitly asks to start a new minor release train.

## Alpha publish from feature or topic branches

Alpha publishes may be prepared from branches other than `development`.

When preparing an alpha publish:

* use an explicit prerelease version string, such as `1.96.0-alpha.0`
* keep the same alpha prerelease version in package metadata used for publishing
* include only the changes available on that branch
* use the alpha Storybook domain on QE20 when preparing release links or publish emails
* keep unreleased work staged when it is not part of the alpha branch publish
* increment the alpha suffix for additional alpha publishes of the same base version

Alpha release notes should make the branch-specific scope clear and should not imply that unrelated staged or development-branch work is included.

---

# Sprint Structure

Typical sprint cadence:

* standard sprint: 2 weeks
* every 6th sprint: typically 3 weeks
* sprint 6 is commonly an IP/planning sprint for the next quarter
* Storybook publish schedules have recently used Monday final publish dates and Wednesday night domain code cuts
* beta publishes typically target the Thursday before the Monday final publish
* for release-note metadata, `releaseDate` maps to the schedule's **Final publish** column
* this gives consumers time after the Monday final publish to pick up the final package, find integration bugs, and report release-blocking issues before regression starts
* consumers use the time between the Monday final publish and Wednesday night code cut for final integration and final bug reporting
* the release table's Ecomm release column has recently landed on Wednesdays, not Tuesdays
* when building a publish schedule, anchor sprint 5 to the confirmed Wednesday code cut and place sprint 6/IP three weeks after sprint 5

Version descriptions often follow patterns such as:

* `2026 Q2 Sprint 3`
* `2026 Q2 Sprint 6`

Agents should preserve existing naming conventions.

---

# Holding Pattern Workflow

Some changes may not yet have:

* finalized release targets
* finalized release dates
* approved rollout timing

In these situations:

* changes should be placed in `stagedVersionData`
* avoid prematurely assigning production release dates
* avoid assuming release sequencing

The developer may later move staged change entries into an official release object when the publish version, release date, and description are known.

---

# Version Object Preservation

When modifying version data:

* preserve object structure
* preserve constants usage
* preserve ordering conventions
* preserve release type usage
* preserve existing formatting patterns where practical
* update only `src/release-notes/versionData/staged.js` or the specific release file whenever possible

Release-note data is documentation-only and should stay excluded from the published `dist` output.

Avoid unnecessary reformatting or reordering.

---

# Change Entry Expectations

Typical change entries include:

* ticket type
* component id
* jira ticket(s)
* summary
* developer
* requestor
* change severity/type

Use the repository's existing display-name convention for `developer` and `requestor` fields. Do not invent alternate names, switch between usernames and first names for the same person, or add contributor detail just because you made the edit; Git commits already record the main contributors. When consolidating entries from multiple contributors, preserve only the useful release-note attribution needed by the existing release-note format.

Use the `authors` and `requestors` registries exported by `src/release-notes/versionData/constants.js` in new or unpublished release-note entries. Use `authors` for `developer` and `requestors` for every `requestor`, including individual contributors, organizations, and external teams such as `UX` or `IDM`.

Use an array for multiple `developer` values and multiple `requestor` values. Do not create a combined registry value for several people or teams; preserve a surname-first display name such as `Basu, Pooja` as one author unless there is evidence that it represents multiple people.

Before merging or adding author registry values, cross-reference names with `git log --all --format='%an <%ae>'`. Treat matching email addresses as evidence of the same contributor; do not merge people who merely share a first name.

For new or unpublished release-note attribution, use `package.json` `contributors` as the source of truth for current library contributor names. Review `ai-general-docs/contributors.md` before changing contributor metadata or release-note attribution rules. Do not add inactive contributors to new staged, beta, or final-publish entries unless the developer explicitly confirms a historical correction.

Inactive for new or unpublished release-note attribution: Greg Reith.

When creating entries in `stagedVersionData`, moving staged entries into beta, or promoting beta notes to final, explicitly re-check attribution. Staged notes may have been copied from an older template, nearby entry, previous contributor, or AI-generated assumption. If the attribution conflicts with the current developer identity, `git config user.name`, relevant commit authors, branch evidence, or the developer's correction in chat, update the `developer` and `requestor` fields before finalizing the notes.

Write summaries for the consumer, QA tester, or domain developer who is deciding what to regression test. Keep the summary short and practical:

* Say what user-visible behavior, public API, styling, accessibility, token, build, or documentation outcome changed.
* Mention the component, prop, token, state, or workflow a consumer may need to test.
* Call out required action only when action is actually required.
* Omit default reassurances such as "backwards-compatible"; compatibility is assumed unless the entry is marked breaking or needs attention.
* Omit implementation mechanics, internal file moves, helper names, generated class changes, story fixture details, and process narration unless that is the thing consumers interact with.
* Do not add consumer-facing notes for release-note file organization, historical file consolidation, renamed internal files, or other maintenance that only affects how this repo is arranged.
* Mark Storybook-only, test-only, build plumbing, release-note maintenance, and internal documentation work as internal/chore-style entries and consolidate them aggressively.
* Do not combine different Jira tickets into one change entry. Keep each Jira ticket in a separate changelog entry, even when the affected area and wording are similar.
* Prefer one useful cross-component entry only for true shared/library behavior. When specific exported components changed and component filtering matters, add separate component entries even if the wording is similar.
* During an active beta cycle, update an existing entry when follow-up work refines the same shipped behavior for the same component. Add a new entry only when QA or consumers need to validate a distinct behavior, component, or workflow.
* Split entries only when QA or developers need to validate separate behaviors, such as an API callback change and a keyboard/focus behavior change for the same component.

Examples:

* Weak: "Added a backwards-compatible onArrowClick shouldLoadMore argument for Carousel dynamic loading."
* Better: "Carousel onArrowClick now receives a shouldLoadMore flag so apps can request more tiles when users reach the dynamic loading threshold."
* Weak: "Updated stories with delayed API-like loading and labeled demo tiles."
* Better: "Added internal Storybook coverage for Carousel and OffsetCarousel dynamic loading examples."
* Weak: "Preserved brand as the documented theme-aware Icon color value."
* Better: "Restored brand color support for Icon, Spinner, RadialThermometer, and LinearThermometer after token name changes."

Agents should follow existing repository conventions when adding entries.

For broad migrations that touch multiple components, prefer the smallest accurate entry that matches existing conventions:

* use a component-specific entry when one component is changed
* add separate component-specific entries when multiple components are migrated under the same Jira ticket
* use `components.library.id` when the change is cross-component library behavior
* use `components.build.id`, `components.test.id`, `components.storybook.id`, or `components.ai.id` for those focused areas
* add multiple entries only when separate components need separate release-note visibility

Do not use `components.library.id` as a substitute for the actual migrated components. A shared utility or framework change can use `components.library.id`, but component migration work should identify each affected component so release-note filtering remains useful.

Test, build, Storybook, or documentation entries only cover those focused areas. If the same task also changes component source, props, rendered DOM, state timing, accessibility attributes, styling, or runtime behavior, add separate component-specific entries for each affected component. Do not summarize component implementation changes solely under `components.test.id`, even when the task started as test-warning cleanup.

If a warning cleanup only changes test fixtures, snapshots, or Storybook example props and does not change component implementation or behavior, use the focused test or Storybook component id instead of the component's product id. Avoid component-specific release-note entries for test-only cleanup because they signal consumer-facing regression testing for that component.

---

# Component Tracking

When a component is modified:

* identify the affected component
* associate the change with the correct component id when possible
* avoid duplicate or inconsistent component naming
* confirm every modified component source file has staged or release-targeted coverage in the version data

If the affected component does not already exist in the predefined component list/constants:

* do not invent or hardcode a new component id
* ask the developer whether the component should be added to the predefined component list
* if approved, add the component using existing repository conventions
* preserve component ordering and formatting patterns when updating the component list

---

# Merge Conflict Awareness

The version data files are high-conflict files.

Agents should:

* minimize diff size
* avoid unnecessary formatting changes
* avoid reordering unrelated entries
* preserve nearby developer changes when possible

Prefer additive changes with minimal structural modification.
