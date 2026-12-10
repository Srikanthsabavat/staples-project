# Contributor Metadata

Use `package.json` `contributors` as the source of truth for current library contributor names.

## Update Cadence

Review the list during release preparation, or whenever release-note attribution is unclear.

## Inclusion Rules

Include human commit authors who have worked on the library within the last year.

Use git history as the starting point:

```powershell
git log --since="1 year ago" --format="%an <%ae>"
```

Normalize duplicate identities for the same person into one contributor entry. Prefer the lowercase Staples email when one exists.

Exclude automation accounts such as CI/CD version-bump users.

## Release Notes

For new or unpublished release-note entries, prefer `developer` names that match an active contributor in `package.json`.

Do not use inactive contributors for new staged, beta, or final-publish attribution unless the developer explicitly confirms a historical correction.
