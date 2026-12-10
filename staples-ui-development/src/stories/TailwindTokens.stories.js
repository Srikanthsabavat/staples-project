import React from 'react'
import styled from 'styled-components'
import { Page } from '../doc-components'
import { tokens } from '../styles/tokens'
import tailwindConfig from '../styles/tokens/tailwind.config.mjs'
import { Heading, SubHeading, Text } from '../styles/tokens.styles'

const Section = styled.section`
  display: grid;
  font-family: Motiva, Helvetica, Arial, sans-serif;
  gap: 12px;
  margin-bottom: 24px;
  max-width: 1100px;
`

const Callout = styled.aside`
  background: ${tokens.background_warning};
  border: 1px solid ${tokens.color_border_warning};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  font-family: Motiva, Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  padding: 12px;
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

const Details = styled.details`
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  font-family: Motiva, Helvetica, Arial, sans-serif;
  overflow: hidden;

  summary {
    background: ${tokens.background_subtle};
    cursor: pointer;
    font-size: 15px;
    font-weight: 700;
    padding: 12px;
  }
`

const GuidanceList = styled.ul`
  color: ${tokens.color_text_primary};
  font-family: Motiva, Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
  padding-left: 18px;
`

const ClassGrid = styled.div`
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  padding: 12px;
`

const ClassDescription = styled(Text)`
  display: block;
  padding: 12px 12px 0;
`

const ClassTile = styled.div`
  background: ${tokens.background_primary};
  border: 1px solid ${tokens.color_border_primary};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  display: grid;
  font-family: Motiva, Helvetica, Arial, sans-serif;
  gap: 8px;
  min-height: 92px;
  padding: 8px;
`

const ClassBadge = styled.code`
  align-self: start;
  background: ${tokens.color_gray_100};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  display: block;
  font-family: Consolas, Monaco, 'Courier New', monospace;
  font-size: 13px;
  overflow-wrap: anywhere;
  padding: 4px 6px;
`

const ClassPreview = styled.div`
  align-items: center;
  background: ${tokens.background_subtle};
  border: 1px solid ${tokens.color_border_subtle};
  border-radius: 4px;
  color: ${tokens.color_text_primary};
  display: flex;
  font-family: Motiva, Helvetica, Arial, sans-serif;
  font-size: 13px;
  justify-content: center;
  min-height: 38px;
  overflow: hidden;
  padding: 6px;
`

const IconPreview = styled.svg`
  display: block;
  height: 22px;
  width: 22px;
