const {
  JS_IDENTIFIER,
  REQUIRED_SECTIONS,
  TYPOGRAPHY_SECTIONS,
} = require('./constants')
const { collectCssCustomProperties } = require('./render-css')
const { formatPath, isPlainObject } = require('./utils')

function collectFlattenedLeaves(obj, leaves = {}, pathParts = []) {
  Object.entries(obj || {}).forEach(([k, v]) => {
    const nextPath = [...pathParts, k]

    if (isPlainObject(v)) {
      collectFlattenedLeaves(v, leaves, nextPath)
    } else {
      if (!leaves[k]) leaves[k] = []
      leaves[k].push(formatPath(nextPath))
    }
  })

  return leaves
}

function validateTokenValue(value, pathParts, errors) {
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      errors.push(`${formatPath(pathParts)} must be a finite number.`)
    }
    return
  }

  if (typeof value === 'string') {
    if (!value.trim()) {
      errors.push(`${formatPath(pathParts)} must not be an empty string.`)
    }
    return
  }

  errors.push(`${formatPath(pathParts)} must be a string or finite number.`)
}

function validateTokenTree(value, pathParts, errors) {
  if (isPlainObject(value)) {
    Object.entries(value).forEach(([k, v]) => {
      if (!k.trim()) {
        errors.push(`${formatPath(pathParts)} contains an empty token key.`)
      }
      validateTokenTree(v, [...pathParts, k], errors)
    })
    return
  }

  if (Array.isArray(value)) {
    errors.push(`${formatPath(pathParts)} must not be an array.`)
    return
  }

  validateTokenValue(value, pathParts, errors)
}

function validateScssFlattening(sectionName, section, errors) {
  const rest = { ...section }
  delete rest.baseTokens

  Object.entries(rest).forEach(([sectionKey, sectionValue]) => {
    if (TYPOGRAPHY_SECTIONS.has(sectionKey)) return

    const leaves = isPlainObject(sectionValue)
      ? collectFlattenedLeaves(sectionValue, {}, [sectionName, sectionKey])
      : { [sectionKey]: [`${sectionName}.${sectionKey}`] }

    Object.entries(leaves).forEach(([tokenName, paths]) => {
      if (paths.length > 1) {
        errors.push(
          `${sectionName}.${sectionKey} flattens multiple values into $${tokenName}: ${paths.join(', ')}.`
        )
      }
    })
  })
}

function validateCssCustomProperties(tokens, errors) {
  const customProperties = new Map()

  Object.entries(tokens).forEach(([sectionName, section]) => {
    if (!isPlainObject(section)) return

    const sectionProperties = collectCssCustomProperties(section, sectionName)

    sectionProperties.forEach(({ name, path: tokenPath }) => {
      if (customProperties.has(name)) {
        errors.push(
          `${tokenPath} and ${customProperties.get(name)} both generate ${name}.`
        )
        return
      }

      customProperties.set(name, tokenPath)
    })
  })
}

function validateTokens(tokens) {
  const errors = []

  if (!isPlainObject(tokens)) {
    return ['tokens must be a JSON object.']
  }

  REQUIRED_SECTIONS.forEach((sectionName) => {
    if (!isPlainObject(tokens[sectionName])) {
      errors.push(`${sectionName} section is required and must be an object.`)
    }
  })

  Object.entries(tokens).forEach(([sectionName, section]) => {
    if (!JS_IDENTIFIER.test(sectionName)) {
      errors.push(`${sectionName} is not a valid generated JS module section name.`)
    }

    if (!isPlainObject(section)) {
      errors.push(`${sectionName} must be an object.`)
      return
    }

    Object.entries(section).forEach(([exportName, exportValue]) => {
      if (!JS_IDENTIFIER.test(exportName)) {
        errors.push(`${sectionName}.${exportName} is not a valid JS export name.`)
      }

      if (TYPOGRAPHY_SECTIONS.has(exportName)) {
        if (!isPlainObject(exportValue)) {
          errors.push(`${sectionName}.${exportName} must be an object of typography token objects.`)
          return
        }

        Object.entries(exportValue).forEach(([tokenName, tokenValue]) => {
          if (!isPlainObject(tokenValue)) {
            errors.push(`${sectionName}.${exportName}.${tokenName} must be an object.`)
            return
          }
          validateTokenTree(tokenValue, [sectionName, exportName, tokenName], errors)
        })
        return
      }

      validateTokenTree(exportValue, [sectionName, exportName], errors)
    })

    validateScssFlattening(sectionName, section, errors)
  })

  validateCssCustomProperties(tokens, errors)

  return errors
}

function assertValidTokens(tokens) {
  const errors = validateTokens(tokens)

  if (errors.length) {
    const error = new Error(`Invalid token source:\n${errors.map(message => `- ${message}`).join('\n')}`)
    error.validationErrors = errors
    throw error
  }
}

module.exports = {
  assertValidTokens,
  validateTokens,
}
