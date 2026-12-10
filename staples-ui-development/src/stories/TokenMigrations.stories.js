import React, { useState } from 'react'
import styled from 'styled-components'
import { Page } from '../doc-components'
import CopyIcon from '../icons/copy'
import { tokens } from '../styles/tokens'
import { storybookRoutePaths } from './storybookRoutes'

const Section = styled.section`
  display: grid;
  gap: 8px;
  margin-bottom: 24px;
  max-width: 900px;
`

const Grid = styled.div`
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
`

const Panel = styled.div`
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  padding: 12px;
  background: ${tokens.background_primary};

  h3 {
    margin: 0 0 8px;
  }

  p {
    margin: 0;
  }
`

const Callout = styled.div`
  border-left: 4px solid ${tokens.color_border_focus};
  background: ${tokens.background_subtle};
  padding: 12px;
`

const CopyButton = styled.button`
  align-items: center;
  background: ${tokens.background_primary};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  cursor: pointer;
  display: inline-flex;
  font-size: 13px;
  font-weight: 700;
  gap: 6px;
  justify-self: start;
  padding: 6px 10px;

  &:hover {
    background: ${tokens.background_primary_hover};
  }

  &:focus {
    outline: 1px dashed ${tokens.color_border_focus};
    outline-offset: 3px;
  }
`

const ExampleSurface = styled.div`
  display: grid;
  gap: 10px;
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  padding: 12px;
`

const ExampleErrorText = styled.p`
  color: ${tokens.color_text_danger};
  margin: 0;
`

const ExampleErrorInput = styled.div`
  border: 2px solid ${tokens.color_border_danger};
  border-radius: 4px;
  padding: 8px;
`

const ExampleBrandButton = styled.button`
  background: ${tokens.background_brand};
  border: 0;
  border-radius: 4px;
  color: ${tokens.color_text_inverse};
  font-weight: 700;
  padding: 8px 12px;
`

const CodeBlock = styled.pre`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  font-family: Consolas, Monaco, 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  margin: 8px 0 0;
  overflow-x: auto;
  padding: 12px;
  white-space: pre-wrap;
`

const InlineCode = styled.code`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  font-family: Consolas, Monaco, 'Courier New', monospace;
  font-size: 0.95em;
  padding: 1px 4px;
`

const List = styled.ul`
  margin: 0;
  padding-left: 20px;

  li {
    line-height: 1.5;
    margin-bottom: 4px;
  }
`

const MigrationPage = ({ title, children }) => (
  <Page>
    <Section>
      <h1>
        {title}
      </h1>
      {children}
    </Section>
  </Page>
)

