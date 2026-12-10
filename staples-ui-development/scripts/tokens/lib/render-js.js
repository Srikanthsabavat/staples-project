const { JS_HEADER, JS_IDENTIFIER, TYPOGRAPHY_SECTIONS } = require('./constants')
const { isPlainObject, toKebabCase } = require('./utils')

function formatTokenValue(value, tokenName) {
  if (
    typeof value === 'number' &&
    /(^|[-_])(?:font[-_]?size|letter[-_]?spacing)(?:[-_]|$)/i.test(tokenName)
  ) {
    return `${value}px`
  }

  return value
}

function tokenNameForPath(pathParts) {
  const [sectionKey, tokenName, propName] = pathParts

  if (TYPOGRAPHY_SECTIONS.has(sectionKey) && tokenName && propName) {
    return `${tokenName}_${propName.replace(/-/g, '_')}`
  }

  return pathParts[pathParts.length - 1]
}

function objectToJs(obj, pathParts = []) {
  if (obj === null) return 'null'

  if (typeof obj !== 'object') {
    return JSON.stringify(formatTokenValue(obj, tokenNameForPath(pathParts)))
  }

  if (Array.isArray(obj)) {
    return `[${obj.map((v, index) => objectToJs(v, [...pathParts, String(index)])).join(', ')}]`
  }

  const entries = Object.entries(obj).map(([k, v]) => (
    `${JSON.stringify(k)}: ${objectToJs(v, [...pathParts, k])}`
  ))

  return `{\n  ${entries.join(',\n  ')}\n}`
}

function buildExports(section) {
  return Object.entries(section)
    .map(([key, value]) => `
export const ${key} = ${objectToJs(value, [key])};
`)
    .join('\n')
}

function buildJsContent(sectionData) {
  const exportsContent = buildExports(sectionData)

  return `
${JS_HEADER}

${exportsContent}
`.trim()
}

function leafContainerPaths(value, pathParts = []) {
  if (!isPlainObject(value)) return [pathParts.slice(0, -1)]

  const entries = Object.entries(value)

  if (entries.every(([, child]) => !isPlainObject(child))) {
    return [pathParts]
  }

  return entries.flatMap(([key, child]) => (
    leafContainerPaths(child, [...pathParts, key])
  ))
}

function spreadPathsForSection(section) {
  const paths = Object.entries(section).flatMap(([sectionKey, sectionValue]) => {
    if (TYPOGRAPHY_SECTIONS.has(sectionKey)) return [[sectionKey]]
    return leafContainerPaths(sectionValue, [sectionKey])
  })

  return paths.filter((pathParts, index) => (
    paths.findIndex(candidate => candidate.join('.') === pathParts.join('.')) === index
  ))
}

function moduleAccess(moduleName, pathParts) {
  return pathParts.reduce(
    (access, pathPart) => (
      JS_IDENTIFIER.test(pathPart)
        ? `${access}.${pathPart}`
        : `${access}[${JSON.stringify(pathPart)}]`
    ),
    moduleName
  )
}

function buildCombinedJsContent(tokens) {
  const sections = Object.entries(tokens).map(([sectionName, section]) => ({
    fileName: toKebabCase(sectionName),
    moduleName: `${sectionName}Module`,
    spreadPaths: spreadPathsForSection(section),
  }))
  const imports = sections.map(({ fileName, moduleName }) => (
    `import * as ${moduleName} from "./${fileName}";`
  )).sort()
  const spreads = sections.flatMap(({ moduleName, spreadPaths }) => (
    spreadPaths.map(pathParts => `  ...${moduleAccess(moduleName, pathParts)}`)
  ))

  return `
${JS_HEADER}
${imports.join('\n')}

export const tokens = {
${spreads.join(',\n')}
};
`.trim()
}

module.exports = {
  buildCombinedJsContent,
  buildExports,
  buildJsContent,
  formatTokenValue,
  leafContainerPaths,
  moduleAccess,
  objectToJs,
  spreadPathsForSection,
}
