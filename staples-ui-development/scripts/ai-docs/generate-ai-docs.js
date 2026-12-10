/* eslint-disable no-console */

const fs = require('fs')
const path = require('path')
const { generateComponentDocs } = require('./component-docs-v2')
const { OUTPUT_DIR, OUTPUT_DIR_NAME, MASTER_FILE, PACKAGE_NAME, PACKAGE_ROOT_PATH, PACKAGE_DOCS_PATH } = require('./config')
const { writeFile, normalizeOutput, getRelative } = require('./file-utils')
const { generateFormDoc } = require('./form-docs-v2')
const { generateTokenDoc } = require('./token-docs-v2')
function ensureCleanOutputDir() {
  fs.mkdirSync(OUTPUT_DIR, {
    recursive: true,
  })
}

function generateMasterDoc(componentDocs) {
  let output = `# UXE AI Component Guide

This is the lightweight entry file for AI tools integrating with the UXE component library.

This package is installed directly under:

\`\`\`txt
${PACKAGE_ROOT_PATH}
\`\`\`

The detailed generated docs live in:

\`\`\`txt
${PACKAGE_DOCS_PATH}
\`\`\`

## How AI Should Use This

1. Use this file first to identify the component, form integration, or token area you need.
2. For form integrations, open \`${PACKAGE_DOCS_PATH}/forms.md\`.
3. For design values, open \`${PACKAGE_DOCS_PATH}/tokens.md\`.
4. For component usage, open the matching component doc from \`${PACKAGE_DOCS_PATH}\`.
5. Use the documented direct source import, props, and example.
6. Do not import components from the package barrel, such as \`import { Button } from '${PACKAGE_NAME}'\`.
7. Do not invent props that are not documented.
8. Prefer staples-ui components over raw HTML.
9. Prefer staples-ui tokens over raw colors, fonts, and custom styles.
10. Preserve accessibility props and keyboard behavior.
11. If a detailed doc cannot be opened, use this index only as a fallback and avoid guessing.

## Import Rule

Always import components from their direct dist path to preserve tree shaking.

Good:

\`\`\`js
import { Button } from '${PACKAGE_NAME}/dist/components/Button/Button'
\`\`\`

Avoid:

\`\`\`js
import { Button } from '${PACKAGE_NAME}'
\`\`\`

### Icon Import Rule

When an \`Icon\` or \`Logo\` name is known at build time, use the corresponding individual
module from \`${PACKAGE_NAME}/dist/icons\`. The name-based
\`Icon\`, \`DoubleIcon\`, and \`Logo\` components are deprecated because they load their
complete registries. When the icon changes with UI state, import the direct icons and
render them in the existing condition.

For a safe, repeatable code-migration procedure and before/after examples, read:

\`\`\`txt
${PACKAGE_DOCS_PATH}/icon-import-migration.md
\`\`\`

For normal literal names, the import path keeps the legacy name exactly: use
\`dist/icons/<icon-name>\` for \`Icon\` and \`dist/icons/logos/<logo-name>\` for \`Logo\`.
The numeric legacy name \`1099\` uses the \`Price1099Icon\` component name. Two legacy names
use readable kebab-case modules: \`sign-in or register\` becomes \`sign-in-or-register\`,
and \`Staples Protection & Support\` becomes \`staples-protection-and-support\`. Prefer
default imports so generated component-name capitalization is irrelevant.

\`\`\`js
import AccountIcon from '${PACKAGE_NAME}/dist/icons/account'
\`\`\`

### Dynamic Font Migration Rule

For a repeatable procedure for migrating brand-font CSS, including when to use a
face-specific mixin versus \`font_base\` with a numeric weight, read:

\`\`\`txt
${PACKAGE_DOCS_PATH}/dynamic-font-files-migration.md
\`\`\`

Do not write the Motiva font stack directly in application Sass. Use a Staples UI
font mixin and follow the guide's decision rules; combining a face-specific mixin
such as
\`font_bold\` with \`font-weight: 700\` is not the same as using
\`font_base\` with \`font-weight: 700\`.

## Form Rule

When integrating staples-ui form elements inside Formik forms, prefer the Formik wrapper/integration component. Do not manually wire Formik value, touched, error, and onChange unless the wrapper does not support the use case.

Detailed form integration docs:

\`\`\`txt
${PACKAGE_DOCS_PATH}/forms.md
\`\`\`

## Token Rules

Detailed token docs:

\`\`\`txt
${PACKAGE_DOCS_PATH}/tokens.md
\`\`\`

- Prefer exported staples-ui tokens before raw CSS values.
- Prefer contextual tokens over base tokens when the token describes the UI role, such as text, background, border, icon, typography style, or elevation role.
- Prefer base tokens only when no contextual token matches the design intent.
- Prefer color tokens instead of raw hex colors.
- Prefer typography style tokens instead of deprecated typography helpers. JavaScript typography style tokens are objects and can be spread into style objects or returned from styled-components interpolations.
- For one JavaScript token entry point, import \`{ tokens }\` from \`${PACKAGE_NAME}/dist/styles/tokens/tokens\`.
- For one SCSS token entry point, import \`${PACKAGE_NAME}/dist/styles/tokens/tokens.scss\`.
- Load CSS custom property definitions once from \`${PACKAGE_NAME}/dist/styles/tokens/tokens.css\`, or render \`ResetCSS\` once near the application root when using the ele-ui foundation styles.
- JavaScript and SCSS token exports resolve to raw token values for runtime compatibility; use the CSS custom-property file when styling plain CSS with \`var(--sui-...)\`.
- Do not invent token names.

## Component Index

| Component | Direct Import | Detailed Doc |
|---|---|---|
`

  componentDocs.forEach((doc) => {
    output += `| \`${doc.componentName}\` | \`${doc.importStatement}\` | \`${PACKAGE_DOCS_PATH}/${doc.fileName}\` |\n`
  })

  return output
}