const useDragSafeLinkHandlers = () => {
  const [pointerStart, setPointerStart] = useState(null)
  const [isDragging, setIsDragging] = useState(false)

  const handlePointerDown = (event) => {
    setPointerStart({ x: event.clientX, y: event.clientY })
    setIsDragging(false)
  }

  const handlePointerMove = (event) => {
    if (!pointerStart) {
      return
    }

    const movedX = Math.abs(event.clientX - pointerStart.x)
    const movedY = Math.abs(event.clientY - pointerStart.y)

    if (movedX > 6 || movedY > 6) {
      setIsDragging(true)
    }
  }

  const handlePointerUp = () => {
    window.setTimeout(() => {
      setPointerStart(null)
      setIsDragging(false)
    }, 0)
  }

  const handleClick = (event) => {
    if (isDragging) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return {
    onClick: handleClick,
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
  }
}

const DragSafeLink = ({ href, children }) => (
  <a
    href={href}
    {...useDragSafeLinkHandlers()}
  >
    {children}
  </a>
)

const CliLink = () => <DragSafeLink
  href={storybookRoutePaths.staplesUiCliOverview}
>
  Staples UI CLI
</DragSafeLink>

const ColorTokensLink = () => <DragSafeLink
  href={storybookRoutePaths.utilitiesColorsContextualTokens}
>
  color token docs
</DragSafeLink>

const CliNote = () => (
  <p>
    See the
    {' '}
    <CliLink />
    {' '}
    page for command setup and the full command reference.
  </p>
)

const ColorTokenNote = () => (
  <p>
    See the
    {' '}
    <ColorTokensLink />
    {' '}
    for color roles and token selection guidance.
  </p>
)

const copyText = (value, onCopied) => {
  if (navigator?.clipboard?.writeText) {
    navigator.clipboard.writeText(value).then(() => onCopied(true))

    return
  }

  const textarea = document.createElement('textarea')

  textarea.value = value
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
  onCopied(true)
}

const contextualTokenMigrationMarkdown = `# Compatible Contextual Token Migration

This repo is migrating Staples UI color usage to contextual color tokens.

Temporary review file:

\`\`\`
token-migration-review.md
\`\`\`

Create this file in the repo root if it does not already exist. Append anything uncertain instead of guessing.

## Goal

Replace existing Staples UI base color tokens, legacy color variables, and hard-coded colors with contextual
tokens when the rendered color stays the same.

Use contextual tokens for:
- text
- icons
- borders
- backgrounds
- interactive states
- status messaging
- brand surfaces

Use base palette tokens only when no contextual token describes the role.

## Imports

Use the combined Staples UI token import:

\`\`\`js
import { tokens } from 'staples-ui/dist/styles/tokens'
\`\`\`

For SCSS:

\`\`\`scss
@import 'staples-ui/dist/styles/tokens/tokens';
\`\`\`

## Key rule

Do not replace by color value alone. The same color can map to different contextual tokens depending on where it
is used.

Example:

\`\`\`js
// Error text
tokens.color_text_danger

// Error border
tokens.color_border_danger

// Brand action background
tokens.background_brand
\`\`\`

## Compatible-only boundary

This pass should not intentionally change rendered colors.

If the best contextual token changes the rendered color, do not make that change in this pass. Add it to a review
list for the separate Contextual Token Color Updates migration.

If you are unsure which contextual token to use, leave the usage unchanged for now.

Add an entry to \`token-migration-review.md\` with the file path, current value, UI role if known, and the question
that needs UX or platform review.

## Workflow

1. Sweep the full repository for base color tokens, legacy color variables, and hard-coded colors.
2. Replace clear text, icon, border, background, status, state, and brand usages with contextual tokens only when
   the rendered color stays the same.
3. Keep rendered colors the same for the compatible pass.
4. Leave uncertain choices unchanged and append them to \`token-migration-review.md\`.
5. Review disabled, danger, warning, success, focus, link, selected, and brand states.
6. Run lint/tests and visually validate high-priority screens.
7. Final review pass will use \`token-migration-review.md\` plus a fresh repo sweep.

## Output expected

- Updated JS and SCSS token references.
- \`token-migration-review.md\` entries for unmatched colors, unclear usages, and color-changing candidates.
- No broad one-token replacement for every matching color value.`

const tokenFinalReviewMarkdown = `# Token Final Review

Run this after the token migration passes are complete.

Input review file:

\`\`\`
token-migration-review.md
\`\`\`

## Goal

Find remaining color, typography, and elevation usage that did not cleanly migrate to Staples UI tokens.

This pass is not for guessing. It reads the temporary review notes from earlier migration passes, performs a fresh
repo sweep, and creates the final review list for UX and platform follow-up.

## Look for

- hard-coded colors
- colors that do not match any Staples UI token
- base color tokens left behind because no contextual token fit
- uncertain contextual token choices
- intentional color-changing candidates
- hard-coded typography values with no clear token/style match
- hard-coded shadows with no clear elevation token match

## Workflow

1. Read \`token-migration-review.md\` if it exists.
2. Sweep the full repository after the migration passes are complete.
3. Do not force a token when the UI role or value does not fit the library.
4. Leave uncertain code unchanged.
5. Create or update the review list with file path, line, current value, UI role, and suggested question for UX.
6. Group findings by product surface or component when possible.
7. Review the list with UX and platform before making follow-up token/library changes.

## Output expected

- A final UX review list based on \`token-migration-review.md\` and the final repo sweep.
- No broad replacements.
- No invented token names.
- Clear notes for values that may need new Staples UI tokens or design guidance.`

const typographyMigrationMarkdown = `# Typography Token Migration

Run this as a repository-wide AI-assisted migration.

Temporary review file:

\`\`\`
token-migration-review.md
\`\`\`

## Goal

Replace hard-coded typography declarations with Staples UI typography tokens, typography style objects, or existing
typography helpers when the token clearly matches the text role.

## Use tokens/helpers for

- headings
- body copy
- compact body copy
- detail text
- price text
- links
- labels and helper text

## Key rule

Do not replace typography by matching one CSS value alone.

A font size, line height, or weight only makes sense as part of a text style and hierarchy.

Only apply a typography token when the full style and role are a clear match. Do not apply close-enough changes
that alter size, line height, weight, spacing, wrapping, hierarchy, or responsive behavior.

## JavaScript examples

\`\`\`js
import { tokens } from 'staples-ui/dist/styles/tokens'

const titleStyles = {
  ...tokens.title_bold_05,
  color: tokens.color_text_primary,
}
\`\`\`

## SCSS examples

\`\`\`scss
@import 'staples-ui/dist/styles/tokens/tokens';

.title {
  @each $property, $value in $title_bold_05 {
    #{$property}: $value;
  }
}
\`\`\`

## Workflow

1. Sweep the full repository for hard-coded typography declarations.
2. Replace clear matches where the token describes the text role and hierarchy.
3. Leave uncertain choices and close-but-different matches unchanged.
4. Append uncertain choices to \`token-migration-review.md\`.
5. Validate wrapping, truncation, vertical spacing, and responsive breakpoints.

## Output expected

- Updated JS and SCSS typography references.
- \`token-migration-review.md\` entries for unclear typography choices, including current value, closest token
  candidate if one exists, expected visual difference, and UX/platform question.
- No broad replacement based only on one matching font value.`

const elevationMigrationMarkdown = `# Elevation Token Migration

Run this as a repository-wide AI-assisted migration.

Temporary review file:

\`\`\`
token-migration-review.md
\`\`\`

## Goal

Replace hard-coded shadows with Staples UI elevation tokens when the token clearly matches the surface role.

## Use elevation tokens for

- popovers
- drawers
- modals
- bottom sheets
- sticky headers or footers
- raised cards or panels

## Key rule

Do not replace shadows by matching a value alone.

Elevation communicates depth, layering, and interaction state. Decorative shadows or custom effects may not belong
to the elevation token system.

Only apply an elevation token when the surface role and visual depth are a clear match. Do not apply close-enough
changes that alter blur, spread, offset, opacity, layering, or perceived depth.

## JavaScript examples

\`\`\`js
import { tokens } from 'staples-ui/dist/styles/tokens'

const popoverStyles = {
  boxShadow: tokens.elevation_04,
}
\`\`\`

## SCSS examples

\`\`\`scss
@import 'staples-ui/dist/styles/tokens/tokens';

.popover {
  box-shadow: $elevation_04;
}
\`\`\`

## Workflow

1. Sweep the full repository for hard-coded \`box-shadow\` values.
2. Replace clear matches where the token describes the surface depth.
3. Leave decorative, uncertain, and close-but-different shadows unchanged.
4. Append uncertain choices to \`token-migration-review.md\`.
5. Validate overlay, sticky, modal, and raised surfaces visually.

## Output expected

- Updated JS and SCSS elevation references.
- \`token-migration-review.md\` entries for unclear shadows, including current value, closest token candidate if one
  exists, expected visual difference, and UX/platform question.
- No broad replacement based only on a matching shadow value.`

const CopyMarkdownButton = ({ value }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    copyText(value, setCopied)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <CopyButton
      aria-label="Copy token migration markdown"
      onClick={handleCopy}
      type="button"
    >
      <CopyIcon
        size={16}
        color="color_icon_primary"
      />
      {copied ? 'Copied' : 'Copy .md'}
    </CopyButton>
  )
}

