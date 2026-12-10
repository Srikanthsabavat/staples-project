const fs = require('fs')
const path = require('path')
const { COMPONENTS_DIR, PACKAGE_NAME, ROOT_DIR } = require('./config')
const {
  walk,
  readFile,
  getRelative,
  cleanValue,
  toFileName,
} = require('./file-utils')
const { extractPropTypes } = require('./prop-types')
const { extractStoryMetadata } = require('./story-metadata')

function renderPropsTable(propTypes, storyProps) {
  const props = new Map(propTypes.map((prop) => [prop.name, { ...prop }]))
  storyProps.forEach((prop) =>
    props.set(prop.name, { ...props.get(prop.name), ...prop })
  )
  if (!props.size) return '- No public props documented.'
  return [
    '| Prop | Type | Default | Category | Description |',
    '|---|---|---|---|---|',
    ...[...props.values()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(
        (prop) =>
          `| \`${cleanValue(prop.name)}\` | ${cleanValue(prop.type) || '-'} | ${cleanValue(prop.defaultValue) || '-'} | ${cleanValue(prop.category) || '-'} | ${cleanValue(prop.description) || '-'} |`
      ),
  ].join('\n')
}

function generateComponentDoc(metadata) {
  const sourcePath = getRelative(metadata.sourceFile)
  const importPath = `${PACKAGE_NAME}/${sourcePath.replace(/^src\//, 'dist/').replace(/\.(js|jsx|ts|tsx)$/, '')}`
  const importStatement =
    metadata.importedName === 'default'
      ? `import ${metadata.componentName} from '${importPath}'`
      : `import { ${metadata.importedName}${metadata.importedName === metadata.componentName ? '' : ` as ${metadata.componentName}`} } from '${importPath}'`
  const propTypes = extractPropTypes(
    readFile(metadata.sourceFile),
    metadata.componentName
  )
  const description = metadata.description
    ? `${metadata.description
        .trim()
        .split('\n')
        .map((line) => line.trimEnd())
        .join('\n')}\n\n`
    : ''
  return {
    componentName: metadata.componentName,
    fileName: `${toFileName(metadata.componentName)}.md`,
    importPath,
    importStatement,
    content: `# ${metadata.componentName}

${description}## Import

Import directly from the component module to preserve tree shaking.

\`\`\`js
${importStatement}
\`\`\`

## Props

${renderPropsTable(propTypes, metadata.storyProps)}

## Example

This example is generated from the Storybook base story arguments.

\`\`\`jsx
${metadata.example}
\`\`\`
`,
  }
}

function generateComponentDocs() {
  if (!fs.existsSync(COMPONENTS_DIR)) return []
  const docs = new Map()
  walk(COMPONENTS_DIR)
    .filter((file) => /\.stories\.(js|jsx|ts|tsx)$/.test(file))
    .sort()
    .forEach((storyFile) => {
      let metadata
      try {
        metadata = extractStoryMetadata(storyFile)
      } catch (error) {
        throw new Error(
          `Could not parse ${getRelative(storyFile)}: ${error.message}`
        )
      }
      if (!metadata) return
      const existing = docs.get(metadata.componentName)
      if (!existing || metadata.storyProps.length > existing.storyProps.length)
        docs.set(metadata.componentName, metadata)
    })

  const indexFile = path.join(ROOT_DIR, 'src', 'index.js')
  const indexContent = readFile(indexFile)
  const exportBlock = indexContent.match(/export\s*\{([\s\S]*?)\}/)
  const exportedNames = new Set(
    exportBlock
      ? exportBlock[1]
          .split(',')
          .map((name) => name.trim())
          .filter(Boolean)
      : []
  )
  const componentImports = indexContent.matchAll(
    /import\s*\{([^}]+)\}\s*from\s*['"](\.\/components\/[^'"]+)['"]/g
  )
  for (const match of componentImports) {
    const sourceBase = path.resolve(path.dirname(indexFile), match[2])
    const sourceFile = [
      sourceBase,
      `${sourceBase}.js`,
      `${sourceBase}.jsx`,
    ].find((file) => fs.existsSync(file))
    if (!sourceFile) continue
    match[1]
      .split(',')
      .map((name) => name.trim())
      .filter((name) => exportedNames.has(name) && !docs.has(name))
      .forEach((componentName) =>
        docs.set(componentName, {
          componentName,
          importedName: componentName,
          sourceFile,
          description: '',
          storyProps: [],
          example: `<${componentName} />`,
        })
      )
  }

  return [...docs.values()]
    .map(generateComponentDoc)
    .sort((a, b) => a.componentName.localeCompare(b.componentName))
}

module.exports = { generateComponentDocs }