function generateIconImportMigrationDoc() {
  return `# Individual icon import migration

Use this procedure when converting existing Staples UI \`Icon\`, \`DoubleIcon\`, or
\`Logo\` usages to direct modules. Direct modules include only the requested SVG
definition. The registry-backed name-based components are deprecated because they
load complete registries.

## Decide whether to migrate

Migrate every call site. When an icon changes with UI state, import each direct icon
and render it in the existing condition.

\`\`\`jsx
// Before: replace this legacy usage with a direct module.
<Icon name="account" size={24} title="Account" />

// Keep the existing UI-state condition and render direct icon components.
import CaretDownIcon from 'staples-ui/dist/icons/caret-down'
import CaretUpIcon from 'staples-ui/dist/icons/caret-up'

return isOpen ? <CaretUpIcon size={14} /> : <CaretDownIcon size={14} />
\`\`\`

## Find the exact module

Copy this file into the AI prompt before generating imports. It provides the migration
procedure, guardrails, and examples needed to convert call sites safely.

For ordinary names, the final path segment is the legacy name unchanged:

- Icons: \`staples-ui/dist/icons/<legacy-name>\`
- Logos: \`staples-ui/dist/icons/logos/<legacy-name>\`

Use the map for these naming exceptions:

| Legacy name | Direct module | Generated component |
| --- | --- | --- |
| \`1099\` | \`staples-ui/dist/icons/1099\` | \`Price1099Icon\` |
| \`sign-in or register\` | \`staples-ui/dist/icons/sign-in-or-register\` | \`SignInOrRegisterIcon\` |
| \`Staples Protection & Support\` | \`staples-ui/dist/icons/staples-protection-and-support\` | \`StaplesProtectionSupportIcon\` |

## Transform call sites

Prefer a default import. It makes the migration independent of generated component
capitalization while retaining all existing props except \`name\`.

### Static icon

\`\`\`jsx
// Before
import { Icon } from 'staples-ui/dist/components/Icon/Icon'

<Icon name="account" size={24} color="brand" title="Account" />

// After
import AccountIcon from 'staples-ui/dist/icons/account'

<AccountIcon size={24} color="brand" title="Account" />
\`\`\`

### Logo

\`\`\`jsx
// Before
import { Logo } from 'staples-ui/dist/components/Icon/Logo'

<Logo name="apple-pay" width={120} />

// After
import ApplePayLogo from 'staples-ui/dist/icons/logos/apple-pay'

<ApplePayLogo width={120} />
\`\`\`

### Double icon

\`\`\`jsx
// Before
import { DoubleIcon } from 'staples-ui/dist/components/Icon/DoubleIcon'

<DoubleIcon name="delivery-truck" size={24} />

// After
import DeliveryTruckIcon from 'staples-ui/dist/icons/delivery-truck'

<DeliveryTruckIcon size={24} />
\`\`\`

### Custom-child DoubleIcon

Use \`StackIcons\` when migrating a \`DoubleIcon\` that layers caller-supplied child
icons, including children with different sizes. It replaces that custom-child
DoubleIcon scenario without loading a registry.

\`\`\`jsx
import { StackIcons } from 'staples-ui/dist/components/Icon/StackIcons'
import AutorestockLogoTopIcon from 'staples-ui/dist/icons/autorestock-logo-top'
import AutorestockLogoBottomIcon from 'staples-ui/dist/icons/autorestock-logo-bottom'

<StackIcons>
  <AutorestockLogoTopIcon size={50} />
  <AutorestockLogoBottomIcon size={42} />
</StackIcons>
\`\`\`

## Migrate public component APIs

When a Staples UI component accepts a legacy icon-name prop and renders \`Icon\`
internally, add a direct-icon API without removing the legacy path. Choose the
new prop shape based on who owns the icon's appearance and behavior.

| Component responsibility | New prop shape | Example |
| --- | --- | --- |
| The component controls the icon's size, color, animation, or stateful behavior. | A component type: \`PropTypes.elementType\` | \`icon={CartIcon}\` |
| The component only places an icon and does not need to modify it. | A rendered element: \`PropTypes.element\` | \`icon={<CartIcon size={24} color="brand" />}\` |

\`CircleIcon\` uses a component type because it owns the icon's size, color,
animation, inversion, and hover behavior. \`ProductHighlight\` uses a rendered
element because consumers own the icon's appearance.

### Component-controlled icon: CircleIcon

\`\`\`jsx
// Before
<CircleIcon
  name="cart"
  size={24}
  iconColor="color_white"
/>

// After
import CartIcon from 'staples-ui/dist/icons/cart'

<CircleIcon
  icon={CartIcon}
  size={24}
  iconColor="color_white"
/>
\`\`\`

### Caller-configured icon: ProductHighlight

\`\`\`jsx
// Before
<ProductHighlight
  name="ink-drops"
  color="color_black"
  size={52}
/>

// After
import InkDropsIcon from 'staples-ui/dist/icons/ink-drops'

<ProductHighlight
  icon={<InkDropsIcon color="color_black" size={52} />}
/>
\`\`\`

### Caller-configured icon with animation: QuantityBadge

\`\`\`jsx
// Before
<QuantityBadge
  name="cart"
  iconColor="color_white"
  animation="pulse"
/>

// After
import CartIcon from 'staples-ui/dist/icons/cart'

<QuantityBadge
  icon={<CartIcon
    animation="pulse"
    color="color_white"
    size={20}
  />}
/>
\`\`\`

### Caller-configured title icon: Filter

\`\`\`jsx
// Before
<Filter
  title="Delivery date"
  titleIconProps={{ name: 'calendar', color: 'blue', size: 16 }}
/>

// After
import CalendarIcon from 'staples-ui/dist/icons/calendar'

<Filter
  title="Delivery date"
  titleIcon={<CalendarIcon color="blue" size={16} />}
/>
\`\`\`

### Component-controlled tile icon: VisualFilter

\`\`\`jsx
// Before
<VisualFilter.Item label="Account" mediaType="icon" iconName="account" iconColor="blue" />

// After
import AccountIcon from 'staples-ui/dist/icons/account'
<VisualFilter.Item label="Account" mediaType="icon" icon={AccountIcon} iconColor="blue" />
\`\`\`

For every component API migration:

1. Add \`icon\` and give it precedence over legacy icon props.
2. Retain the legacy props as fallbacks and mark each replaced prop with JSDoc
   \`@deprecated\` so IDEs discourage new usage.
3. Preserve legacy rendering when \`icon\` is absent.
4. Update focused tests for the direct path, direct-path precedence, and legacy
   compatibility.
5. Update the component's Storybook example and AI component documentation.
6. Add a component-specific staged release note when the public API changes;
   do not add one for mechanical internal call-site replacements.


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

## Guardrails

- Do not add or import an icons barrel; it would reintroduce all icon definitions.
- Do not import \`StaticIcon\` or raw definition JSON in consumer code. Those are
  implementation details.
- Preserve sizing, color, animation, title, \`aria-*\`, and other existing props.
- Keep aliases and rotations mapped through the generated migration map; they share
  canonical artwork intentionally.
- Do not use registry-backed name-based components. Render direct modules from the
  existing UI-state condition instead.
- Do not assume every wrapper should accept the same \`icon\` prop shape; use the
  public component API rules above.

## Verify

Confirm each migrated icon still renders correctly in its theme and state, retains
its accessible name, and has no animation regression. Compare the production bundle
when completing a repository-wide migration. Mark the Status Tracker's **Individual
Icon Imports** column complete only when every icon use is direct, including icons
selected by UI state.
`
}