const ContextualTokenGuidance = () => (
  <>
    <h2>
      Why context matters
    </h2>
    <p>
      The same old color can appear in different UI roles. Do not replace every matching color with one token. Inspect the surface first, then choose the contextual token for that role.
    </p>
    <Grid>
      <Panel>
        <h3>
          Same color, different roles
        </h3>
        <ExampleSurface>
          <ExampleErrorText>
            Enter a valid email address.
          </ExampleErrorText>
          <ExampleErrorInput>
            Email address
          </ExampleErrorInput>
          <ExampleBrandButton
            type="button"
          >
            Add to cart
          </ExampleBrandButton>
        </ExampleSurface>
      </Panel>
      <Panel>
        <h3>
          Token choices
        </h3>
        <CodeBlock>
          {`Error text
tokens.color_text_danger

Error border
tokens.color_border_danger

Primary brand action
tokens.background_brand`}
        </CodeBlock>
      </Panel>
    </Grid>
    <h2>
      How to migrate
    </h2>
    <p>
      Run this as a repository-wide migration. Use the guidance here to update clear text, icon, border, background, state, status, and brand usages across the codebase. Add uncertain choices to
      {' '}
      <InlineCode>
        token-migration-review.md
      </InlineCode>
      {' '}
      instead of stopping the sweep.
    </p>
    <Callout>
      Leave uncertain choices unchanged for now. Use the final review pass to list unmatched colors, unclear usages, and color-changing candidates for UX review.
    </Callout>
    <h2>
      AI migration .md
    </h2>
    <p>
      Use this markdown as the repository-level instruction file or prompt for the compatible pass. Color-changing contextual updates belong in the separate color updates migration.
    </p>
    <CopyMarkdownButton
      value={contextualTokenMigrationMarkdown}
    />
    <CodeBlock>
      {contextualTokenMigrationMarkdown}
    </CodeBlock>
  </>
)

