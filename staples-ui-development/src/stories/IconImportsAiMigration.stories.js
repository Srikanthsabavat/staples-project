import React, { useState } from 'react'
import styled from 'styled-components'
import { Page } from '../doc-components'
import CopyIcon from '../icons/copy'
import { tokens } from '../styles/tokens'
import { storybookRoutePaths } from './storybookRoutes'

const Section = styled.section`
  display: grid;
  gap: 12px;
  max-width: 900px;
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

const CodeBlock = styled.pre`
  background: ${tokens.color_gray_100};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  font-family: Consolas, Monaco, 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
  margin: 0;
  overflow-x: auto;
  padding: 12px;
  white-space: pre-wrap;
`

const aiMigrationMarkdown = `# Staples UI individual icon import migration

Migrate this application away from Staples UI's registry-backed, name-based icon APIs to direct per-icon modules. The goal is to reduce the application bundle by loading only the SVG artwork each screen renders.

## Scope

Find imports and usages of these deprecated APIs:

- \`Icon\` from \`staples-ui/dist/components/Icon/Icon\`
- \`DoubleIcon\` from \`staples-ui/dist/components/Icon/DoubleIcon\`
- \`Logo\` from \`staples-ui/dist/components/Icon/Logo\`

Replace them with direct default imports. Do not change visual behavior, accessibility behavior, or existing UI-state conditions.

## Direct import rules

- For \`<Icon name="account" />\`, import \`AccountIcon\` from \`staples-ui/dist/icons/account\` and render \`<AccountIcon />\`.
- For \`<Logo name="apple-pay" />\`, import \`ApplePayLogo\` from \`staples-ui/dist/icons/logos/apple-pay\` and render \`<ApplePayLogo />\`.
- Keep the legacy \`name\` exactly as written in the final import-path segment, including hyphens, underscores, and capitalization. Use the Storybook migration catalog for aliases and exceptions.
- Preserve every prop other than \`name\`, including \`size\`, \`color\`, \`title\`, \`aria-*\`, \`id\`, \`className\`, \`disabled\`, and \`customCSS\`.
- Use default imports. Do not add an icon barrel, import icons from the package root, or dynamically import a whole icon directory.

## Examples

\`\`\`jsx
// Before
import { Icon } from 'staples-ui/dist/components/Icon/Icon'
<Icon name="account" size={24} title="Account" />

// After
import AccountIcon from 'staples-ui/dist/icons/account'
<AccountIcon size={24} title="Account" />
\`\`\`

For a UI-state icon, keep the condition and import every possible direct module:

\`\`\`jsx
import CaretDownIcon from 'staples-ui/dist/icons/caret-down'
import CaretUpIcon from 'staples-ui/dist/icons/caret-up'

{isOpen ? <CaretUpIcon size={14} /> : <CaretDownIcon size={14} />}
\`\`\`

For a custom-child \`DoubleIcon\` that layers caller-supplied icons, use \`StackIcons\` with direct modules. Preserve child order, sizes, colors, and surrounding markup:

\`\`\`jsx
import { StackIcons } from 'staples-ui/dist/components/Icon/StackIcons'
import AutorestockLogoTopIcon from 'staples-ui/dist/icons/autorestock-logo-top'
import AutorestockLogoBottomIcon from 'staples-ui/dist/icons/autorestock-logo-bottom'

<StackIcons>
  <AutorestockLogoTopIcon size={50} />
  <AutorestockLogoBottomIcon size={42} />
</StackIcons>
\`\`\`

## Public component API migrations

When a library component accepts a legacy icon name and renders \`Icon\` internally, introduce an \`icon\` prop while preserving the legacy API as a fallback.

- Use a component type (\`PropTypes.elementType\`, such as \`icon={CartIcon}\`) when the component must control the icon's size, color, animation, or stateful behavior. \`CircleIcon\` follows this pattern.
- Use a rendered element (\`PropTypes.element\`, such as \`icon={<CartIcon size={24} color="brand" />}\`) when callers should configure the icon themselves. \`ProductHighlight\` follows this pattern.
- Give \`icon\` precedence, preserve legacy behavior when it is absent, and mark every replaced legacy icon prop with JSDoc \`@deprecated\`.
- Add focused direct-path, precedence, and legacy-compatibility tests; update Storybook and AI component docs.
- Add a component-specific staged release note for each material public API change. Do not add one for a mechanical internal replacement only.

\`\`\`jsx
// Component-controlled icon: CircleIcon
// Before
<CircleIcon name="cart" size={24} iconColor="color_white" />

// After
import CartIcon from 'staples-ui/dist/icons/cart'
<CircleIcon icon={CartIcon} size={24} iconColor="color_white" />

// Caller-configured icon: ProductHighlight
// Before
<ProductHighlight name="ink-drops" color="color_black" size={52} />

// After
import InkDropsIcon from 'staples-ui/dist/icons/ink-drops'
<ProductHighlight icon={<InkDropsIcon color="color_black" size={52} />} />

// Caller-configured icon with animation: QuantityBadge
// Before
<QuantityBadge name="cart" iconColor="color_white" animation="pulse" />

// After
import CartIcon from 'staples-ui/dist/icons/cart'
<QuantityBadge icon={<CartIcon animation="pulse" color="color_white" size={20} />} />

// Caller-configured title icon: Filter
// Before
<Filter title="Delivery date" titleIconProps={{ name: 'calendar', color: 'blue', size: 16 }} />

// After
import CalendarIcon from 'staples-ui/dist/icons/calendar'
<Filter title="Delivery date" titleIcon={<CalendarIcon color="blue" size={16} />} />

// Component-controlled tile icon: VisualFilter
// Before
<VisualFilter.Item label="Account" mediaType="icon" iconName="account" iconColor="blue" />

// After
import AccountIcon from 'staples-ui/dist/icons/account'
<VisualFilter.Item label="Account" mediaType="icon" icon={AccountIcon} iconColor="blue" />
\`\`\`


### Other public icon APIs

| Component | Deprecated input | Direct replacement |
| --- | --- | --- |
| Dropdown (delivery variant) | deliveryIcon | icon={UnionIcon} |
| SingleDatePicker (delivery variant) | deliveryIcon | icon={DeliveryVehicleIcon} |
| Selector (icon variant) | options[].value icon name | options[].icon: AccountIcon (keep label) |
| Quantity | pricingGroup[].icon string, iconSize, iconColor | icon: <DeliveryTruckIcon size={14} color="brand" /> |
| ToggleIcon | name, icons, colors, size | Two direct child elements with size/color; preserve namedStates and onClickHandler |

Selector color options still use value; that usage is not deprecated. ToggleIcon
derives its dimensions from the active child's size when its own size is omitted.
When replacing a named toggle, copy its namedStates so callback values stay the same
(for example, play uses ['play', 'pause']).

### Numeric icon and unknown names

The text-based number icon has a direct module too:

\`\`\`jsx
import NumberIcon from 'staples-ui/dist/icons/number'

// Replaces <Icon name="number" size={40}>4.5</Icon>
<NumberIcon size={40}>4.5</NumberIcon>
\`\`\`

Use the shipped dist/icons/migration-map.json as the complete inventory. Do not
invent paths for unknown names. For application-owned dynamic names, build an
explicit map of direct imports and use NoImageIcon from dist/icons/no-image when
you need the legacy unknown-name fallback. The broken legacy alias papersize has
no direct module; choose the intended artwork explicitly.

### Bundle compatibility boundary

Using the built package in a production-mode benchmark, account, cart, search, close,
check, and the Staples logo produced 259 kB of icon-related gzip-compressed JavaScript
through the legacy APIs and 26 kB through direct imports: about 233 kB, or 90%, less
to download. The legacy path bundled 327 icon and 20 logo definitions; the direct
path bundled only the six requested definitions. Shaving nearly a quarter-megabyte of
compressed JavaScript from the primary bundle is a meaningful reduction in first-load
download, parsing, and execution work. Exact first-load savings depend on application
chunking because icons used by shared layouts or above-the-fold components may be
grouped into a common bundle that loads on every route.

Direct icon modules and StackIcons do not import the icon registry. Wrappers that
retain arbitrary legacy name props (CircleIcon, ProductHighlight, QuantityBadge,
Filter, VisualFilter, Selector, Quantity, ToggleIcon, and delivery controls) still
statically import the legacy fallback. Passing a direct icon changes rendering but
does not by itself remove that registry from a consumer bundle. Measure the final
application bundle before claiming that the complete registry has been removed.

## Safety checks

1. Do not automatically replace dynamic \`name\` expressions. List each one for manual review with its possible values.
2. Leave an icon unchanged when a direct import cannot be identified with confidence; record the file, legacy name, and reason.
3. Do not alter layout, interactions, or SVG titles and labels while changing imports.
4. Run focused tests and lint checks after migrating. Visually verify high-traffic screens that render icons.
5. Confirm no production imports remain from the three deprecated registry-backed modules unless they support an intentional backwards-compatible fallback.

## Reference

Use the Storybook Individual Icon Import Migration catalog for the searchable icon and logo mapping table.`

