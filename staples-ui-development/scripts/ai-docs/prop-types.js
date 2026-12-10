function findBalancedObject(content, startIndex) {
  const openIndex = content.indexOf('{', startIndex)

  if (openIndex === -1) {
    return null
  }

  let depth = 0
  let inString = false
  let stringChar = ''
  let escaped = false

  for (let i = openIndex; i < content.length; i += 1) {
    const char = content[i]

    if (inString) {
      if (escaped) {
        escaped = false
      } else if (char === '\\') {
        escaped = true
      } else if (char === stringChar) {
        inString = false
      }

      continue
    }

    if (char === '\'' || char === '"' || char === '`') {
      inString = true
      stringChar = char
      continue
    }

    if (char === '{') {
      depth += 1
    }

    if (char === '}') {
      depth -= 1

      if (depth === 0) {
        return content.slice(openIndex + 1, i)
      }
    }
  }

  return null
}

function splitTopLevelProperties(objectBody) {
  const results = []
  let current = ''
  let depth = 0
  let inString = false
  let stringChar = ''
  let escaped = false

  for (let i = 0; i < objectBody.length; i += 1) {
    const char = objectBody[i]

    if (inString) {
      current += char

      if (escaped) {
        escaped = false
      } else if (char === '\\') {
        escaped = true
      } else if (char === stringChar) {
        inString = false
      }

      continue
    }

    if (char === '\'' || char === '"' || char === '`') {
      inString = true
      stringChar = char
      current += char
      continue
    }

    if (char === '{' || char === '[' || char === '(') {
      depth += 1
    }

    if (char === '}' || char === ']' || char === ')') {
      depth -= 1
    }

    if (char === ',' && depth === 0) {
      if (current.trim()) {
        results.push(current.trim())
      }

      current = ''
      continue
    }

    current += char
  }

  if (current.trim()) {
    results.push(current.trim())
  }

  return results
}

function parsePropTypeProperty(propertyText) {
  const cleaned = propertyText
    .replace(/\/\/.*$/gm, '')
    .trim()

  const colonIndex = cleaned.indexOf(':')

  if (colonIndex === -1) {
    return null
  }

  const name = cleaned.slice(0, colonIndex)
    .trim()
    .replace(/^['"`]/, '')
    .replace(/['"`]$/, '')

  if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) {
    return null
  }

  return {
    name,
    type: cleaned.slice(colonIndex + 1).trim().replace(/\s+/g, ' '),
  }
}

function extractPropTypes(content, componentName) {
  content = content.replace(/\/\*[\s\S]*?\*\//g, '')
  const propTypesIndex = content.indexOf(`${componentName}.propTypes`)

  if (propTypesIndex === -1) {
    return []
  }

  const objectBody = findBalancedObject(content, propTypesIndex)

  if (!objectBody) {
    return []
  }

  return splitTopLevelProperties(objectBody)
    .map(parsePropTypeProperty)
    .filter(Boolean)
    .sort((a, b) => a.name.localeCompare(b.name))
}

module.exports = {
  extractPropTypes,
}
