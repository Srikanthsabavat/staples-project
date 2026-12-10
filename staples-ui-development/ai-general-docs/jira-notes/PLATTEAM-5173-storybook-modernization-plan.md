# PLATTEAM-5173 Storybook Modernization Plan

## Goal

Modernize the Staples UI Storybook experience after the Storybook upgrade so it feels more like a usable design-system site, not only a component sandbox. The first pass should improve wayfinding, component confidence, and adoption readiness while preserving the existing CSF story structure and Storybook 10 upgrade work.

Working title: **Modernizing Storybook Styles**.

## Reference Review

### Wix Design System Storybook

Reference: https://www.wix-pages.com/wix-design-system-employees/?path=/story/getting-started--about

Patterns to consider carrying forward:

- Component and documentation pages feel like authored product documentation instead of raw Storybook output.
- Tabbed content sections help users switch between overview, usage, examples, and technical details without losing the component context.
- Overview pages make the system feel navigable before users know a specific story name.
- The UI balances consumer-facing docs with implementation details, which maps well to Staples UI's mixed audience of domain developers, QA, design, and accessibility reviewers.

### Storybook Documentation Model

Reference: https://storybook.js.org/docs/writing-docs/index

Relevant ideas:

- Storybook supports authored docs pages with Doc Blocks, custom templates, and Autodocs.
- Autodocs is useful as a baseline, but component pages can be customized when the default generated docs are not enough.
- The existing repository already uses `docs.description.component`, argTypes, tags, and custom Storybook metadata, so modernization should extend those patterns instead of replacing them.

### Storybook Showcase

Reference: https://storybook.js.org/showcase/

Relevant ideas:

- Mature public Storybooks usually invest in browseability: clear grouping, searchable labels, and story names that communicate use cases.
- Storybook can serve both development and discovery when the sidebar hierarchy, tags, and docs landing pages are intentional.

### Carbon Design System

Reference: https://preview.carbondesignsystem.com/building-blocks/core/components/tabs/accessibility

Patterns worth adapting:

- A component page can separate design guidance, developer guidance, and accessibility guidance while staying in one component context.
- Accessibility content should be direct and actionable: keyboard behavior, screen reader expectations, and implementation considerations.
- Status and last-updated signals help users understand confidence and maintenance state.

### VA.gov Design System

Reference: https://design.va.gov/components/tabs/

Patterns worth adapting:

- Component pages combine examples, usage guidance, accessibility considerations, and maturity/quality signals.
- Storybook links are treated as part of the component docs rather than the whole experience.
- Clear "when to use" and "when to consider something else" sections help consumers choose the right component.

### CMS Design System

Reference: https://design.cms.gov/v/9.0.0/components/tabs/

Patterns worth adapting:

- Component maturity is shown across accessibility, code, responsive, and token coverage.
- The page gives users immediate links to examples, code, guidance, and related resources.
- Accessibility status is phrased for consumer decision-making, which matches the existing Staples ADA status guidance.

### Singapore Government Design System

Reference: https://v3.designsystem.tech.gov.sg/components/tab

Patterns worth adapting:

- The page structure uses tabs for Design, Usage, Accessibility, and Updates.
- Anatomy, configuration, accessibility, keyboard interaction, and roadmap all have distinct homes.
- Update history sits near the component docs, which maps well to existing `ComponentChangeNotes`.

## Current Staples UI Starting Point

Relevant files:

- `.storybook/customStyles.js`
- `.storybook/manager.js`
- `.storybook/preview.js`
- `.storybook/staplesUITheme.js`
- `src/doc-components/Page.js`
- `src/doc-components/ComponentChangeNotes.js`
- `src/stories/Home.stories.js`
- `src/stories/ADAComplianceStatus.stories.js`
- `src/stories/adaComplianceStatusConfig.js`
- `src/stories/storybookRoutes.js`
- component story files under `src/components/**/**/*.stories.js`

Current strengths:

- Storybook 10 upgrade notes already define tags, Autodocs guidance, and a11y follow-up opportunities.
- Component stories already expose `docs.description.component`, argTypes, tags, and `parameters.staplesCustom.axeCore`.
- The repo has a centralized Storybook route helper and ADA status config.
- Release notes already connect component docs to change history through `ComponentChangeNotes`.

Current gaps:

- The home page is useful but still more like a link hub than a design-system front door.
- Component docs rely heavily on the default Autodocs shape and do not consistently guide users through overview, usage, ADA, examples, API, and change history.
- ADA status exists as a separate page, but the component-level experience could make accessibility confidence visible earlier.
- There is no shared component overview model for category, maturity, adoption guidance, owner/contact, known gaps, or recommended stories.
- Visual styling is functional but not yet cohesive enough to feel like a modern internal design-system site.

