const fs = require('fs')
const path = require('path')
const { INPUT_FILE, ROOT_DIR } = require('./constants')
const { loadTokens } = require('./token-files')
const { cssCustomPropertyName, flatten } = require('./utils')

const DEFAULT_EXTENSIONS = new Set([
  '.css',
  '.js',
  '.jsx',
  '.scss',
  '.ts',
  '.tsx',
])

const DEFAULT_EXCLUDED_PARTS = [
  '.git',
  'coverage',
  'dist',
  'node_modules',
  path.join('src', 'release-notes'),
  path.join('src', 'styles', 'tokens'),
]

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function normalizePath(filePath) {
  return filePath.split(path.sep).join('/')
}

function normalizeValue(value) {
  return String(value).trim().toLowerCase()
}

function hasLegacyColorsImport(content) {
  return /import\s*\{\s*[^}]*\bcolors\b[^}]*\}\s*from\s*(["'])[^"']*styles\/colors\1/.test(content)
}

const REMOVED_TOKEN_EXPORTS = [
  'redPallet',
  'pinkPallet',
  'earthPallet',
  'orangePallet',
  'yellowPallet',
  'greenPallet',
  'bluePallet',
  'navyPallet',
  'tealPallet',
  'grayPallet',
  'transparentWhitePallet',
  'transparentBlackPallet',
  'palletTokens',
  'typographyTokens',
  'iconTokens',
  'borderTokens',
  'backgroundTokens',
  'inkTokens',
  'staplesBrandTokens',
  'privateBrandTokens',
]

const REMOVED_TOKEN_NAMESPACES = [
  'textColors',
  'linkColors',
  'overlay',
  'background',
  'backgroundInteractive',
  'backgroundSupport',
  'staples',
  'easyRewards',
  'rewards',
  'programs',
  'pickmeUpProvision',
  'perk',
  'perkEco',
  'staplesTech',
  'trueRed',
  'workPlace',
  'alera',
  'quill',
  'universal',
]

function isExcluded(filePath, rootDir = ROOT_DIR) {
  const relativePath = path.relative(rootDir, filePath)

  return DEFAULT_EXCLUDED_PARTS.some(excludedPath => relativePath === excludedPath || relativePath.startsWith(`${excludedPath}${path.sep}`))
}

function collectFiles(entryPaths, {
  extensions = DEFAULT_EXTENSIONS,
  rootDir = ROOT_DIR,
} = {}) {
  const files = []

  function visit(entryPath) {
    const absolutePath = path.resolve(rootDir, entryPath)

    if (!fs.existsSync(absolutePath) || isExcluded(absolutePath, rootDir)) {
      return
    }

    const stat = fs.statSync(absolutePath)

    if (stat.isDirectory()) {
      fs.readdirSync(absolutePath).forEach(child => visit(path.relative(rootDir, path.join(absolutePath, child))))
      return
    }

    if (stat.isFile() && extensions.has(path.extname(absolutePath))) {
      files.push(absolutePath)
    }
  }

  entryPaths.forEach(visit)

  return files.sort()
}

function buildExplicitReplacements(migrations = [], {
  includeLegacyColorMigrations = false,
  includeTypographyMigrations = true,
} = {}) {
  const importReplacements = [
    ...(includeTypographyMigrations ? [
      {
        type: 'js-token-import',
        from: 'removed named exports from styles/tokens',
        to: 'tokens from styles/tokens',
        pattern: new RegExp(`import\\s*\\{\\s*(?=[^}]*(?:\\b${REMOVED_TOKEN_EXPORTS.join('\\b|\\b')}\\b))([^}]+)\\}\\s*from\\s*(["'])([^"']*styles/tokens)\\2(\\s*;?)`, 'g'),
        replace: (match, specifierList, quote, source, suffix) => {
          const specifiers = specifierList
            .split(',')
            .map(specifier => specifier.trim())
            .filter(Boolean)
          const migratedSpecifiers = specifiers.map((specifier) => {
            const specifierMatch = specifier.match(/^(\w+)(?:\s+as\s+(\w+))?$/)

            if (!specifierMatch || !REMOVED_TOKEN_EXPORTS.includes(specifierMatch[1])) {
              return specifier
            }

            return specifierMatch[2] ? `tokens as ${specifierMatch[2]}` : 'tokens'
          })
          const uniqueSpecifiers = [...new Set(migratedSpecifiers)]

          return `import { ${uniqueSpecifiers.join(', ')} } from ${quote}${source}${quote}${suffix}`
        },
      },
      {
        type: 'js-token-namespace',
        from: 'removed styles/tokens named export',
        to: 'combined tokens namespace',
        pattern: new RegExp(`\\b(${REMOVED_TOKEN_EXPORTS.join('|')})(\\s*\\.\\s*)(?:(${REMOVED_TOKEN_NAMESPACES.join('|')})(\\s*\\.\\s*))?([A-Za-z_$][\\w$]*)`, 'g'),
        replace: (match, tokenObject, access, namespace, nestedAccess, tokenName) => `tokens${access}${tokenName}`,
      },
    ] : []),
    ...(includeLegacyColorMigrations ? [
      {
        type: 'js-color-import',
        from: 'styles/colors import',
        to: 'styles/colors plus tokens from styles/tokens',
        pattern: /import\s*\{\s*([^}]*\bcolors\b[^}]*)\}\s*from\s*(["'])([^"']*styles\/)colors\2(\s*;?)/g,
        unlessPattern: /import\s*\{\s*[^}]*\btokens\b(?!\s+as\b)[^}]*\}\s*from\s*(["'])[^"']*styles\/tokens\1/,
        replace: (match, specifierList, quote, sourcePrefix, suffix) => {
          const colorImport = `import { ${specifierList.trim()} } from ${quote}${sourcePrefix}colors${quote}${suffix}`
          const tokenImport = `import { tokens } from ${quote}${sourcePrefix}tokens${quote}${suffix}`

          return `${colorImport}\n${tokenImport}`
        },
      },
    ] : []),
    ...(includeTypographyMigrations ? [
    {
      type: 'js-token-import',
      from: 'typographyTokens from styles/tokens/typography',
      to: 'tokens from styles/tokens',
      pattern: /import\s*\{\s*([^}]*\btypographyTokens\b[^}]*)\}\s*from\s*(["'])([^"']*styles\/tokens\/)typography\2(\s*;?)/g,
      replace: (match, specifierList, quote, sourcePrefix, suffix) => {
        const specifiers = specifierList
          .split(',')
          .map(specifier => specifier.trim())
          .filter(Boolean)
        const typographyTokenSpecifiers = specifiers
          .filter(specifier => /^typographyTokens(?:\s+as\s+\w+)?$/.test(specifier))
          .map(specifier => specifier.replace(/^typographyTokens/, 'tokens'))
        const remainingSpecifiers = specifiers.filter(specifier => !/^typographyTokens(?:\s+as\s+\w+)?$/.test(specifier))
        const tokenImport = `import { ${typographyTokenSpecifiers.join(', ')} } from ${quote}${sourcePrefix.replace(/\/tokens\/$/, '/')}tokens${quote}${suffix}`

        if (!remainingSpecifiers.length) {
          return tokenImport
        }

        return `import { ${remainingSpecifiers.join(', ')} } from ${quote}${sourcePrefix}typography${quote}${suffix}\n${tokenImport}`
      },
    },
    {
      type: 'js-token-namespace',
      from: 'typographyTokens textColors/linkColors namespace',
      to: 'combined tokens namespace',
      pattern: /\b(\w+)(\s*\.\s*)(?:textColors|linkColors)(\s*\.\s*)([A-Za-z_$][\w$]*)/g,
      replace: (match, tokenObject, access, nestedAccess, tokenName) => {
        const combinedTokenObject = tokenObject === 'typographyTokens' ? 'tokens' : tokenObject

        return `${combinedTokenObject}${access}${tokenName}`
      },
    },
    ] : []),
  ]

  return importReplacements.concat(migrations.flatMap(({ from, to }) => {
    const fromCss = cssCustomPropertyName(from)
    const toCss = cssCustomPropertyName(to)

    return [
      ...(includeLegacyColorMigrations ? [
        {
          type: 'js-color-member',
          from: `colors.${from}`,
          to: `tokens.${to}`,
          pattern: new RegExp(`\\bcolors(\\s*\\??\\.\\s*)${escapeRegExp(from)}(?![\\w$])`, 'g'),
          replace: () => `tokens.${to}`,
        },
        {
          type: 'js-color-bracket',
          from: `colors["${from}"]`,
          to: `tokens["${to}"]`,
          pattern: new RegExp(`\\bcolors(\\s*\\[\\s*)(["'])${escapeRegExp(from)}\\2(\\s*\\])`, 'g'),
          replace: (match, open, quote, close) => `tokens${open}${quote}${to}${quote}${close}`,
        },
      ] : []),
      ...(from !== to ? [{
        type: 'js-token-member',
        from: `tokens.${from}`,
        to: `tokens.${to}`,
        pattern: new RegExp(`\\btokens(\\s*\\??\\.\\s*)${escapeRegExp(from)}(?![\\w$])`, 'g'),
        replace: (match, access) => `tokens${access}${to}`,
      },
      {
        type: 'js-token-bracket',
        from: `tokens["${from}"]`,
        to: `tokens["${to}"]`,
        pattern: new RegExp(`\\btokens(\\s*\\[\\s*)(["'])${escapeRegExp(from)}\\2(\\s*\\])`, 'g'),
        replace: (match, open, quote, close) => `tokens${open}${quote}${to}${quote}${close}`,
      },
      {
        type: 'scss-token',
        from: `$${from}`,
        to: `$${to}`,
        pattern: new RegExp(`\\$${escapeRegExp(from)}(?![\\w-]|\\s*:)`, 'g'),
      }] : []),
      ...(fromCss !== toCss ? [{
        type: 'css-custom-property',
        from: fromCss,
        to: toCss,
        pattern: new RegExp(`${escapeRegExp(fromCss)}(?![\\w-])`, 'g'),
      }] : []),
    ]
  }))
}

function buildValueSuggestions(tokens, valueMode = 'no-choice', valueCategory = 'colors') {
  const groupedByValue = new Map()

  Object.entries(tokens).forEach(([, sectionValue]) => {
    Object.entries(flatten(sectionValue)).forEach(([tokenName, tokenValue]) => {
      let normalized = normalizeValue(tokenValue)

      if (valueCategory === 'typography') {
        if (/(?:font_size|letter_spacing)/i.test(tokenName)) {
          normalized = `${normalized}px`
        } else if (!/font_family/i.test(tokenName)) {
          return
        }
      }

      if (valueCategory === 'elevation' && (normalized === 'none' || !normalized.includes('rgba('))) {
        return
      }

      if (!groupedByValue.has(normalized)) {
        groupedByValue.set(normalized, [])
      }

      groupedByValue.get(normalized).push(tokenName)
    })
  })

  return Array.from(groupedByValue.entries())
    .filter(([, tokenNames]) => {
      if (valueMode === 'choice') {
        return tokenNames.length > 1
      }

      if (valueMode === 'all') {
        return tokenNames.length > 0
      }

      return tokenNames.length === 1
    })
    .map(([rawValue, tokenNames]) => {
      let pattern = new RegExp(`(?<![\\w.-])${escapeRegExp(rawValue)}(?![\\w-])`, 'gi')
      let matchGroup = 0

      if (valueCategory === 'typography') {
        const tokenName = tokenNames[0]
        const property = /font_size/i.test(tokenName)
          ? 'font-size'
          : /letter_spacing/i.test(tokenName)
            ? 'letter-spacing'
            : 'font-family'
        pattern = new RegExp(`\\b${property}\\s*:\\s*(${escapeRegExp(rawValue)})(?![\\w-])`, 'gi')
        matchGroup = 1
      }

      if (valueCategory === 'elevation') {
        pattern = new RegExp(`\\bbox-shadow\\s*:\\s*(${escapeRegExp(rawValue)})(?![\\w-])`, 'gi')
        matchGroup = 1
      }

      return {
        type: tokenNames.length === 1 ? 'raw-value' : 'raw-value-choice',
        from: rawValue,
        to: tokenNames.join(', '),
        pattern,
        matchGroup,
      }
    })
}

function findLine(content, index) {
  return content.slice(0, index).split(/\r?\n/).length
}

function hasOverlap(ranges, start, end) {
  return ranges.some(([rangeStart, rangeEnd]) => start < rangeEnd && end > rangeStart)
}

function replacementText(replacement, match) {
  if (replacement.replace) {
    return replacement.replace(...match)
  }

  return replacement.to
}

function scanContent(content, replacements, valueSuggestions = []) {
  const findings = []
  const matchedRanges = []

  replacements.forEach((replacement, replacementIndex) => {
    if (replacement.unlessPattern && replacement.unlessPattern.test(content)) {
      return
    }

    let match

    while ((match = replacement.pattern.exec(content)) !== null) {
      const end = match.index + match[0].length

      if (hasOverlap(matchedRanges, match.index, end)) {
        continue
      }

      matchedRanges.push([match.index, end])
      const immediateReplacement = replacementText(replacement, match)
      const finalReplacement = applyExplicitReplacements(
        immediateReplacement,
        replacements.slice(replacementIndex + 1)
      )
      findings.push({
        type: replacement.type,
        from: match[0],
        to: finalReplacement,
        index: match.index,
        line: findLine(content, match.index),
      })
    }
  })

  valueSuggestions.forEach((suggestion) => {
    let match

    while ((match = suggestion.pattern.exec(content)) !== null) {
      const matchedValue = match[suggestion.matchGroup || 0]
      const valueOffset = suggestion.matchGroup ? match[0].lastIndexOf(matchedValue) : 0
      const valueIndex = match.index + valueOffset
      const precedingCharacter = content[valueIndex - 1]

      if (content.slice(Math.max(0, valueIndex - 4), valueIndex) === 'sui-') {
        continue
      }

      if (suggestion.from === 'transparent' && (precedingCharacter === '$' || precedingCharacter === '.')) {
        continue
      }

      findings.push({
        type: suggestion.type,
        from: matchedValue,
        to: suggestion.to,
        index: valueIndex,
        line: findLine(content, valueIndex),
      })
    }
  })

  return findings.sort((a, b) => a.index - b.index)
}

function applyExplicitReplacements(content, replacements) {
  return replacements.reduce(
    (nextContent, replacement) => replacement.unlessPattern && replacement.unlessPattern.test(nextContent)
      ? nextContent
      : nextContent.replace(replacement.pattern, replacement.replace || replacement.to),
    content
  )
}

function lintTokenMigrations({
  entryPaths = ['src'],
  fix = false,
  includeLegacyColorMigrations = false,
  includeValues = true,
  includeTypographyMigrations = true,
  valueCategory = 'colors',
  valueMode = 'no-choice',
  migrations,
  rootDir = ROOT_DIR,
  inputFile = INPUT_FILE,
} = {}) {
  const explicitReplacements = buildExplicitReplacements(migrations, {
    includeLegacyColorMigrations,
    includeTypographyMigrations,
  })
  const tokenSource = includeValues ? loadTokens(inputFile) : null
  const selectedTokenSource = tokenSource && tokenSource[valueCategory]
    ? tokenSource[valueCategory]
    : tokenSource
  const safeTokenSource = valueCategory === 'typography' && selectedTokenSource.baseTokens
    ? { baseTokens: selectedTokenSource.baseTokens }
    : valueCategory === 'elevation'
      ? { elevation: selectedTokenSource }
      : selectedTokenSource
  const valueSuggestions = includeValues
    ? buildValueSuggestions(safeTokenSource, valueMode, valueCategory)
    : []
  const files = collectFiles(entryPaths, { rootDir })
  const results = []

  files.forEach((filePath) => {
    const content = fs.readFileSync(filePath, 'utf8')
    let fileExplicitReplacements = includeLegacyColorMigrations && !hasLegacyColorsImport(content)
      ? explicitReplacements.filter(({ type }) => type !== 'js-color-member' && type !== 'js-color-bracket')
      : explicitReplacements
    let findings = scanContent(content, fileExplicitReplacements, valueSuggestions)

    if (includeLegacyColorMigrations && !findings.some(({ type }) => type === 'js-color-member' || type === 'js-color-bracket')) {
      fileExplicitReplacements = fileExplicitReplacements.filter(({ type }) => type !== 'js-color-import')
      findings = scanContent(content, fileExplicitReplacements, valueSuggestions)
    }

    if (!findings.length) {
      return
    }

    if (fix) {
      const nextContent = applyExplicitReplacements(content, fileExplicitReplacements)

      if (nextContent !== content) {
        fs.writeFileSync(filePath, nextContent, 'utf8')
      }
    }

    results.push({
      filePath,
      relativePath: normalizePath(path.relative(rootDir, filePath)),
      findings,
    })
  })

  return results
}

module.exports = {
  buildExplicitReplacements,
  buildValueSuggestions,
  collectFiles,
  lintTokenMigrations,
  scanContent,
}
