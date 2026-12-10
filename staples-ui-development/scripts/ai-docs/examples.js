const { MAX_EXAMPLE_LENGTH } = require('./config')

function limitText(value, maxLength = MAX_EXAMPLE_LENGTH) {
  if (!value || value.length <= maxLength) {
    return value || ''
  }

  return `${value.slice(0, maxLength).trim()}\n{/* example shortened */}`
}

function extractTestExample(content, componentName) {
  const renderMatch = content.match(
    new RegExp(
      `render\\(\\s*(<${componentName}[\\s\\S]{0,${MAX_EXAMPLE_LENGTH}}?(?:</${componentName}>|\\/>)\\s*)\\)`,
      'm'
    )
  )

  if (renderMatch) {
    return renderMatch[1].trim()
  }

  const rendererMatch = content.match(
    new RegExp(
      `renderer\\.create\\(\\s*(<${componentName}[\\s\\S]{0,${MAX_EXAMPLE_LENGTH}}?(?:</${componentName}>|\\/>)\\s*)\\)`,
      'm'
    )
  )

  if (rendererMatch) {
    return rendererMatch[1].trim()
  }

  return null
}

function extractSnapshotExample(content, componentName) {
  const openClose = content.match(
    new RegExp(
      `<${componentName}[\\s\\S]{0,${MAX_EXAMPLE_LENGTH}}?</${componentName}>`,
      'm'
    )
  )

  if (openClose) {
    return openClose[0].trim()
  }

  const selfClosing = content.match(
    new RegExp(
      `<${componentName}[\\s\\S]{0,${MAX_EXAMPLE_LENGTH}}?/>`,
      'm'
    )
  )

  if (selfClosing) {
    return selfClosing[0].trim()
  }

  return null
}

module.exports = {
  limitText,
  extractTestExample,
  extractSnapshotExample,
}