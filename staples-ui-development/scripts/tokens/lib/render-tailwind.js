const {
  CSS_VAR_PREFIX,
  JS_HEADER,
  TYPOGRAPHY_SECTIONS,
} = require('./constants')
const { collectCssCustomProperties } = require('./render-css')
const { cssCustomPropertyName, isPlainObject, toKebabCase } = require('./utils')

function createTailwindTokenValue(property) {
  return `var(${property.name})`
}

function createTailwindTokenName(property) {
  return property.name.replace(`${CSS_VAR_PREFIX}-`, '')
}

function addToken(target, name, value) {
  if (!target[name]) {
    target[name] = value
  }
}

function setNestedToken(target, pathParts, value) {
  const [key, ...rest] = pathParts

  if (!key) return

  if (!rest.length) {
    if (isPlainObject(target[key])) {
      addToken(target[key], 'DEFAULT', value)
      return
    }

    addToken(target, key, value)
    return
  }

  if (!isPlainObject(target[key])) {
    const existing = target[key]
    target[key] = {}

    if (existing !== undefined) {
      addToken(target[key], 'DEFAULT', existing)
    }
  }

  setNestedToken(target[key], rest, value)
}

function renderValue(value, indent = 0) {
  if (Array.isArray(value)) {
    const childIndent = ' '.repeat(indent + 2)
    const entries = value
      .map(item => `${childIndent}${renderValue(item, indent + 2)}`)
      .join(',\n')

    return `[\n${entries}\n${' '.repeat(indent)}]`
  }

  if (isPlainObject(value)) {
    return renderObject(value, indent)
  }

  return JSON.stringify(value)
}

function renderObject(obj, indent = 0) {
  const entries = Object.entries(obj)
  const currentIndent = ' '.repeat(indent)
  const childIndent = ' '.repeat(indent + 2)

  if (!entries.length) return '{}'

  return `{\n${entries
    .map(([key, value]) => `${childIndent}${JSON.stringify(key)}: ${renderValue(value, indent + 2)}`)
    .join(',\n')}\n${currentIndent}}`
}

function colorPathForToken(tokenName) {
  return tokenName
    .replace(/^color-/, '')
    .split('-')
}

function backgroundPathForToken(tokenName) {
  return tokenName
    .replace(/^background-/, '')
    .split('-')
}

function contextualColorPathForToken(tokenName, prefix) {
  return tokenName
    .replace(new RegExp(`^color-${prefix}-`), '')
    .split('-')
}

function isContextualUtilityColor(tokenName) {
  return tokenName.startsWith('color-text-')
    || tokenName.startsWith('color-icon-')
    || tokenName.startsWith('color-border-')
    || tokenName.startsWith('background-')
}

function addBaseTypographyToken(theme, tokenName, tokenValue) {
  if (tokenName === 'font-family') {
    addToken(theme.fontFamily, 'sans', [tokenValue])
  } else if (tokenName.startsWith('font-size-')) {
    addToken(theme.fontSize, tokenName.replace(/^font-size-/, ''), tokenValue)
  } else if (tokenName.startsWith('font-weight-')) {
    addToken(theme.fontWeight, tokenName.replace(/^font-weight-/, ''), tokenValue)
  } else if (tokenName.startsWith('line-height-')) {
    addToken(theme.lineHeight, tokenName.replace(/^line-height-/, ''), tokenValue)
  } else if (tokenName.startsWith('letter-spacing-')) {
    addToken(theme.letterSpacing, tokenName.replace(/^letter-spacing-/, ''), tokenValue)
  }
}

function customPropertyValue(tokenName) {
  return `var(${cssCustomPropertyName(tokenName)})`
}

function typographyPropertyTokenName(tokenName, propertyName) {
  return `${tokenName}_${propertyName.replace(/-/g, '_')}`
}

function createTailwindTypographyValue(tokenName, tokenObj) {
  const fontSize = customPropertyValue(typographyPropertyTokenName(tokenName, 'font-size'))
  const options = {}

  if (tokenObj['line-height'] !== undefined) {
    options.lineHeight = customPropertyValue(typographyPropertyTokenName(tokenName, 'line-height'))
  }

  if (tokenObj['font-weight'] !== undefined) {
    options.fontWeight = customPropertyValue(typographyPropertyTokenName(tokenName, 'font-weight'))
  }

  if (tokenObj['letter-spacing'] !== undefined) {
    options.letterSpacing = customPropertyValue(typographyPropertyTokenName(tokenName, 'letter-spacing'))
  }

  return [fontSize, options]
}

