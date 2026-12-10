const path = require('path')
const { TYPOGRAPHY_SECTIONS } = require('../tokens/lib/constants')
const { cssCustomPropertyName } = require('../tokens/lib/utils')
const { ROOT_DIR } = require('./config')
const { readFile, cleanValue } = require('./file-utils')

const TOKEN_JSON = path.join(ROOT_DIR, 'src/styles/tokens/tokens.json')

function collectGroups(value, pathParts = [], groups = new Map()) {
  Object.entries(value).forEach(([name, child]) => {
    const nextPath = [...pathParts, name]
    if (child && typeof child === 'object' && !Array.isArray(child)) {
      collectGroups(child, nextPath, groups)
      return
    }
    const groupName =
      pathParts.slice(0, -1).join(' / ') || pathParts[0] || 'Tokens'
    if (!groups.has(groupName)) groups.set(groupName, [])
    groups.get(groupName).push({ name, value: child, pathParts: nextPath })
  })
  return groups
}

function typographyStyleRows(tokens) {
  const rows = []
  Object.entries(tokens.typography || {}).forEach(([sectionName, section]) => {
    if (!TYPOGRAPHY_SECTIONS.has(sectionName)) return
    Object.entries(section).forEach(([styleName, properties]) => {
      rows.push({
        sectionName,
        styleName,
        properties: Object.keys(properties),
      })
    })
  })
  return rows
}

function renderStandardGroups(tokens) {
  const copy = JSON.parse(JSON.stringify(tokens))
  TYPOGRAPHY_SECTIONS.forEach((section) => {
    if (copy.typography) delete copy.typography[section]
  })
  const groups = collectGroups(copy)
  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([group, rows]) => `
## ${group
        .split(' / ')
        .map((part) => part.replace(/([a-z])([A-Z])/g, '$1 $2'))
        .join(' / ')}

| JavaScript | SCSS | CSS custom property | Value/reference |
|---|---|---|---|
${rows
  .sort((a, b) => a.name.localeCompare(b.name))
  .map(
    ({ name, value }) =>
      `| \`tokens.${name}\` | \`$${name}\` | \`${cssCustomPropertyName(name)}\` | \`${cleanValue(value)}\` |`
  )
  .join('\n')}
`
    )
    .join('')
}

function renderTypographyStyles(tokens) {
  const rows = typographyStyleRows(tokens)
  if (!rows.length) return ''
  return `
## Typography styles

Typography style tokens are JavaScript objects. Their SCSS and CSS properties use the style name plus the property name.

| JavaScript style | Available properties | CSS custom-property pattern |
|---|---|---|
${rows
  .map(
    ({ styleName, properties }) =>
      `| \`tokens.${styleName}\` | ${properties.map((name) => `\`${name}\``).join(', ')} | \`${cssCustomPropertyName(styleName)}-<property>\` |`
  )
  .join('\n')}
`
}

function generateTokenDoc() {
  const tokens = JSON.parse(readFile(TOKEN_JSON))
  return `# UXE Token Guide

Use these generated design tokens instead of hard-coded visual values. This inventory comes from the canonical token JSON; generated source-file paths are intentionally omitted.

## Imports

### JavaScript

\`\`\`js
import { tokens } from 'staples-ui/dist/styles/tokens/tokens'
\`\`\`

### SCSS

\`\`\`scss
@import 'staples-ui/dist/styles/tokens/tokens';
\`\`\`

### CSS custom properties

Load definitions once from the application entry point:

\`\`\`js
import 'staples-ui/dist/styles/tokens/tokens.css'
\`\`\`

Then use a documented property with \`var(...)\`.

## Rules

- Prefer semantic tokens such as text, background, icon, and border tokens over palette tokens.
- Choose contextual tokens first when the token describes the role in the UI. For example, use \`tokens.color_text_danger\` for error text, \`tokens.background_brand\` for a primary brand surface, or \`tokens.elevation_footer\` for a sticky footer shadow. Use base tokens such as \`tokens.color_red_600\` or \`tokens.font_size_03\` only when no contextual token matches the intent.
- Do not invent token names.
- JavaScript and SCSS token values resolve to raw token values for runtime compatibility. Load the CSS custom-property file when styling plain CSS with \`var(--sui-...)\`.

## Object-style tokens

Some contextual tokens represent a group of CSS declarations instead of a single property. Typography style tokens such as \`tokens.title_bold_05\` are JavaScript objects whose values are resolved token values.

Spread object-style tokens into CSS-in-JS styles:

\`\`\`js
import { tokens } from 'staples-ui/dist/styles/tokens/tokens'

const titleStyles = {
  ...tokens.title_bold_05,
  color: tokens.color_text_primary,
}
\`\`\`

For styled-components, return the object from the interpolation:

\`\`\`js
import styled from 'styled-components'
import { tokens } from 'staples-ui/dist/styles/tokens/tokens'

const Title = styled.h2\`
  \${() => tokens.title_bold_05}
  color: \${tokens.color_text_primary};
\`
\`\`\`

In SCSS, object-style tokens are Sass maps. Spread the map into declarations by iterating over each property/value pair:

\`\`\`scss
@import 'staples-ui/dist/styles/tokens/tokens';

.title {
  @each $property, $value in $title_bold_05 {
    #{$property}: $value;
  }

  color: $color_text_primary;
}
\`\`\`
${renderTypographyStyles(tokens)}${renderStandardGroups(tokens)}`
}

module.exports = { generateTokenDoc }
