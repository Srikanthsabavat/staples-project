# AGENTS.md

Before making changes, review the relevant documentation files for the task being performed.

## General Development

If developing or modifying application code, review:

* `ai-general-docs/internal-developer.md`
* `ai-general-docs/versioning-and-change-management.md`

## Test Workflow

If running focused component tests or reducing Jest warnings, review:

* `ai-general-docs/test-warning-cleanup.md`

Prefer `yarn test:fast -- ComponentName` or `npm run test:fast -- ComponentName` for local focused test runs when coverage is not the concern. Use the full coverage test command for final validation, CI-style checks, or when coverage output is explicitly requested.

## Level Access Findings

When resolving a finding reported by Level Access, review `ai-general-docs/level-access.md` before making changes.

## Integration Development

If you're a consumer of this library review:

* `AI_COMPONENT_GUIDE.md`

## Styled Components Migration

If migrating away from styled-components, review:

* `ai-migration-docs/migrate-styled-components.md`
* `ai-general-docs/versioning-and-change-management.md`

## Release Notes

For application code, component behavior, styling, tests, build output, or public documentation changes, update `src/release-notes/versionData/staged.js` or the relevant release file before finishing unless the developer explicitly confirms no release note is needed.

If no unpublished release object exists, add the entry to `stagedVersionData`. Do not add new work to a release object that is already marked final.

Before adding or moving release-note entries, verify `developer` and `requestor` attribution from the current user/developer, `git config user.name`, relevant commit authors, branch context, or explicit confirmation. Do not copy stale names from nearby entries, templates, or earlier staged notes. For new or unpublished release-note attribution, treat `Greg Reith` as inactive for this library unless the developer explicitly confirms a historical correction.

Use `package.json` `contributors` as the source of truth for current library contributor names. Review `ai-general-docs/contributors.md` before changing contributor metadata or release-note attribution rules.

When preparing a beta publish from `development`, move the relevant staged entries into `versionData` using a prerelease version such as `1.96.0-beta.0`, and keep package metadata aligned. For final publish, promote that entry by removing the `-beta.x` suffix and marking it final. Alpha publishes can be prepared from non-`development` branches using `-alpha.x` and should include only that branch's scope.

## Additional Guidance

Additional task-specific documentation may exist throughout the repository. Review relevant `.md` files before making large architectural, styling, accessibility, or migration changes.

For release notes, publish emails, Storybook copy, migration guides, README content, and other consumer-facing documentation, review `ai-general-docs/writing-voice.md` before writing or revising the copy.

For authored Storybook overview, guide, reference, and utility pages, use one flat story in the intended sidebar parent by default. Disable Autodocs and export the visible page name as the story, such as `title: 'Utilities'` with `export const Themes`. Do not create nested `Docs` and story entries with a title such as `Utilities/Themes` unless the developer explicitly requests a nested group or generated documentation.

For Storybook migration, rollout, and integration documentation, also review `ai-general-docs/storybook-migration-documentation.md` before authoring or revising the page.

Keep transient local output in `.tmp/` instead of root-level `.tmp-*.txt` files. Keep Jira-specific task plans and ticket notes in `ai-general-docs/jira-notes/` instead of root-level `PLATTEAM-*.md` files.

Do not run `git commit` unless the developer explicitly asks for a commit in the current conversation. It is acceptable to stage files only when the developer asks for staging or when staging is required to inspect/prepare an already requested commit; otherwise leave changes unstaged and report the status.

## Component Todo List

Use `.component.todo.md` as the repository todo list for component and Storybook follow-ups. When the developer asks to add something to the todo list, update that file in the same turn, preserve existing entries, and use a component or feature heading with a concise unchecked task. Do not create a second todo markdown file or leave todo additions only in the chat response.