function addComposedTypography(theme, typography) {
  Object.entries(typography || {}).forEach(([sectionKey, sectionValue]) => {
    if (!TYPOGRAPHY_SECTIONS.has(sectionKey)) return

    Object.entries(sectionValue || {}).forEach(([tokenName, tokenObj]) => {
      addToken(
        theme.fontSize,
        toKebabCase(tokenName).replace(/_/g, '-'),
        createTailwindTypographyValue(tokenName, tokenObj)
      )
    })
  })
}

function addTailwindColorAliases(theme) {
  if (isPlainObject(theme.colors.brand) && theme.colors.brand.primary) {
    addToken(theme.colors.brand, 'DEFAULT', theme.colors.brand.primary)
  }
}

function collectTailwindTheme(tokens) {
  const theme = {
    colors: {},
    backgroundColor: {},
    textColor: {},
    borderColor: {},
    fill: {},
    stroke: {},
    fontFamily: {},
    fontSize: {},
    fontWeight: {},
    lineHeight: {},
    letterSpacing: {},
    boxShadow: {},
    staplesTokens: {},
  }

  Object.entries(tokens).forEach(([sectionName, sectionData]) => {
    collectCssCustomProperties(sectionData, sectionName).forEach((property) => {
      const tokenName = createTailwindTokenName(property)
      const tokenValue = createTailwindTokenValue(property)

      addToken(theme.staplesTokens, tokenName, tokenValue)

      if (sectionName === 'colors') {
        if (tokenName.startsWith('background-')) {
          setNestedToken(theme.backgroundColor, backgroundPathForToken(tokenName), tokenValue)
          return
        }

        if (tokenName.startsWith('color-text-')) {
          setNestedToken(theme.textColor, contextualColorPathForToken(tokenName, 'text'), tokenValue)
          return
        }

        if (tokenName.startsWith('color-icon-')) {
          const pathParts = contextualColorPathForToken(tokenName, 'icon')
          setNestedToken(theme.fill, pathParts, tokenValue)
          setNestedToken(theme.stroke, pathParts, tokenValue)
          return
        }

        if (tokenName.startsWith('color-border-')) {
          setNestedToken(theme.borderColor, contextualColorPathForToken(tokenName, 'border'), tokenValue)
          return
        }

        if (isContextualUtilityColor(tokenName)) {
          return
        }

        setNestedToken(theme.colors, colorPathForToken(tokenName), tokenValue)
        return
      }

      if (sectionName === 'elevation') {
        addToken(theme.boxShadow, tokenName.replace(/^elevation-/, ''), tokenValue)
        return
      }

      if (sectionName === 'typography') {
        addBaseTypographyToken(theme, tokenName, tokenValue)
      }
    })
  })

  addComposedTypography(theme, tokens.typography)
  addTailwindColorAliases(theme)

  return theme
}

function buildTailwindConfigContent(tokens) {
  const theme = collectTailwindTheme(tokens)

  return `
${JS_HEADER}
const staplesTokens = ${renderObject(theme.staplesTokens)};

module.exports = {
  theme: {
    extend: {
      colors: ${renderObject(theme.colors, 6)},
      backgroundColor: ${renderObject(theme.backgroundColor, 6)},
      textColor: ${renderObject(theme.textColor, 6)},
      borderColor: ${renderObject(theme.borderColor, 6)},
      fill: ${renderObject(theme.fill, 6)},
      stroke: ${renderObject(theme.stroke, 6)},
      fontFamily: ${renderObject(theme.fontFamily, 6)},
      fontSize: ${renderObject(theme.fontSize, 6)},
      fontWeight: ${renderObject(theme.fontWeight, 6)},
      lineHeight: ${renderObject(theme.lineHeight, 6)},
      letterSpacing: ${renderObject(theme.letterSpacing, 6)},
      boxShadow: ${renderObject(theme.boxShadow, 6)},
      staplesTokens,
    },
  },
};
`.trim()
}

function buildTailwindConfigModuleContent(tokens) {
 return buildTailwindConfigContent(tokens)
   .replace(/module\.exports = \{/, 'const tailwindConfig = {')
   .concat('\n\nexport default tailwindConfig')
}

module.exports = {
  buildTailwindConfigContent,
  buildTailwindConfigModuleContent,
  collectTailwindTheme,
  createTailwindTokenName,
  createTailwindTokenValue,
}