## Proposed Information Architecture

### Global Storybook Shell

Keep the left Storybook sidebar as the primary global navigation, then modernize the docs content area:

- A refined home page with search-oriented quick paths, category summaries, and system status.
- A component overview/index page grouped by Forms, Navigation, Layout, Feedback, Display, Icons, Carousels, and Overlays.
- A persistent visual language for docs pages: compact header, status chips, tabbed sections, short summaries, and consistent content widths.
- Use Storybook tags to distinguish stable, internal, a11y-reviewed, needs-a11y, and future experimental stories.

### Component Page Template

Pilot a shared component docs template with these tabs:

- **Overview**: rendered primary example, component description, and immediate adoption context.
- **Usage**: only useful consumer guidance, including ADA requirements when they affect integration. Hide or omit sections when there is not meaningful guidance yet.
- **Status**: last updated timing, UX and Staples UI review fields, manual accessibility review, documentation/code audit, styled-components migration, and categorized unit-test counts.
- **Demos**: generated Storybook demos. Avoid calling these "stories" in the visible tab copy.
- **API**: Storybook Controls/ArgTypes and prop guidance.
- **Updates**: `ComponentChangeNotes` or release-note history for the component.

Recommended first pilot components:

- `Button`: mature, high-use, good Autodocs candidate.
- `Tabs`: directly exercises the tabbed docs pattern and has current `needs-a11y` status.
- `Modal` or `Dropdown`: useful for accessibility and interaction guidance.
- `Badge` or `Link`: lower-risk component to validate the template on a smaller surface.

### Accessibility Guidance

Accessibility guidance should appear where it helps the consumer make or verify an implementation decision. Do not create generic ADA filler for components where accessibility expectations are self-evident or not applicable.

Usage guidance should answer:

- What interaction patterns should consumers preserve?
- What labels or ARIA props are required from consuming apps?
- What keyboard behavior should QA regression test?

Status guidance should answer:

- Is axe-core unit coverage tracked for this component?
- Are ADA/semantic unit tests present?
- Has a manual accessibility review been recorded?
- Are there known gaps or pending test coverage?

Use `src/stories/adaComplianceStatusConfig.js` as the source of truth. Do not duplicate raw config meanings in visible story copy.

### Component Status Model

The component-level Status tab should stay factual and useful:

- Show "Last updated" for every component when a matching component release note exists. Render relative timing first and the exact date in parentheses, such as `4 months ago (04/02/26)`.
- Keep empty review dates visible when the field exists but has not been completed yet. This is more useful than placeholder instructions.
- Track `UX review`, `Staples UI review`, `Manual accessibility review`, `Documentation review`, `Code audit`, and `Styled-components migration` when metadata is recorded on the story.
- Track unit-test counts by category so maintainers can see the balance of coverage, not only the total count.

Unit-test categories are derived from test names:

- `functional: <user behavior or state change>` for interactions, state changes, callbacks, and user-visible behavior.
- `style: <visual prop or CSS rule>` for style, visual variant, theme, icon, layout, or CSS-rule assertions.
- `snapshot: <render state>` for snapshots.
- `axe-core: <component or behavior>` for axe-core accessibility checks.
- `ada-functional: <behavior>` or names containing semantic terms like `aria`, `role`, `label`, `focus`, `keyboard`, or `tabIndex` for ADA/semantic behavior tests.

### Component Overview Page

Create a Storybook page that helps users browse without knowing story names:

- Category sections with compact component rows or tiles.
- Status chips for stable, internal, a11y-reviewed, needs-a11y, and deprecated where applicable.
- "Start with" links that use `storybookRouteKeys` and `getStorybookRoutePath`.
- Optional filters for category and ADA coverage if implementation cost stays reasonable.
- A short "adoption readiness" signal that combines stable story coverage, ADA status, and recent change notes.

## Visual Direction

Borrow the Wix-style documentation feel without copying it:

- Use a polished docs shell with clear tab controls, compact metadata chips, and clean section spacing.
- Prefer restrained Staples brand accents: red for key actions/status accents, blue for links, neutral surfaces for documentation.
- Use existing Staples typography and tokens wherever possible.
- Avoid turning documentation into a marketing landing page. The first screen should immediately help users choose components, stories, or guidance.
- Make each component page scannable at desktop widths and usable on mobile or narrow Storybook panes.

## Implementation Game Plan

### Phase 1: Audit and Content Model