export const TokenFinalReview = () => (
  <MigrationPage
    title="Token Final Review"
  >
    <p>
      Run this after the migration passes. The goal is to read
      {' '}
      <InlineCode>
        token-migration-review.md
      </InlineCode>
      , sweep the repo for anything that did not cleanly fit the current Staples UI token library, and prepare the final UX review list.
    </p>
    <Grid>
      <Panel>
        <h3>
          Review list should include
        </h3>
        <List>
          <li>
            Remaining hard-coded colors, typography, or shadows.
          </li>
          <li>
            Colors that do not match the Staples UI token library.
          </li>
          <li>
            Base color tokens left because no contextual token fit.
          </li>
          <li>
            Uncertain contextual choices or color-changing candidates.
          </li>
        </List>
      </Panel>
      <Panel>
        <h3>
          For each finding
        </h3>
        <List>
          <li>
            File path and line.
          </li>
          <li>
            Current value or token.
          </li>
          <li>
            UI role or product surface.
          </li>
          <li>
            Question for UX or platform.
          </li>
        </List>
      </Panel>
    </Grid>
    <Callout>
      Do not invent token names or force a replacement. This step is for surfacing gaps in the current library and deciding whether UX guidance or new Staples UI tokens are needed.
    </Callout>
    <h2>
      Final review .md
    </h2>
    <p>
      Use this markdown as the repository-level instruction file or prompt for the final review pass.
    </p>
    <CopyMarkdownButton
      value={tokenFinalReviewMarkdown}
    />
    <CodeBlock>
      {tokenFinalReviewMarkdown}
    </CodeBlock>
    <h2>
      Sign off
    </h2>
    <List>
      <li>
        Final review list is complete for the repository.
      </li>
      <li>
        UX/platform owners have reviewed or accepted the follow-up list.
      </li>
      <li>
        No uncertain usages were silently changed.
      </li>
    </List>
  </MigrationPage>
)

export const LegacyColorMigration = () => (
  <MigrationPage
    title="Old Color Names"
  >
    <p>
      Replace legacy color names with generated token names. This pass is for value-preserving replacements.
    </p>
    <CliNote />
    <ColorTokenNote />
    <Grid>
      <Panel>
        <h3>
          JavaScript
        </h3>
        <CodeBlock>
          {`// Before
import { colors } from 'staples-ui/dist/styles/colors'

colors.link_blue

// After
import { tokens } from 'staples-ui/dist/styles/tokens'

tokens.color_text_link`}
        </CodeBlock>
      </Panel>
      <Panel>
        <h3>
          SCSS
        </h3>
        <CodeBlock>
          {`// Before
$staples_red

// After
$brand_primary`}
        </CodeBlock>
      </Panel>
      <Panel>
        <h3>
          Command
        </h3>
        <CodeBlock>
          {`sui-cli-tokens-migrate --legacy-variables src
sui-cli-tokens-migrate --fix --legacy-variables src`}
        </CodeBlock>
      </Panel>
    </Grid>
    <Callout>
      This migration changes old color names to current token names. The rendered color should stay the same.
    </Callout>
    <h2>
      Sign off
    </h2>
    <List>
      <li>
        Diff only contains expected token-name replacements.
      </li>
      <li>
        High-priority screens still match current visuals.
      </li>
    </List>
  </MigrationPage>
)

