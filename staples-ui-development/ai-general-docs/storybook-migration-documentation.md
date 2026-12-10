# Writing Storybook Migration Documentation

Use this guide when creating or revising a Storybook migration, rollout, or integration-documentation story. It is intended to make the page useful to product, QA, and development audiences without treating it as a team operating procedure.

## Start with the reader, not the implementation

Open with a plain-language explanation of:

- what is changing for customers or application teams;
- why it matters (for example, design fidelity, consistency, performance, or future maintenance); and
- which types of pages or flows could be affected.

Keep this layer understandable to product owners and QA. Put API mechanics, CSS, browser behavior, source paths, and code examples in a clearly labeled developer section.

When describing cross-functional work, offer adaptable examples instead of mandates. Prefer language such as “a QA path might,” “a team may consider,” or “a development review can,” rather than defining required sign-off, ownership, or approval processes.

## Make the approved design the reference

For visual migrations, the approved Figma comp is the reference for correctness. A before-and-after comparison with production is useful diagnostic evidence, but it does not by itself decide whether a result is a regression.

State this explicitly in the role guidance, review path, and validation checklist. Explain that teams can use the before-and-after result to locate the rollout effect, then compare the enabled result to the approved comp.

## Use examples that tell the truth visually

Show both of these cases when they apply:

- an unchanged, supported path so teams know that a no-difference result is valuable validation; and
- a contrast case that makes the possible impact visible.

Keep the compared CSS intent aligned. For example, a comparison of a bold font family should use the same intended CSS weight on both sides. Change only the condition being illustrated, such as the selected font file.

Static Storybook examples cannot run one card with a rollout enabled and the adjacent card with it disabled. If an example uses fixed font faces to make a possible difference visible, label it as illustrative and direct readers to validate the real application in both states.

## Recommend shared design-system APIs over copied values

When a migration exposes a visual issue, guide developers to review the affected code before copying raw values from a comp. Search for one-off font stacks, weights, styles, sizes, spacing, or other Figma-derived values.

Prefer an existing contextual typography or font mixin when it expresses the intended design. Where custom typography is necessary, retain the base design-system font API (for example, `@include font_base`) rather than copying a product-specific font stack. This preserves a single future update path if the brand font changes.

## Describe test mechanisms separately from production behavior

When a browser helper, cookie, feature flag, or runtime injection is used only to test a rollout, document all of the following in the migration guide and in the relevant API reference:

- what enables the test path and whether it reloads the page;
- what runs only in the browser during that path, such as temporary style or `@font-face` injection;
- what the real release will do instead, such as shipping definitions in the normal registry or library styles; and
- the boundary: test-only helpers are not consumer production APIs or SSR simulations unless explicitly designed that way.

Do not imply that consuming applications should read internal cookies or add application logic solely to support the comparison helper.

## Offer a useful QA caveat

Call out browser-dependent behavior when it is relevant. In particular, browser-synthesized or interpolated font weights can render differently across supported browsers and devices. Teams can select representative environments when that risk matters to the affected flow.

Possible validation evidence can include Figma alignment, wrapping, clipping, spacing, weights, italics, browser console errors, and cross-browser/device consistency. For font-loading changes, consider the risk of cumulative layout shift (CLS) when fallback text is replaced; state whether existing loading-performance work has already mitigated that risk so readers understand it is a check rather than an expected regression. Present these as options teams can adapt, not a mandated test plan.

## Keep the migration tracker in sync

If the migration appears in `src/stories/migrationStatusData.json`:

- update its `priorityReason` when the rationale changes;
- write the explanation in plain language, covering customer impact and the benefit of addressing the migration; and
- preserve the tracker’s accessible priority explanation pattern: its hover tooltip and expandable disclosure should communicate the same reason.

Add or update focused tracker coverage when the priority explanation or its interaction changes.

## Storybook and repository completion checklist

Before finishing:

- follow the repository’s authored Storybook page structure: use a literal title, `tags: ['!autodocs', 'internal']` for internal migration pages, and the shared route constants rather than a hard-coded Storybook path;
- update `src/stories/storybookRoutes.js`, `src/stories/migrationGuides.js`, and the SUIAPI reference when the navigation or helper contract changes;
- when a migration changes a consumer implementation path, add or update a packaged guide in `ai-component-docs/` and link it from `AI_COMPONENT_GUIDE.md` through the AI-docs generator;
- add or update the Jira-backed staged release-note entry with verified developer and requestor attribution;
- run focused lint and `git diff --check`;
- run focused tests for changed behavior, such as tracker disclosures; and
- run a Storybook build when the story structure, rendering, or bundling risk warrants it.

See `ai-general-docs/versioning-and-change-management.md` for release-note workflow and the repository `AGENTS.md` instructions for Storybook page structure.