- Inventory component stories for existing metadata: tags, `docs.description.component`, `staplesCustom.axeCore`, argTypes, and `ComponentChangeNotes`.
- Define a lightweight component docs metadata shape for category, overview, usage guidance, related components, recommended stories, and optional known gaps.
- Decide whether this metadata lives beside each component story or in a centralized `src/stories/componentOverviewData.js` file.
- Map all links through `src/stories/storybookRoutes.js`.

### Phase 2: Shared Docs Components

- Add shared Storybook docs components under `src/doc-components/` for:
  - docs page shell
  - tabbed section navigation
  - status chips
  - component overview header
  - curated story link list
  - component status and update-history panels
- Keep these components Storybook-only and implementation-neutral.
- Build the tabs with accessible tab semantics and keyboard support, or use the library `Tabs` component if it meets the docs-page accessibility needs.

### Phase 3: Home and Component Overview

- Refresh `src/stories/Home.stories.js` into a modern Storybook front door.
- Add a component overview Storybook page under `src/stories/`.
- Keep maintenance pages such as releases, migration status, and CLI discoverable but visually separated from consumer component docs.
- Preserve the existing `internal` tagging strategy so utility and migration pages do not crowd the component browsing experience.

### Phase 4: Pilot Component Template

- Apply the new component docs template to Button, Tabs, Modal or Dropdown, and Badge or Link.
- Validate that Autodocs still provides useful Controls/API output.
- Confirm the docs tabs do not hide critical content from keyboard or screen reader users.
- Compare the pilot pages against Wix, Carbon, VA, CMS, and Singapore Government design-system patterns.

### Phase 5: Scale and Governance

- Create a repeatable checklist for converting additional component pages.
- Update component stories incrementally as they are touched for Storybook 10 cleanup, ADA coverage, or component work.
- Add guidance for future stories: required overview metadata, ADA expectations, recommended story naming, and release-note connection.
- Consider visual regression snapshots for the shared docs components if the repo's Storybook build process supports them.

## Technical Notes

- Keep CSF story `title` values as string literals so Storybook can index them.
- Use `storybookRouteKeys`, `storybookRoutePaths`, and `getStorybookRoutePath` for generated links.
- Preserve `autodocs` on component stories unless a component intentionally opts out.
- Keep `parameters.staplesCustom.axeCore` aligned with `adaComplianceAxeCoreStatus`.
- Avoid global CSS that changes component rendering inside Canvas stories. Style docs surfaces through local docs components where possible.
- If using custom Storybook docs pages, pilot with `parameters.docs.page` before broad rollout.
- Keep release-note edits scoped if implementation changes affect Storybook UI, docs output, or public documentation.

## Risks and Mitigations

- **Risk: Tabs hide too much content.** Keep tab labels short, make the selected panel obvious, and keep critical adoption status visible in the header.
- **Risk: Metadata duplication drifts from existing ADA config and routes.** Reuse config and route helpers; store keys instead of copied URLs or copied status text.
- **Risk: Global Storybook styles leak into Canvas previews.** Limit global changes to docs surfaces and verify component stories still render correctly.
- **Risk: Template rollout creates noisy diffs.** Pilot on a few components, then convert in small batches.
- **Risk: Autodocs gets less useful.** Keep Controls/API visible as a dedicated tab or section rather than replacing it with prose-only docs.

## Implementation Notes From First Pass

- The shared docs template lives in `src/doc-components/ModernStorybookDocs.js`.
- Component usage guidance lives in `src/doc-components/componentUsageGuidance.js`.
- Component unit-test counts and category counts live in `src/doc-components/componentTestCounts.js`.
- The component overview page lives in `src/stories/ComponentOverview.stories.js`.
- The home page remains under Overview and should open first.
- Change notes live under the `Updates` tab and should be visually separated from the docs tabs because some release-note content uses absolute positioning.
- Recent update history should be separated from older history where possible: current alpha/beta/major release changes first, then recent changes within the last four releases, then older changes by year.

## Open Questions

- Do UX and accessibility leads want a formal maturity model similar to CMS/VA, or a simpler status-chip model for now?
- Should component overview metadata be centralized for easier index generation, or colocated with stories for component ownership?
- Are design/UX assets or Figma links available to surface from each component page?
- Should component review metadata eventually move from story parameters into a centralized source of truth if UX, Staples UI, accessibility, docs, and code audits become a formal workflow?

## Suggested Definition of Done for the First Milestone

- New home page direction approved by UX lead.
- Component overview page exists and links to existing story routes.
- Shared docs components support responsive layout and keyboard access.
- One pilot component page has Overview, Usage, Status, Demos, API, and Updates sections.
- Storybook build passes.
- `git diff --check` passes.
- Release-note entry added if Storybook UI, public docs output, styling, or component story behavior changes.