`

const theme = tailwindConfig.theme.extend
const contextualColorGroups = {
  background: theme.backgroundColor,
  text: theme.textColor,
  border: theme.borderColor,
  fill: theme.fill,
  stroke: theme.stroke,
}

const baseColorGroupNames = Object.keys(theme.colors)

const isBaseFontSizeClass = name => /^\d+$/.test(name)

const flattenThemeEntries = (value, pathParts = []) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return pathParts.length ? [{ name: pathParts.join('-'), value }] : []
  }

  const entries = []

  if (value.DEFAULT) {
    entries.push({ name: pathParts.join('-'), value: value.DEFAULT })
  }

  Object.entries(value).forEach(([key, child]) => {
    if (key === 'DEFAULT') return
    entries.push(...flattenThemeEntries(child, [...pathParts, key]))
  })

  return entries
}

const flattenNamedColorGroupEntries = colorName => (
  flattenThemeEntries(theme.colors[colorName], [colorName])
)

const createClassItems = (entries, prefix, previewType) => entries.map(({ name, value }) => ({
  className: `${prefix}-${name}`,
  previewType,
  value,
}))

const contextualUtilityClasses = [
  {
    title: 'Contextual color: background',
    description: 'Preferred for surfaces and component states. These classes map to background_* contextual tokens.',
    classes: createClassItems(flattenThemeEntries(contextualColorGroups.background), 'bg', 'background'),
  },
  {
    title: 'Contextual color: text',
    description: 'Preferred for copy and links. These classes map to color_text_* contextual tokens.',
    classes: createClassItems(flattenThemeEntries(contextualColorGroups.text), 'text', 'text'),
  },
  {
    title: 'Contextual color: border',
    description: 'Preferred for rules, outlines, selected states, and validation states.',
    classes: createClassItems(flattenThemeEntries(contextualColorGroups.border), 'border', 'border'),
  },
  {
    title: 'Contextual color: icon fill',
    description: 'Preferred for SVG icon fill when the icon should follow semantic UI color intent.',
    classes: createClassItems(flattenThemeEntries(contextualColorGroups.fill), 'fill', 'fill'),
  },
  {
    title: 'Contextual color: icon stroke',
    description: 'Preferred for SVG icon stroke when the icon should follow semantic UI color intent.',
    classes: createClassItems(flattenThemeEntries(contextualColorGroups.stroke), 'stroke', 'stroke'),
  },
]

const supportingUtilityClasses = [
  {
    title: 'Typography: composed text styles',
    description: 'Preferred for type scale choices when a matching composed text token exists.',
    classes: createClassItems(
      flattenThemeEntries(theme.fontSize).filter(({ name }) => !isBaseFontSizeClass(name)),
      'text',
      'composedTypography'
    ),
  },
  {
    title: 'Typography: base font size',
    description: 'Available for lower-level layout work. Prefer composed text styles for normal app typography.',
    classes: createClassItems(
      flattenThemeEntries(theme.fontSize).filter(({ name }) => isBaseFontSizeClass(name)),
      'text',
      'fontSize'
    ),
  },
  {
    title: 'Typography: font family',
    description: 'Use for Staples UI font-family utilities.',
    classes: createClassItems(flattenThemeEntries(theme.fontFamily), 'font', 'fontFamily'),
  },
  {
    title: 'Typography: font weight',
    description: 'Use for Staples UI font-weight utilities.',
    classes: createClassItems(flattenThemeEntries(theme.fontWeight), 'font', 'fontWeight'),
  },
  {
    title: 'Typography: line height',
    description: 'Use for Staples UI line-height utilities.',
    classes: createClassItems(flattenThemeEntries(theme.lineHeight), 'leading', 'lineHeight'),
  },
  {
    title: 'Typography: letter spacing',
    description: 'Use for Staples UI letter-spacing utilities.',
    classes: createClassItems(flattenThemeEntries(theme.letterSpacing), 'tracking', 'letterSpacing'),
  },
  {
    title: 'Elevation',
    description: 'Use for Staples UI box-shadow utilities.',
    classes: createClassItems(flattenThemeEntries(theme.boxShadow), 'shadow', 'shadow'),
  },
]

const baseColorUtilityClasses = [
  {
    title: 'Base color: background',
    description: 'Available for exceptional cases, charts, or one-off visual needs. Prefer contextual background utilities for product UI.',
    classes: baseColorGroupNames.flatMap(colorName => createClassItems(flattenNamedColorGroupEntries(colorName), 'bg', 'background')),
  },
  {
    title: 'Base color: text',
    description: 'Available for exceptional cases, charts, or one-off visual needs. Prefer contextual text utilities for product UI.',
    classes: baseColorGroupNames.flatMap(colorName => createClassItems(flattenNamedColorGroupEntries(colorName), 'text', 'text')),
  },
  {
    title: 'Base color: border',
    description: 'Available for exceptional cases, charts, or one-off visual needs. Prefer contextual border utilities for product UI.',
    classes: baseColorGroupNames.flatMap(colorName => createClassItems(flattenNamedColorGroupEntries(colorName), 'border', 'border')),
  },
  {
    title: 'Base color: fill',
    description: 'Available for exceptional cases, charts, or one-off visual needs. Prefer contextual icon fill utilities for product UI.',
    classes: baseColorGroupNames.flatMap(colorName => createClassItems(flattenNamedColorGroupEntries(colorName), 'fill', 'fill')),
  },
  {
    title: 'Base color: stroke',
    description: 'Available for exceptional cases, charts, or one-off visual needs. Prefer contextual icon stroke utilities for product UI.',
    classes: baseColorGroupNames.flatMap(colorName => createClassItems(flattenNamedColorGroupEntries(colorName), 'stroke', 'stroke')),
  },
]

const tailwindTokenDocs = `
Tailwind token support is alpha. Use it on modern browser surfaces that can load the generated token CSS. Existing JavaScript and SCSS token files still publish raw values for current IE compatibility.