export const ContextualTokensCompatible = () => (
  <MigrationPage
    title="Contextual Tokens: Compatible"
  >
    <p>
      Move color usage to contextual tokens when the rendered color stays the same. This is a role cleanup, not a script-driven rename.
    </p>
    <ColorTokenNote />
    <Grid>
      <Panel>
        <h3>
          JavaScript
        </h3>
        <CodeBlock>
          {`// Before
import { tokens } from 'staples-ui/dist/styles/tokens'

const HelperText = styled.p\`
  color: \${tokens.color_gray_600};
\`

const Divider = styled.hr\`
  border-color: \${tokens.color_gray_600};
\`

// After
const HelperText = styled.p\`
  color: \${tokens.color_text_subtle};
\`

const Divider = styled.hr\`
  border-color: \${tokens.color_border_boldest};
\``}
        </CodeBlock>
      </Panel>
      <Panel>
        <h3>
          SCSS
        </h3>
        <CodeBlock>
          {`// Before
.helperText {
  color: $color_gray_600;
}

.divider {
  border-color: $color_gray_600;
}

// After
.helperText {
  color: $color_text_subtle;
}

.divider {
  border-color: $color_border_boldest;
}`}
        </CodeBlock>
      </Panel>
    </Grid>
    <Callout>
      There is no dedicated CLI script for this contextual migration. Review the UI role, choose the contextual token, and validate the screen.
    </Callout>
    <ContextualTokenGuidance />
    <h2>
      Sign off
    </h2>
    <List>
      <li>
        The new token describes the UI role.
      </li>
      <li>
        The rendered color stays the same.
      </li>
      <li>
        High-priority screens still match current visuals.
      </li>
    </List>
  </MigrationPage>
)

export const ContextualTokenColorUpdates = () => (
  <MigrationPage
    title="Contextual Tokens: Color Updates"
  >
    <p>
      Move usages to contextual tokens where the current design intent may use a different color than the old value.
    </p>
    <ColorTokenNote />
    <Grid>
      <Panel>
        <h3>
          JavaScript
        </h3>
        <CodeBlock>
          {`// Same old color, two different roles.
import { tokens } from 'staples-ui/dist/styles/tokens'

const ErrorText = styled.p\`
  color: \${tokens.color_red_600};
\`

const ErrorField = styled.div\`
  border-color: \${tokens.color_red_600};
\`

// After
const ErrorText = styled.p\`
  color: \${tokens.color_text_danger};
\`

const ErrorField = styled.div\`
  border-color: \${tokens.color_border_danger};
\``}
        </CodeBlock>
      </Panel>
      <Panel>
        <h3>
          SCSS
        </h3>
        <CodeBlock>
          {`// Same old color, two different roles.
.errorText {
  color: $color_red_600;
}

.errorField {
  border-color: $color_red_600;
}

// After
.errorText {
  color: $color_text_danger;
}

.errorField {
  border-color: $color_border_danger;
}`}
        </CodeBlock>
      </Panel>
      <Panel>
        <h3>
          How to work
        </h3>
        <p>
          Review the UI surface and choose the token by role: text, icon, border, background, state, or brand.
        </p>
      </Panel>
    </Grid>
    <Callout>
      Do not bulk-approve color-update findings. These can change rendered color and need design/QA review.
    </Callout>
    <ContextualTokenGuidance />
    <h2>
      Sign off
    </h2>
    <List>
      <li>
        Token choice matches the UI role, not only the old color value.
      </li>
      <li>
        Updated screens match approved comps or current design guidance.
      </li>
      <li>
        Regression risk is reviewed for alerts, errors, disabled states, focus, and links.
      </li>
    </List>
  </MigrationPage>
)

export const TypographyTokenMigration = () => (
  <MigrationPage
    title="Typography Tokens"
  >
    <p>
      Replace hard-coded typography values with typography tokens or existing typography helpers where they clearly match the intended text role and hierarchy.
    </p>
    <Grid>
      <Panel>
        <h3>
          JavaScript
        </h3>
        <CodeBlock>
          {`// Before
{
  fontSize: 16,
  lineHeight: '24px',
  fontWeight: 700
}

// After
tokens.title_bold_05`}
        </CodeBlock>
      </Panel>
      <Panel>
        <h3>
          SCSS
        </h3>
        <CodeBlock>
          {`// Before
font-size: 16px;
line-height: 24px;
font-weight: 700;

// After
@include typography(h4);`}
        </CodeBlock>
      </Panel>
      <Panel>
        <h3>
          AI migration .md
        </h3>
        <p>
          Use this markdown as the repository-level instruction file or prompt.
        </p>
        <CopyMarkdownButton
          value={typographyMigrationMarkdown}
        />
      </Panel>
    </Grid>
    <Callout>
      There is no recommended script for this migration. Choose the token by text role and hierarchy, leave uncertain or close-but-different choices unchanged, and add them to
      {' '}
      <InlineCode>
        token-migration-review.md
      </InlineCode>
      .
    </Callout>
    <CodeBlock>
      {typographyMigrationMarkdown}
    </CodeBlock>
    <h2>
      Sign off
    </h2>
    <List>
      <li>
        Text role and hierarchy still match the design.
      </li>
      <li>
        Wrapping, truncation, and vertical spacing are unchanged unless the comp requires it.
      </li>
      <li>
        Responsive typography is checked where layouts change by breakpoint.
      </li>
    </List>
  </MigrationPage>
)

