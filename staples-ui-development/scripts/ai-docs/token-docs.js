const fs = require('fs')
const path = require('path')
const {
  ROOT_DIR,
  PACKAGE_ROOT_PATH,
  TOKEN_SOURCE_PATHS,
} = require('./config')
const { readFile } = require('./file-utils')

function getExistingTokenSourcePaths() {
  return TOKEN_SOURCE_PATHS.filter((relativePath) =>
    fs.existsSync(path.join(ROOT_DIR, relativePath))
  )
}

function extractTokenNames(content) {
  const names = new Set()

  const objectKeys = [
    ...content.matchAll(/^\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*:/gm),
  ]

  objectKeys.forEach((match) => {
    names.add(match[1])
  })

  const exports = [
    ...content.matchAll(/export const ([A-Za-z_$][A-Za-z0-9_$]*)/g),
  ]

  exports.forEach((match) => {
    names.add(match[1])
  })

  const scssVars = [
    ...content.matchAll(/\$([A-Za-z0-9_-]+)\s*:/g),
  ]

  scssVars.forEach((match) => {
    names.add(`$${match[1]}`)
  })

  const cssVars = [
    ...content.matchAll(/--([A-Za-z0-9_-]+)\s*:/g),
  ]

  cssVars.forEach((match) => {
    names.add(`--${match[1]}`)
  })

  return [...names].sort()
}

function categorizeToken(token) {
  const lower = token.toLowerCase()

  if (
    lower.includes('color') ||
    lower.includes('ink') ||
    lower.includes('blue') ||
    lower.includes('red') ||
    lower.includes('gray') ||
    lower.includes('green') ||
    lower.includes('yellow')
  ) {
    return 'Color Tokens'
  }

  if (
    lower.includes('font') ||
    lower.includes('type') ||
    lower.includes('typography') ||
    lower.includes('heading') ||
    lower.includes('body')
  ) {
    return 'Typography Tokens'
  }

  if (
    lower.includes('spacing') ||
    lower.includes('space') ||
    lower.includes('grid') ||
    lower.includes('gap') ||
    lower.includes('padding') ||
    lower.includes('margin')
  ) {
    return 'Spacing Tokens'
  }

  if (
    lower.includes('breakpoint') ||
    lower.includes('screen') ||
    lower.includes('media')
  ) {
    return 'Breakpoint Tokens'
  }

  return 'Other Tokens'
}

function buildTokenGroups() {
  const groups = new Map()

  getExistingTokenSourcePaths().forEach((relativePath) => {
    const fullPath = path.join(ROOT_DIR, relativePath)
    const tokens = extractTokenNames(readFile(fullPath))

    tokens.forEach((token) => {
      const category = categorizeToken(token)

      if (!groups.has(category)) {
        groups.set(category, [])
      }

      groups.get(category).push({
        token,
        source: relativePath,
      })
    })
  })

  return [...groups.entries()]
    .map(([category, tokens]) => ({
      category,
      tokens: tokens.sort((a, b) => a.token.localeCompare(b.token)),
    }))
    .sort((a, b) => a.category.localeCompare(b.category))
}

function generateTokenDoc() {
  const tokenGroups = buildTokenGroups()
  const sourcePaths = getExistingTokenSourcePaths()

  let output = `# UXE Token Guide

This file helps AI tools find and use available staples-ui design tokens.

## Rules

- Prefer exported staples-ui tokens over raw CSS values.
- Prefer color tokens instead of raw hex colors.
- Prefer typography tokens instead of deprecated typography helpers.
- Use generated CSS custom properties when styling plain CSS. They are prefixed with \`--sui-\` to avoid application-level name collisions.
- For one JavaScript token entry point, import \`{ tokens }\` from \`staples-ui/dist/styles/tokens/tokens\`.
- For one SCSS token entry point, import \`staples-ui/dist/styles/tokens/tokens.scss\`.
- In Next.js, load CSS custom property definitions once from the app global CSS entry point, such as \`_app.js\` or \`app/layout.js\`: \`import 'staples-ui/dist/styles/tokens/tokens.css'\`.
- Do not invent token names.
- If a token does not exist, ask for guidance or use the closest documented token.

## Token Source Files

These are the source files scanned by the generator:

${sourcePaths.map((filePath) => `- \`${PACKAGE_ROOT_PATH}/${filePath}\``).join('\n') || '- No token files found.'}
`

  tokenGroups.forEach(({ category, tokens }) => {
    output += `

## ${category}

${tokens.map(({ token, source }) => `- \`${token}\` from \`${PACKAGE_ROOT_PATH}/${source}\``).join('\n')}
`
  })

  return output
}

module.exports = {
  generateTokenDoc,
}