Start with contextual utilities: \`bg-primary\`, \`bg-brand\`, \`text-primary\`, \`text-link\`, \`border-focus\`, \`fill-brand\`, and \`stroke-brand\`. These names describe UI intent and keep theme swaps clear. Use base palette utilities, such as \`bg-red-600\`, only when no contextual token matches the design need.

### Setup

~~~js
// tailwind.config.js
module.exports = {
  presets: [
    require('staples-ui/dist/styles/tokens/tailwind.config'),
  ],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
}

// App entry
import 'staples-ui/dist/styles/tokens/tokens.css'
~~~

### Theme switching

Tailwind token utilities resolve through CSS custom properties. Put the theme selector on an ancestor of the Tailwind markup. A styled-components ThemeProvider by itself does not change these utility colors.

~~~jsx
<div data-sui-theme="southwest">
  <button className="bg-brand text-inverse">
    SWS action
  </button>
</div>
~~~

### Class scanning and dynamic names

Tailwind scans source files and generates CSS only for class names it can read as complete strings. If a class is misspelled or assembled at runtime, it can appear in the DOM with no matching CSS rule.

Use finite maps when a prop controls styling:

~~~js
const toneClasses = {
  brand: 'bg-brand text-inverse border-brand',
  danger: 'bg-danger text-primary border-danger',
  success: 'bg-success text-primary border-success',
}

return <div className={toneClasses[tone]} />
~~~

Avoid templates that hide the final class from Tailwind:

~~~js
// This may not generate bg-brand, bg-danger, or bg-success.
return <div className={\`bg-\${tone}\`} />
~~~

For app-wide dynamic classes, add the exact classes or a narrow pattern to the consuming app's root Tailwind config:

~~~js
module.exports = {
  presets: [
    require('staples-ui/dist/styles/tokens/tailwind.config'),
  ],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  safelist: [
    'bg-brand',
    'text-primary',
    'border-focus',
    {
      pattern: /^(bg|text|border|fill|stroke)-(primary|brand|danger|warning|success|info|disabled|inverse)$/,
    },
  ],
}
~~~

To debug a missing utility, inspect the element first. If the class is present but no CSS rule exists, Tailwind did not generate it. Check the spelling, confirm the file is included by \`content\`, compare the class with the inventory below, then safelist only the finite set the app can produce.
`

const getPreviewStyle = ({ previewType, value }) => {
  if (previewType === 'background') return { background: value }
  if (previewType === 'text') return { color: value }
  if (previewType === 'border') return { borderColor: value, borderWidth: 2 }
  if (previewType === 'shadow') return { boxShadow: value }
  if (previewType === 'fontFamily') return { fontFamily: Array.isArray(value) ? value.join(', ') : value }
  if (previewType === 'fontWeight') return { fontWeight: value }
  if (previewType === 'lineHeight') return { lineHeight: value }
  if (previewType === 'letterSpacing') return { letterSpacing: value }
  if (previewType === 'fontSize') return { fontSize: value }

  if (previewType === 'composedTypography' && Array.isArray(value)) {
    return {
      fontSize: value[0],
      ...(value[1] || {}),
    }
  }

  return {}
}

const ClassTilePreview = ({ className, previewType, value }) => {
  if (previewType === 'fill') {
    return (
      <ClassPreview>
        <IconPreview
          aria-hidden="true"
          className={className}
          style={{ fill: value }}
          viewBox="0 0 24 24"
        >
          <path
            d="M12 2l8 7-3 11H7L4 9l8-7z"
          />
        </IconPreview>
      </ClassPreview>
    )
  }

  if (previewType === 'stroke') {
    return (
      <ClassPreview>
        <IconPreview
          aria-hidden="true"
          className={className}
          fill="none"
          style={{ stroke: value }}
          strokeLinejoin="round"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path
            d="M12 2l8 7-3 11H7L4 9l8-7z"
          />
        </IconPreview>
      </ClassPreview>
    )
  }

  return (
    <ClassPreview
      className={className}
      style={getPreviewStyle({ previewType, value })}
    >
      Ag
    </ClassPreview>
  )
}

const ClassSection = ({ title, description, classes }) => (
  <Details>
    <summary>
      {title}
      {' '}
      (
      {classes.length}
      )
    </summary>
    <ClassDescription>
      {description}
    </ClassDescription>
    <ClassGrid>
      {classes.map(({ className, previewType, value }) => (
        <ClassTile
          key={className}
        >
          <ClassBadge>
            {className}
          </ClassBadge>
          <ClassTilePreview
            className={className}
            previewType={previewType}
            value={value}
          />
        </ClassTile>
      ))}
    </ClassGrid>
  </Details>
)