function generateDynamicFontFilesMigrationDoc() {
  return `# Dynamic Font Files Migration

Use this guide when updating Staples brand typography in application Sass. It
explains what must change, the two supported coding patterns, and how to choose
between them.

This guide applies to Staples brand text. Do not replace intentionally different
font families, such as a code font, an accessibility-specific face, or a third-party
brand font, without confirming their purpose.

## The required outcome

Every selector that uses the Staples brand font must get its font family from a
Staples UI mixin. Do not write the Motiva font stack directly in application Sass.

For example, this code hard-codes the brand font stack and needs to be migrated:

\`\`\`scss
.promoTitle {
  font-family: Motiva, Helvetica, Arial, sans-serif;
  font-weight: 700;
}
\`\`\`

The mixin keeps the brand family and its fallback stack under Staples UI's control.
If the design system later replaces Motiva with another font, applications using
the mixins can receive that change through a Staples UI update instead of requiring
each team to find and replace copied font names.

## Rule levels

| Level             | Guidance                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| Required          | Use a Staples UI font mixin instead of writing a Staples brand \`font-family\` value directly.                     |
| Supported         | Use either a face-specific mixin, or \`font_base\` with CSS weight and style.                                      |
| Avoid             | Do not combine a face-specific mixin with a numeric weight or style that tries to select the face a second time. |
| Context dependent | A project can use both supported patterns, provided each selector uses one clear font-selection pattern.         |

## Choose one pattern for each selector

The two patterns below are both valid. They can coexist in the same project or
stylesheet when their contexts differ. Within one selector, use one pattern unless
there is a documented and tested exception.

### Pattern A: face-specific mixin

Use a face-specific mixin when the selector always uses a known face, such as bold,
and nearby code follows the same convention.

\`\`\`scss
.promoTitle {
  @include font_bold;
}
\`\`\`

The mixin already selects a specific family, such as \`Motiva-Bold\`. Do not add a
numeric \`font-weight\` that asks the browser to select bold again:

\`\`\`scss
// Avoid: the face-specific mixin already selects the bold face.
.promoTitle {
  @include font_bold;
  font-weight: 700;
}
\`\`\`

The legacy face-specific families are registered separately and do not expose their
files as numeric weights of one base family. Adding \`font-weight: 700\` to
\`font_bold\` may look correct, but it asks the browser to resolve or synthesize a
weight within a family that is already bold. That extra instruction is unnecessary
and can produce inconsistent results between browsers or devices.

### Pattern B: base mixin with CSS weight and style

Use \`font_base\` with a numeric \`font-weight\` and, when needed, \`font-style\`
when the selector intentionally expresses typography through standard CSS
properties or nearby code already follows this base-family pattern.

\`\`\`scss
.promoTitle {
  @include font_base;
  font-weight: 700;
}

.emphasizedMessage {
  @include font_base;
  font-style: italic;
  font-weight: 500;
}
\`\`\`

This is the pattern that directly uses the dynamic font-file registry. The
\`font_base\` mixin supplies the base \`Motiva\` family, and the CSS weight and style
select the intended file.

Applying a numeric weight with \`font_base\` is expected; it is not the same as
applying one after \`font_bold\`, \`font_medium\`, or another named mixin.

## Equivalent implementations

| Intended style | Pattern A: face-specific mixin | Pattern B: base mixin                                       |
| -------------- | ------------------------------ | ----------------------------------------------------------- |
| Regular        | \`@include font_base;\`          | \`@include font_base;\`                                       |
| Regular italic | \`@include font_italic;\`        | \`@include font_base; font-style: italic; font-weight: 400;\` |
| Light          | \`@include font_light;\`         | \`@include font_base; font-weight: 300;\`                     |
| Medium         | \`@include font_medium;\`        | \`@include font_base; font-weight: 500;\`                     |
| Bold           | \`@include font_bold;\`          | \`@include font_base; font-weight: 700;\`                     |
| Extra bold     | \`@include font_extra_bold;\`    | \`@include font_base; font-weight: 800;\`                     |
| Black          | \`@include font_black;\`         | \`@include font_base; font-weight: 900;\`                     |

For an italic face not shown in the table, use the matching face-specific mixin or
add \`font-style: italic\` to the base-mixin pattern.

## How to choose during a migration

Start with the approved Figma comp and the selector's purpose, then review the
surrounding stylesheet and project conventions. This is not always a mechanical
one-for-one replacement.

Choose Pattern A when:

- the selector has a fixed, well-known visual role;
- surrounding selectors use named font mixins consistently; or
- the least-risk change is to replace only a raw brand font stack with the equivalent
  named mixin.

Choose Pattern B when:

- the selector's intended weight or style is already represented by CSS properties;
- the project or local stylesheet consistently uses \`font_base\` with CSS weight
  and style;
- a dynamic state, token, or variant changes the intended weight or style; or
- a reported issue suggests that the browser was synthesizing or interpolating a
  weight instead of loading the intended file.

If a contextual typography mixin already expresses the intended role, prefer it
over either low-level pattern. Do not copy a raw font-family value from Figma into
application Sass.

### Common starting points

| Existing code                                       | Likely migration                                                                 | What to confirm                                                                   |
| --------------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Raw Motiva stack with a fixed weight                | Equivalent face-specific mixin, or \`font_base\` plus that weight                  | Which pattern the surrounding code uses and whether it matches the Figma comp     |
| Supported face-specific mixin by itself             | Usually no code change                                                           | The rendered result still matches the Figma comp                                  |
| \`font_base\` with a numeric weight or style          | Usually no code change                                                           | The numeric value represents the intended file                                    |
| Face-specific mixin plus numeric weight or style    | Remove the redundant property, or convert the selector fully to the base pattern | Whether the property is intentional and tested rather than accidental duplication |
| Weight or style changes by state, token, or variant | \`font_base\` with CSS weight and style                                            | Every state resolves to an available font file                                    |

## Migration workflow

1. Search the affected scope for brand \`font-family\` values written directly and for
   named-mixin plus numeric-weight combinations.
2. Preserve an existing supported named mixin unless there is a reason to move that
   selector to the base-mixin pattern.
3. Replace each hard-coded Staples brand font stack with the context-appropriate
   Pattern A or Pattern B.
4. Compare the enabled result with the approved Figma comp. A production
   before-and-after view can help diagnose the rollout effect, but it is not the
   approval reference.
5. Check the selectors involved in reported visual, wrapping, spacing, or weight
   issues. Make the smallest change that resolves the actual problem.

## Verification notes

The Dynamic Font Files browser helper is a client-side comparison mechanism. It
temporarily registers weighted and italic \`@font-face\` rules after a cookie-gated
reload. The production rollout will instead include those rules in the normal
font-face registry; consuming applications should not add logic for the cookie.

When the affected flow is sensitive to typography, consider the supported browsers
and devices selected by the team. Browser-synthesized or interpolated weights can
vary between environments. Font loading can also cause a brief cumulative layout
shift (CLS) while fallback text is replaced; existing font-loading performance work
should already mitigate that risk, so it is a verification point rather than an
expected regression.

For the rollout controls and detailed comparison guidance, see the Dynamic Font
Files Migration and Staples UI API pages in Storybook.
`
}

