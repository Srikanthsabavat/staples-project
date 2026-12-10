#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const legacyColorMigrations = require('./legacy-color-migrations.json')
const { ROOT_DIR } = require('./lib/constants')
const { lintTokenMigrations } = require('./lib/token-migration-linter')

const PACKAGE_TOKEN_FILES = [
  path.join(ROOT_DIR, 'dist/styles/tokens/tokens.json'),
  path.join(ROOT_DIR, 'src/styles/tokens/tokens.json'),
]

function resolvePackageTokenFile() {
  return PACKAGE_TOKEN_FILES.find(filePath => fs.existsSync(filePath)) || PACKAGE_TOKEN_FILES[PACKAGE_TOKEN_FILES.length - 1]
}

function formatFinding(finding) {
  if (finding.type === 'raw-value') {
    return `line ${finding.line}: hard-coded value ${finding.from} matches token ${finding.to}`
  }

  if (finding.type === 'raw-value-choice') {
    return `line ${finding.line}: hard-coded value ${finding.from} matches multiple tokens: ${finding.to}`
  }

  return `line ${finding.line}: replace ${finding.from} with ${finding.to}`
}

function normalizeMigrations(migrationConfig) {
  if (Array.isArray(migrationConfig)) {
    return migrationConfig
  }

  return migrationConfig.migrations || []
}

function runCli(argv = process.argv.slice(2), {
  rootDir = process.cwd(),
  inputFile = resolvePackageTokenFile(),
} = {}) {
  const fix = argv.includes('--fix')
  const includeLegacyVariables = argv.includes('--legacy-variables') || argv.includes('--legacy-colors')
  const includeApproximateLegacyVariables = argv.includes('--approximate-legacy-variables')
    || argv.includes('--approximate-legacy-colors')

  if (argv.includes('--breaking-tokens')) {
    throw new Error('Breaking token migrations are no longer supported. The token name migration went live in an earlier release.')
  }

  if (includeLegacyVariables && includeApproximateLegacyVariables) {
    throw new Error('Choose either exact or approximate legacy variable migrations, not both')
  }
  const includeHardCodedColors = argv.includes('--hard-coded-colors') || argv.includes('--suggestions') || argv.includes('--values')
  const includeHardCodedTypography = argv.includes('--hard-coded-typography')
  const includeHardCodedElevation = argv.includes('--hard-coded-elevation') || argv.includes('--hard-coded-shadows')
  const rawValueCategories = [
    includeHardCodedColors && 'colors',
    includeHardCodedTypography && 'typography',
    includeHardCodedElevation && 'elevation',
  ].filter(Boolean)

  if (rawValueCategories.length > 1) {
    throw new Error('Choose only one hard-coded value category per run: colors, typography, or elevation')
  }

  const includeHardCodedValues = rawValueCategories.length === 1
  const valueCategory = rawValueCategories[0] || 'colors'
  const hasMigrationCategory = includeLegacyVariables
    || includeApproximateLegacyVariables
    || includeHardCodedValues
  const includeTypographyMigrations = !hasMigrationCategory
  const valueMode = argv.includes('--choice') ? 'choice' : argv.includes('--no-choice') ? 'no-choice' : 'all'
  const entryPaths = argv.filter(arg => !arg.startsWith('--'))
  const normalizedLegacyColorMigrations = normalizeMigrations(legacyColorMigrations)
  const selectedLegacyColorMigrations = normalizedLegacyColorMigrations.filter(({ approximate = false }) => (
    includeApproximateLegacyVariables ? approximate : !approximate
  ))
  const activeMigrations = [
    ...(includeLegacyVariables || includeApproximateLegacyVariables ? selectedLegacyColorMigrations : []),
  ]
  const results = lintTokenMigrations({
    entryPaths: entryPaths.length ? entryPaths : ['src'],
    fix,
    includeLegacyColorMigrations: includeLegacyVariables || includeApproximateLegacyVariables,
    includeTypographyMigrations,
    includeValues: includeHardCodedValues,
    inputFile,
    migrations: activeMigrations,
    rootDir,
    valueCategory,
    valueMode,
  })

  if (!results.length) {
    console.log('No token migration issues found')
    return 0
  }

  results.forEach(({ relativePath, findings }) => {
    console.log(relativePath)
    findings.forEach(finding => console.log(`  - ${formatFinding(finding)}`))
  })

  const explicitCount = results.reduce(
    (count, { findings }) => count + findings.filter(({ type }) => type !== 'raw-value').length,
    0
  )
  const valueCount = results.reduce(
    (count, { findings }) => count + findings.filter(({ type }) => type === 'raw-value').length,
    0
  )
  const valueChoiceCount = results.reduce(
    (count, { findings }) => count + findings.filter(({ type }) => type === 'raw-value-choice').length,
    0
  )

  if (fix && explicitCount) {
    console.log(`Fixed ${explicitCount} explicit token migration issue${explicitCount === 1 ? '' : 's'}`)
  }

  if (valueCount) {
    console.log(`${valueCount} no-choice hard-coded value suggestion${valueCount === 1 ? '' : 's'} found`)
  }

  if (valueChoiceCount) {
    console.log(`${valueChoiceCount} choice hard-coded value suggestion${valueChoiceCount === 1 ? '' : 's'} found`)
  }

  return fix && valueCount === 0 && valueChoiceCount === 0 ? 0 : 1
}

if (require.main === module) {
  try {
    process.exitCode = runCli()
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}

module.exports = {
  runCli,
}