export const ElevationTokenMigration = () => (
  <MigrationPage
    title="Elevation Tokens"
  >
    <p>
      Replace hard-coded shadows with elevation tokens when the shadow clearly matches a supported surface role.
    </p>
    <Grid>
      <Panel>
        <h3>
          JavaScript
        </h3>
        <CodeBlock>
          {`// Before
boxShadow: '0 4px 16px rgba(0, 0, 0, 0.16)'

// After
boxShadow: tokens.elevation_04`}
        </CodeBlock>
      </Panel>
      <Panel>
        <h3>
          SCSS
        </h3>
        <CodeBlock>
          {`// Before
box-shadow: 0 4px 16px rgba(0, 0, 0, 0.16);

// After
box-shadow: $elevation_04;`}
        </CodeBlock>
      </Panel>
      <Panel>
        <h3>
          AI migration .md
        </h3>
        <p>
          Use this markdown as the repository-level instruction file or prompt.
        </p>
        <CopyMarkdownButton
          value={elevationMigrationMarkdown}
        />
      </Panel>
    </Grid>
    <Callout>
      Use elevation tokens for intended surface depth, such as popovers, drawers, sticky footers, or raised cards. Do not replace decorative, uncertain, or close-but-different shadows blindly. Add those to
      {' '}
      <InlineCode>
        token-migration-review.md
      </InlineCode>
      .
    </Callout>
    <CodeBlock>
      {elevationMigrationMarkdown}
    </CodeBlock>
    <h2>
      Sign off
    </h2>
    <List>
      <li>
        Shadow still communicates the correct depth and state.
      </li>
      <li>
        Overlay, sticky, and modal surfaces remain visually separated.
      </li>
      <li>
        Any multiple-choice shadow match is reviewed manually.
      </li>
    </List>
  </MigrationPage>
)

export const TokenMigrationOverview = () => (
  <MigrationPage
    title="Token Migration Overview"
  >
    <p>
      Use the focused migration pages from the status tracker. The
      {' '}
      <CliLink />
      {' '}
      page has the full command reference.
    </p>
    <List>
      <li>
        <DragSafeLink
          href={storybookRoutePaths.tokenLegacyColorMigration}
        >
          Legacy color migration
        </DragSafeLink>
      </li>
      <li>
        <DragSafeLink
          href={storybookRoutePaths.tokenContextualColorUpdates}
        >
          Contextual color migration
        </DragSafeLink>
      </li>
      <li>
        <DragSafeLink
          href={storybookRoutePaths.tokenTypographyMigration}
        >
          Typography migration
        </DragSafeLink>
      </li>
      <li>
        <DragSafeLink
          href={storybookRoutePaths.tokenElevationMigration}
        >
          Elevation migration
        </DragSafeLink>
      </li>
      <li>
        <DragSafeLink
          href={storybookRoutePaths.tokenFinalReview}
        >
          Final review
        </DragSafeLink>
      </li>
      <li>
        Old color names use the CLI because they are known value-preserving mappings.
      </li>
      <li>
        Contextual color, typography, and elevation migrations use copyable guidance because the right token depends on UI role.
      </li>
      <li>
        Color updates, typography, and elevation choices need visual review before sign off.
      </li>
      <li>
        Run the consuming app's normal lint, tests, and high-priority visual checks before sign off.
      </li>
    </List>
  </MigrationPage>
)

export default {
  component: TokenMigrationOverview,
  title: 'Documentation/Migrations/Token Migrations',
  tags: ['!autodocs', 'internal'],
}
