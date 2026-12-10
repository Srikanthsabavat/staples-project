# Publish Email Guidance

Use this file when preparing Staples-UI publish emails. Write the reusable guidance in Markdown. For the final copy block, use simple HTML inside this Markdown file so Outlook keeps paragraph spacing, headings, links, and bullets when copied from preview.

For the actual email copy, update `ai-general-docs/publish-email.html`, open it in a browser, then copy the rendered email into Outlook. Use `Ctrl+A` on the rendered browser page, then copy and paste into Outlook. VS Code's Markdown preview strips too much spacing and banner styling to be reliable.

Use old-school email table markup for the copy block. Outlook paste is much more reliable with table rows, `td` padding, and inline styles than with Markdown, normal paragraphs, CSS layout, or inherited styles.

Lessons from the Q2 Sprint 6 beta publish email:

* Keep one reusable HTML working file at `ai-general-docs/publish-email.html`; update that file for each publish instead of creating publish-specific filenames.
* Use table-based layout for the whole email body.
* Use `td` padding for spacing instead of relying on paragraph margins.
* Repeat font family, size, and line height on each table cell that contains text.
* Use a compact source font size if Outlook scales pasted HTML larger than the browser preview.
* Avoid full-width filled background banners when possible because Outlook dark mode can mutate the color heavily.
* Prefer a simple branded header using borders or table-safe shapes.
* Hide long URLs behind readable link text so the email stays scannable.
* Keep the email to high points only; the release page carries the full details.

Use the environment domain that matches the publish type. Storybook route paths and deployed domains are maintained in `src/stories/storybookRoutes.js`; use that file as the source of truth before updating the reusable HTML email.

- Beta release notes from `development`: `storybookDomains.beta` + `storybookRoutePaths.overviewReleases`. Beta Storybook publishes to QE1.
- Alpha release notes from non-`development` branches: `storybookDomains.alpha` + `storybookRoutePaths.overviewReleases`. Alpha Storybook publishes to QE20.
- Final release notes: `storybookDomains.final` + `storybookRoutePaths.overviewReleases`

Do not include release dates, bug-cutoff dates, or schedule timing in publish emails. The release page is the source of truth for those dates.

## Structure

1. Greeting
2. Publish version and release train
3. One short context paragraph
4. Release notes link
5. High-point callouts for changes that need attention
6. Short sign-off

Keep publish emails practical and short enough that teams will actually read them. The email should give consumers and QA a baseline for what deserves attention; the release page carries the full detail. Avoid Jira numbers, contributor names, internal filenames, Storybook-only maintenance, and implementation details unless they affect consumer action.

Do not copy release-page severity labels, including “Needs attention,” into publish-email headings or prose. Use the highlight's action-oriented wording to communicate any consumer follow-up; the release page remains the source for severity classification.

## Writing Voice

Follow the shared [writing voice guidance](./writing-voice.md). It applies to publish emails, release notes, Storybook pages, migration guides, and other consumer-facing documentation.

Write highlights from the component-library perspective:

* Highlight actual consumer-facing changes, not process instructions such as "review the release notes" or "use this package." Put package usage in the intro instead.
* Do not describe a broad component fix as app-specific just because one app exposed the bug. For example, say a component now honors updated props instead of saying the mini cart was fixed.
* Summarize broad migrations at the capability level. State what is now supported, where it applies, and whether the old behavior still works.
* Do not use one implementation example as the summary when a migration has multiple usage patterns. Mention the major patterns and leave code syntax, component lists, and step-by-step instructions to the linked migration guide.
* Avoid implementation/debug wording such as "row reuse", internal state names, file names, or test mechanics unless that is the public behavior consumers need to understand.
* Keep design updates direct: say the component matches the updated visual design, not that the work was done "for validation."
* When a capability is experimental, avoid wording that conflicts with alpha package publishing. Prefer "early preview" or "experimental" and state that consumers should treat it accordingly.
* Do not add separate Storybook links when the release-notes link already points to the beta or final Storybook release page. Only add another link when it points to a specific new workflow page teams need to use.
* For current team attribution in new release notes, first names are enough unless two active contributors share the same first name or the developer asks for full names.

Call out new workflow pages as highlights when teams should start using them. Include the link inside the highlight and set the maturity level clearly. For example, a page can be ready for early usage while still nearing the end of development.

## Template

Hi All,

Staples-UI Library [beta/final] publish version for [release train]: **[version]**

[One short paragraph for unusual context only, such as breaking changes, coordinated timing, or a major validation focus. Omit this paragraph when the highlights are enough.]

**Release Notes:**  
[Use the beta or final release notes URL for the publish type.]

## Highlights

- [Component/workflow]: [why this deserves attention]
- [Component/workflow]: [why this deserves attention]
- [New workflow page]: [why teams should use it, maturity level, and link]

Thanks,  
Richard

## HTML Working File

Use `ai-general-docs/publish-email.html` as the source for the rendered email body. Keep this filename stable and replace the content for each beta or final publish.
