# Developer Task Start Check

Before making code changes, verify the active Jira context.

## Jira Branch Check

The developer should be working on a branch that includes the Jira ID.

Examples:

```txt
feature/PLATTEAM-4942-remove-src-files
bugfix/PLATTEAM-5100-dropdown-keyboard-fix
PLATTEAM-5201-update-accordion-styles
```

## Required Behavior

Before changing files:

1. Check the current git branch.
2. Look for a Jira ID in the branch name.
3. Confirm that this Jira ID is the ticket being worked on.
4. If no Jira ID is present, ask the developer for the Jira ID.
5. Do not create or guess a Jira ID.

## Branch Creation Option

If the developer is not on a Jira-named branch, offer to create one.

Suggested branch format:

```txt
feature/JIRA-ID-short-description
```

Example:

```txt
feature/PLATTEAM-4942-remove-src-files
```

Only create or rename branches after developer confirmation.

## Release Notes Impact

The Jira ID from the branch or developer confirmation should be used when adding entries to:

```txt
src/release-notes/versionData/staged.js
src/release-notes/versionData/releases/
```

Before finishing code, styling, test, build, migration, or public documentation changes, update the version data with the Jira-backed release note entry.

If the release version is unclear or the latest release object is already final, add the entry to `stagedVersionData`. Do not silently skip the version entry, and do not add new work to an already-final release object.

For publish preparation:

* beta publishes from `development` should use `-beta.x` in `versions.js` and package metadata, and beta Storybook links should point to QE1
* final publishes should remove the prerelease suffix and mark the release final
* alpha publishes from other branches should use `-alpha.x`, include only that branch's scope, and alpha Storybook links should point to QE20
