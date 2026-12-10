const { SCSS_HEADER, TYPOGRAPHY_SECTIONS } = require('./constants')
const { formatStyleTokenValue } = require('./render-style-values')
const { flatten, isPlainObject, toKebabCase } = require('./utils')

function createScss(section) {
  const lines = []

  const base = flatten(section.baseTokens || {})
  Object.entries(base).forEach(([k, value]) => {
    lines.push(`$${k}: ${formatStyleTokenValue(value, k)};`)
  })

  const rest = { ...section }
  delete rest.baseTokens

  Object.entries(rest).forEach(([sectionKey, sectionValue]) => {
    if (TYPOGRAPHY_SECTIONS.has(sectionKey)) {
      Object.entries(sectionValue).forEach(([tokenName, tokenObj]) => {
        const props = Object.entries(tokenObj)
          .map(([prop, value]) => {
            const propertyTokenName = `${tokenName}_${prop.replace(/-/g, '_')}`
            return `${prop}: ${formatStyleTokenValue(value, propertyTokenName)}`
          })
          .join(',\n  ')

        lines.push(`$${tokenName}: (\n  ${props}\n);`)
      })

      return
    }

    const flat = isPlainObject(sectionValue)
      ? flatten(sectionValue)
      : { [sectionKey]: sectionValue }

    Object.entries(flat).forEach(([k, value]) => {
      lines.push(`$${k}: ${formatStyleTokenValue(value, k)};`)
    })
  })

  return lines.join('\n')
}

function buildScssContent(sectionData) {
  return `
${SCSS_HEADER}
${createScss(sectionData)}
`.trim()
}

function createCombinedScss(tokens) {
  return Object.keys(tokens)
    .map(sectionName => `@import "./${toKebabCase(sectionName)}";`)
    .join('\n')
}

function buildCombinedScssContent(tokens) {
  return `
${SCSS_HEADER}
${createCombinedScss(tokens)}
`.trim()
}

module.exports = {
  buildCombinedScssContent,
  buildScssContent,
  createCombinedScss,
  createScss,
}