const copyText = (text) => {
  if (navigator?.clipboard?.writeText) {
    return navigator.clipboard.writeText(text)
  }

  const input = document.createElement('textarea')

  input.value = text
  input.setAttribute('readonly', '')
  input.style.position = 'absolute'
  input.style.left = '-9999px'
  document.body.appendChild(input)
  input.select()
  document.execCommand('copy')
  document.body.removeChild(input)

  return Promise.resolve()
}

export const IconImportsAiMigration = () => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    copyText(aiMigrationMarkdown).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <Page>
      <Section>
        <h1>
          Icon Imports AI Migration Guide
        </h1>
        <p>
          Copy this guidance into an AI coding task or save it as a repository instruction file before migrating direct icon imports.
        </p>
        <p>
          Need an individual mapping? Use the
          {' '}
          <a
            href={storybookRoutePaths.iconImportsMigration}
          >
            Individual Icon Import Migration catalog
          </a>
          .
        </p>
        <CopyButton
          aria-label="Copy icon imports AI migration guide"
          onClick={handleCopy}
          type="button"
        >
          <CopyIcon
            size={16}
            color="color_icon_primary"
          />
          {copied ? 'Copied' : 'Copy .md'}
        </CopyButton>
        <CodeBlock>
          {aiMigrationMarkdown}
        </CodeBlock>
      </Section>
    </Page>
  )
}

export default {
  component: IconImportsAiMigration,
  title: 'Documentation/Migrations/Icon Imports AI Guide',
  tags: ['!autodocs', 'internal'],
}
