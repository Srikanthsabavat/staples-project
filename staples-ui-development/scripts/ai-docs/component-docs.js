const fs = require('fs')
const path = require('path')
const {
  COMPONENTS_DIR,
  PACKAGE_NAME,
} = require('./config')
const {
  limitText,
  extractTestExample,
  extractSnapshotExample,
} = require('./examples')
const {
  walk,
  readFile,
  getRelative,
  cleanValue,
  toFileName,
} = require('./file-utils')
const { extractPropTypes } = require('./prop-types')

function getComponentFolders() {
  if (!fs.existsSync(COMPONENTS_DIR)) {
    return []
  }

  return fs.readdirSync(COMPONENTS_DIR)
    .filter((item) => fs.statSync(path.join(COMPONENTS_DIR, item)).isDirectory())
    .sort()
}

function getMainComponentFile(componentDir) {
  const componentName = path.basename(componentDir)
  const files = walk(componentDir)
    .filter((file) =>
      !file.includes('docs.') &&
      !file.includes('.stories.') &&
      !file.includes('.test.') &&
      !file.includes('.spec.') &&
      !file.includes('__snapshots__')
    )

  const preferred = files.find((file) =>
    path.basename(file).startsWith(componentName) &&
    !file.includes('.config.')
  )

  return preferred || files[0] || null
}

function getTestFile(componentDir) {
  return walk(componentDir)
    .find((file) => file.includes('.test.') || file.includes('.spec.')) || null
}

function getSnapshotFile(componentDir) {
  const snapshotDir = path.join(componentDir, '__snapshots__')

  if (!fs.existsSync(snapshotDir)) {
    return null
  }

  return fs.readdirSync(snapshotDir)
    .map((file) => path.join(snapshotDir, file))
    .find((file) => file.endsWith('.snap')) || null
}

function extractComponentName(content, fallbackName) {
  const exportFunction = content.match(/export function ([A-Z][A-Za-z0-9_]*)/)
  if (exportFunction) return exportFunction[1]

  const exportConst = content.match(/export const ([A-Z][A-Za-z0-9_]*)\s*=/)
  if (exportConst) return exportConst[1]

  const namedFunction = content.match(/function ([A-Z][A-Za-z0-9_]*)/)
  if (namedFunction) return namedFunction[1]

  return fallbackName
}

function getConsumerImportPath(sourcePath) {
  const distPath = sourcePath
    .replace(/^src\//, 'dist/')
    .replace(/\.(js|jsx|ts|tsx)$/, '')

  return `${PACKAGE_NAME}/${distPath}`
}

function renderPropsTable(props) {
  if (!props.length) {
    return '- No propTypes found.'
  }

  return [
    '| Prop | Type |',
    '|---|---|',
    ...props.map((prop) => `| \`${cleanValue(prop.name)}\` | ${cleanValue(prop.type)} |`),
  ].join('\n')
}

function generateComponentDoc(componentName) {
  const componentDir = path.join(COMPONENTS_DIR, componentName)
  const mainFile = getMainComponentFile(componentDir)

  if (!mainFile) {
    return null
  }

  const mainContent = readFile(mainFile)
  const sourcePath = getRelative(mainFile)
  const importPath = getConsumerImportPath(sourcePath)
  const detectedName = extractComponentName(mainContent, componentName)
  const props = extractPropTypes(mainContent, detectedName)

  const testFile = getTestFile(componentDir)
  const snapshotFile = getSnapshotFile(componentDir)

  let example = null

  if (testFile) {
    example = extractTestExample(readFile(testFile), detectedName)
  }

  if (!example && snapshotFile) {
    example = extractSnapshotExample(readFile(snapshotFile), detectedName)
  }

  if (!example) {
    example = `<${detectedName} />`
  }

  return {
    componentName: detectedName,
    fileName: `${toFileName(detectedName)}.md`,
    sourcePath,
    importPath,
    content: `# ${detectedName}

## Import

Use the direct component source import. Do not import from the package barrel because that can hurt tree shaking.

\`\`\`js
import { ${detectedName} } from '${importPath}'
\`\`\`

## Source

\`${sourcePath}\`

## Props

${renderPropsTable(props)}

## Example

This example is pulled from test/snapshot usage when available.

\`\`\`jsx
${limitText(example)}
\`\`\`
`,
  }
}

function generateComponentDocs() {
  return getComponentFolders()
    .map(generateComponentDoc)
    .filter(Boolean)
    .sort((a, b) => a.componentName.localeCompare(b.componentName))
}

module.exports = {
  generateComponentDocs,
}