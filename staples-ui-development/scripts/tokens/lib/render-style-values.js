const { formatTokenValue } = require('./render-js')

function normalizeColorFunction(value) {
  return value.replace(
    /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(0?\.\d+|1(?:\.0+)?)\s*\)/g,
    (match, red, green, blue, alpha) => (
      `rgb(${red} ${green} ${blue} / ${Math.round(Number(alpha) * 100)}%)`
    )
  )
}

function normalizeHexLength(value) {
  return value.replace(
    /#([0-9a-fA-F])\1([0-9a-fA-F])\2([0-9a-fA-F])\3\b/g,
    '#$1$2$3'
  )
}

function normalizeStyleValue(value) {
  if (typeof value !== 'string') return value

  return normalizeHexLength(normalizeColorFunction(value))
    .replace(/\bMotiva\b/g, 'motiva')
}

function formatStyleTokenValue(value, tokenName) {
  return normalizeStyleValue(formatTokenValue(value, tokenName))
}

module.exports = {
  formatStyleTokenValue,
  normalizeStyleValue,
}