function generateGuide() {
  const componentDocs = generateComponentDocs()
  const generatedFiles = new Map(componentDocs.map((doc) => [path.join(OUTPUT_DIR, doc.fileName), doc.content]))
  generatedFiles.set(path.join(OUTPUT_DIR, 'forms.md'), generateFormDoc())
  generatedFiles.set(path.join(OUTPUT_DIR, 'tokens.md'), generateTokenDoc())
  generatedFiles.set(path.join(OUTPUT_DIR, 'icon-import-migration.md'), generateIconImportMigrationDoc())
  generatedFiles.set(path.join(OUTPUT_DIR, 'dynamic-font-files-migration.md'), generateDynamicFontFilesMigrationDoc())
  generatedFiles.set(MASTER_FILE, generateMasterDoc(componentDocs))

  if (process.argv.includes('--check')) {
    const expectedOutputNames = new Set([...generatedFiles.keys()].filter((filePath) => path.dirname(filePath) === OUTPUT_DIR).map((filePath) => path.basename(filePath)))
    const staleFiles = [...generatedFiles.entries()].filter(([filePath, content]) => !fs.existsSync(filePath) || fs.readFileSync(filePath, 'utf8') !== normalizeOutput(content)).map(([filePath]) => getRelative(filePath))
    const extraFiles = fs.existsSync(OUTPUT_DIR)
      ? fs
          .readdirSync(OUTPUT_DIR)
          .filter((fileName) => fileName.endsWith('.md') && !expectedOutputNames.has(fileName))
          .map((fileName) => `${OUTPUT_DIR_NAME}/${fileName}`)
      : []

    if (staleFiles.length || extraFiles.length) {
      throw new Error(`AI docs are stale. Run npm run ai.\n${[...staleFiles, ...extraFiles].map((file) => `- ${file}`).join('\n')}`)
    }
    console.log('AI docs are current.')
    return
  }

  ensureCleanOutputDir()

  const expectedOutputNames = new Set([...generatedFiles.keys()].filter((filePath) => path.dirname(filePath) === OUTPUT_DIR).map((filePath) => path.basename(filePath)))
  fs.readdirSync(OUTPUT_DIR)
    .filter((fileName) => fileName.endsWith('.md') && !expectedOutputNames.has(fileName))
    .forEach((fileName) =>
      fs.rmSync(path.join(OUTPUT_DIR, fileName), {
        force: true,
        maxRetries: 5,
        retryDelay: 100,
      })
    )

  generatedFiles.forEach((content, filePath) => {
    writeFile(filePath, content)
  })

  console.log(`Generated ${getRelative(MASTER_FILE)}`)
  console.log(`Generated ${componentDocs.length} component docs in ${OUTPUT_DIR_NAME}`)
  console.log(`Generated ${OUTPUT_DIR_NAME}/forms.md`)
  console.log(`Generated ${OUTPUT_DIR_NAME}/tokens.md`)
}

generateGuide()
