const { buildBaseTokenMap } = require('./base-token-map')
const { CSS_HEADER, TYPOGRAPHY_SECTIONS } = require('./constants')
const { normalizeStyleValue } = require('./render-style-values')
const {
  cssCustomPropertyName,
  flatten,
  formatPath,
  isPlainObject,
} = require('./utils')

function resolveCssValue(value, map, tokenName, tokenPath) {
  const raw = String(value).trim()
  const aliasPath = map[raw]

  if (aliasPath && aliasPath !== tokenPath) {
    const aliasTokenName = aliasPath.split('.').pop()
    return `var(${cssCustomPropertyName(aliasTokenName)})`
  }

  if (
    typeof value === 'number' &&
    /(^|[-_])(?:font[-_]?size|letter[-_]?spacing)(?:[-_]|$)/i.test(tokenName)
  ) {
    return `${value}px`
  }

  return normalizeStyleValue(String(value))
}

function collectCssCustomProperties(section, sectionName) {
  const properties = []

  function pushProperty(tokenName, value, tokenPath, contextName = tokenName) {
    properties.push({
      name: cssCustomPropertyName(tokenName),
      value,
      path: formatPath(tokenPath),
      contextName,
    })
  }

  function walkBase(obj, pathParts = []) {
    Object.entries(obj || {}).forEach(([k, v]) => {
      const nextPath = [...pathParts, k]

      if (isPlainObject(v)) {
        walkBase(v, nextPath)
        return
      }

      pushProperty(k, v, [sectionName, 'baseTokens', ...nextPath])
    })
  }

  walkBase(section.baseTokens || {})

  const rest = { ...section }
  delete rest.baseTokens

  Object.entries(rest).forEach(([sectionKey, sectionValue]) => {
    if (TYPOGRAPHY_SECTIONS.has(sectionKey)) {
      Object.entries(sectionValue || {}).forEach(([tokenName, tokenObj]) => {
        Object.entries(tokenObj || {}).forEach(([prop, value]) => {
          const propertyTokenName = `${tokenName}_${prop.replace(/-/g, '_')}`
          pushProperty(
            propertyTokenName,
            value,
            [sectionName, sectionKey, tokenName, prop],
            prop
          )
        })
      })

      return
    }

    const flat = isPlainObject(sectionValue)
      ? flatten(sectionValue)
      : { [sectionKey]: sectionValue }

    Object.entries(flat).forEach(([tokenName, value]) => {
      pushProperty(tokenName, value, [sectionName, sectionKey, tokenName])
    })
  })

  return properties
}

function createCss(section, sectionName) {
  const map = buildBaseTokenMap(section, sectionName)
  const lines = collectCssCustomProperties(section, sectionName).map((property) => (
    `  ${property.name}: ${resolveCssValue(property.value, map, property.contextName, property.path)};`
  ))

  return `:root {\n${lines.join('\n')}\n}`
}

function createCssFromTokenSections(tokens) {
  const lines = []

  Object.entries(tokens).forEach(([sectionName, sectionData]) => {
    const map = buildBaseTokenMap(sectionData, sectionName)

    collectCssCustomProperties(sectionData, sectionName).forEach((property) => {
      lines.push(
        `  ${property.name}: ${resolveCssValue(property.value, map, property.contextName, property.path)};`
      )
    })
  })

  return `:root {\n${lines.join('\n')}\n}`
}

const themeCustomPropertyOverrides = [
  {
    selectors: [
      '[data-sui-theme="southwest"]',
      '[data-sui-theme="sws"]',
      '[data-sui-theme="SWS"]',
      '.sui-theme-southwest',
      '.sui-theme-sws',
    ],
    properties: {
      '--sui-brand-primary': 'var(--sui-color-navy-600)',
      '--sui-color-text-brand': 'var(--sui-color-navy-600)',
      '--sui-color-icon-brand': 'var(--sui-color-navy-600)',
      '--sui-color-border-brand': 'var(--sui-color-navy-600)',
      '--sui-color-border-brand-active': 'var(--sui-color-navy-700)',
      '--sui-background-brand': 'var(--sui-color-navy-600)',
      '--sui-background-brand-hover': 'var(--sui-color-navy-400)',
      '--sui-background-brand-active': 'var(--sui-color-navy-700)',
    },
  },
]

function createThemeCssOverrides() {
  return themeCustomPropertyOverrides.map(({ selectors, properties }) => {
    const lines = Object.entries(properties)
      .map(([name, value]) => `  ${name}: ${value};`)
      .join('\n')

    return `${selectors.join(',\n')} {\n${lines}\n}`
  }).join('\n\n')
}

function buildCssContent(sectionData, sectionName) {
  return `
${CSS_HEADER}
${createCss(sectionData, sectionName)}
`.trim()
}

function buildCombinedCssContent(tokens) {
  return `
${CSS_HEADER}
${createCssFromTokenSections(tokens)}

${createThemeCssOverrides()}
`.trim()
}

module.exports = {
  buildCombinedCssContent,
  buildCssContent,
  collectCssCustomProperties,
  createCss,
  createCssFromTokenSections,
  createThemeCssOverrides,
  themeCustomPropertyOverrides,
}