export const TailwindTokenClasses = () => (
  <Page>
    <Section>
      <Heading>
        Tailwind Token Classes
      </Heading>
      <Text>
        Use these classes when a Tailwind app needs Staples UI tokens. Contextual classes come first because they describe UI intent and are the clearest path for theme-aware product work.
      </Text>
      <Callout>
        Tailwind token support is alpha. These utilities use CSS custom properties and are intended for modern browser surfaces. Existing JavaScript and SCSS token outputs stay raw-value based for current IE compatibility.
      </Callout>
      <SubHeading>
        Start here
      </SubHeading>
      <GuidanceList>
        <li>
          Use contextual classes such as bg-brand, text-primary, border-focus, fill-brand, and stroke-brand for product UI.
        </li>
        <li>
          Use base palette classes such as bg-red-600 only when a contextual token does not match the design intent.
        </li>
        <li>
          Load the token CSS once so the CSS custom properties exist at runtime.
        </li>
      </GuidanceList>
      <CodeBlock>
        {`// tailwind.config.js
module.exports = {
  presets: [
    require('staples-ui/dist/styles/tokens/tailwind.config'),
  ],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
}

// App entry
import 'staples-ui/dist/styles/tokens/tokens.css'`}
      </CodeBlock>
      <SubHeading>
        Theme switching
      </SubHeading>
      <Text>
        Tailwind token classes read CSS variables, so the theme selector must wrap the Tailwind markup. A styled-components ThemeProvider alone will not change these utility colors.
      </Text>
      <CodeBlock>
        {`<div data-sui-theme="southwest">
  <button className="bg-brand text-inverse">
    SWS action
  </button>
</div>`}
      </CodeBlock>
    </Section>
    <Section>
      <SubHeading>
        Dynamic class names
      </SubHeading>
      <Text>
        Tailwind does not ship every possible class by default. It scans the files in content, finds complete class names, and generates CSS for those names.
      </Text>
      <Text>
        If a class is misspelled or built from a template string, it can still show up in the DOM without doing anything. Prefer a finite map of complete classes when a prop controls styling.
      </Text>
      <CodeBlock>
        {`const toneClasses = {
  brand: 'bg-brand text-inverse border-brand',
  danger: 'bg-danger text-primary border-danger',
  success: 'bg-success text-primary border-success',
}

return <div className={toneClasses[tone]} />`}
      </CodeBlock>
      <Text>
        Avoid building class names from partial strings unless the app safelists every possible result.
      </Text>
      <CodeBlock>
        {`// Tailwind may not generate these classes.
return <div className={\`bg-\${tone} text-\${toneText}\`} />`}
      </CodeBlock>
      <SubHeading>
        Safelists
      </SubHeading>
      <Text>
        In a shared Next.js app, safelist dynamic classes in the app-level Tailwind config. Keep the list narrow so unsupported or accidental names do not silently become part of the app contract.
      </Text>
      <CodeBlock>
        {`module.exports = {
  presets: [
    require('staples-ui/dist/styles/tokens/tailwind.config'),
  ],
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  safelist: [
    'bg-brand',
    'text-primary',
    'border-focus',
    {
      pattern: /^(bg|text|border|fill|stroke)-(primary|brand|danger|warning|success|info|disabled|inverse)$/,
    },
  ],
}`}
      </CodeBlock>
      <GuidanceList>
        <li>
          A safelist tells Tailwind which known classes to generate even when it cannot find them in source.
        </li>
        <li>
          It does not validate typos in markup; bg-brnad will still be wrong.
        </li>
        <li>
          To debug, inspect the element. If the class is in the DOM but no CSS rule exists, check spelling, content globs, this inventory, and then the safelist.
        </li>
      </GuidanceList>
    </Section>
    <Section>
      <SubHeading>
        Recommended contextual color classes
      </SubHeading>
      <Text>
        Use these first for app and component UI because they describe intent instead of a specific palette value. Tailwind variants such as hover, focus, active, and responsive prefixes depend on the consuming application's Tailwind configuration.
      </Text>
      {contextualUtilityClasses.map(({ title, description, classes }) => (
        <ClassSection
          key={title}
          title={title}
          description={description}
          classes={classes}
        />
      ))}
    </Section>
    <Section>
      <SubHeading>
        Supporting token classes
      </SubHeading>
      <Text>
        These generated utilities are also part of the preset. Prefer composed typography styles before raw font-size utilities when the design intent is already represented by a token.
      </Text>
      {supportingUtilityClasses.map(({ title, description, classes }) => (
        <ClassSection
          key={title}
          title={title}
          description={description}
          classes={classes}
        />
      ))}
    </Section>
    <Section>
      <SubHeading>
        Base token classes
      </SubHeading>
      <Text>
        Base palette, brand, Pantone, and named color utilities are generated for completeness. For most product work, use the contextual classes above so theme swaps and design intent stay clear.
      </Text>
      {baseColorUtilityClasses.map(({ title, description, classes }) => (
        <ClassSection
          key={title}
          title={title}
          description={description}
          classes={classes}
        />
      ))}
    </Section>
  </Page>
)

export default {
  title: 'Utilities/Tokens/Tailwind',
  tags: ['autodocs', 'alpha'],
  component: TailwindTokenClasses,
  parameters: {
    docs: {
      description: {
        component: tailwindTokenDocs,
      },
    },
  },
}
