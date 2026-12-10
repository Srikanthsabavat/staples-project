const { CSS_VAR_PREFIX } = require('./constants')

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function formatPath(pathParts) {
  return pathParts.length ? pathParts.join('.') : 'tokens'
}

function toKebabCase(str) {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
}

function toCssTokenName(str) {
  return toKebabCase(str).replace(/_/g, '-')
}

function cssCustomPropertyName(tokenName) {
  return `${CSS_VAR_PREFIX}-${toCssTokenName(tokenName)}`
}

function flatten(obj, res = {}) {
  if (!obj || typeof obj !== 'object') return res

  Object.entries(obj).forEach(([k, v]) => {
    if (isPlainObject(v)) {
      flatten(v, res)
    } else {
      res[k] = v
    }
  })

  return res
}

module.exports = {
  cssCustomPropertyName,
  flatten,
  formatPath,
  isPlainObject,
  toKebabCase,
}
