/* eslint-disable no-console */

const { spawnSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const ROOT = path.resolve(__dirname, '..', '..')
const SUPPORTED_CATEGORIES = new Set(['full', 'oversize'])
const ICON_CATEGORIES = ['full', 'rotated', 'renamed', 'special']

const usage = `Add a raw icon or logo definition and regenerate the icon system.

Usage:
  npm run icons:add -- <public-name> <definition.json> [full|oversize]
  node scripts/icons/add-icon.js --name <public-name> --source <definition.json> [options]

Options:
  --category <full|oversize>  Use full for an icon (default) or oversize for a logo.
  --file <file-name>          Definition filename without .json. Defaults to --name.
  --module <module-name>      Icon module filename when it differs from --file.
  --component <export-name>   Icon export-name override for exceptional names.
  --help                      Show this help.

Examples:
  npm run icons:add -- order-history C:\\Downloads\\order-history.json
  npm run icons:add -- partner-logo ./partner-logo.json oversize`

function parseArgs(argv) {
  const options = { category: 'full' }
  if (argv.length === 1 && ['--help', '-h', 'help'].includes(argv[0])) {
    return { ...options, help: true }
  }
  const positional = []
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index]
    if (argument === '--help' || argument === '-h') {
      options.help = true
      continue
    }
    if (!argument.startsWith('--')) {
      positional.push(argument)
      continue
    }
    const key = argument.slice(2)
    if (!['name', 'source', 'category', 'file', 'module', 'component'].includes(key)) {
      throw new Error(`Unknown option: ${argument}`)
    }
    const value = argv[index + 1]
    if (!value || value.startsWith('--')) throw new Error(`Missing value for ${argument}`)
    options[key] = value
    index += 1
  }
  if (positional.length > 3) throw new Error(`Unexpected argument: ${positional[3]}`)
  const [name, source, category] = positional
  if (name && !options.name) options.name = name
  if (source && !options.source) options.source = source
  if (category) options.category = category
  return options
}

function componentName(name, suffix = 'Icon') {
  const base = name
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
    .join('')
  return /^\d/.test(base) ? `Icon${base}` : `${base}${suffix}`
}

function validateSegment(value, label) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(value || '')) {
    throw new Error(`${label} must contain only letters, numbers, hyphens, or underscores and cannot start with punctuation.`)
  }
}

function validateDefinition(definition, category) {
  if (!definition || Array.isArray(definition) || typeof definition !== 'object') {
    throw new Error('The source definition must be a JSON object.')
  }
  if (!Array.isArray(definition.paths) || definition.paths.length === 0 || definition.paths.some((item) => typeof item !== 'string' || item.length === 0)) {
    throw new Error('The source definition must include a non-empty paths array of SVG path strings.')
  }
  ;['viewHeight', 'viewWidth'].forEach((property) => {
    if (definition[property] !== undefined && (typeof definition[property] !== 'number' || definition[property] <= 0)) {
      throw new Error(`${property} must be a positive number when provided.`)
    }
  })
  if (category === 'oversize' && (!definition.viewHeight || !definition.viewWidth)) {
    throw new Error('Oversize logo definitions require positive viewHeight and viewWidth values.')
  }
  ;['pathColors', 'strokeColors', 'strokeWidth'].forEach((property) => {
    if (definition[property] !== undefined && !Array.isArray(definition[property])) {
      throw new Error(`${property} must be an array when provided.`)
    }
  })
}

function readManifest(root) {
  const manifestPath = path.join(root, 'src', 'styles', 'icons', 'manifest.json')
  if (!fs.existsSync(manifestPath)) throw new Error(`Icon manifest not found: ${manifestPath}`)
  const original = fs.readFileSync(manifestPath, 'utf8')
  const manifest = JSON.parse(original)
  return { manifest, manifestPath, original }
}

function definitionPath(root, category, file) {
  return path.join(root, 'src', 'styles', 'icons', category, `${file}.json`)
}

function isSamePath(left, right) {
  const normalize = (value) => {
    const resolved = path.resolve(value)
    return process.platform === 'win32' ? resolved.toLowerCase() : resolved
  }
  return normalize(left) === normalize(right)
}

function entryModule(entry) {
  return entry.module || entry.file
}

function entryComponent(entry, suffix = 'Icon') {
  return entry.component || componentName(entry.name, suffix)
}

function validateUniqueEntry(manifest, entry, category) {
  const relatedCategories = category === 'oversize' ? ['oversize'] : ICON_CATEGORIES
  const entries = relatedCategories.flatMap((key) => manifest[key] || [])
  if (entries.some(({ name }) => name === entry.name)) {
    throw new Error(`An ${category === 'oversize' ? 'logo' : 'icon'} named "${entry.name}" already exists.`)
  }

  const module = entryModule(entry)
  if (entries.some((existing) => entryModule(existing) === module)) {
    throw new Error(`The generated module "${module}" already exists.`)
  }

  const suffix = category === 'oversize' ? 'Logo' : 'Icon'
  const generatedComponent = entryComponent(entry, suffix)
  if (entries.some((existing) => entryComponent(existing, suffix) === generatedComponent)) {
    throw new Error(`The generated component "${generatedComponent}" already exists.`)
  }
}

function runGenerators(root) {
  const scripts = [path.join(root, 'scripts', 'icons', 'generate-icon-modules.js'), path.join(root, 'scripts', 'icons', 'generate-storybook-icon-metadata.js')]
  scripts.forEach((script) => {
    const result = spawnSync(process.execPath, [script], { cwd: root, stdio: 'inherit' })
    if (result.status !== 0) throw new Error(`Icon generation failed: ${path.basename(script)}`)
  })
}

function addIcon(options, settings = {}) {
  const root = settings.root || ROOT
  const regenerate = settings.regenerate || (() => runGenerators(root))
  const name = options.name?.trim()
  const category = options.category || 'full'
  if (!name) throw new Error('A public icon name is required.')
  if (!options.source) throw new Error('A source definition path is required.')
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
    throw new Error('The public name must use lowercase kebab-case.')
  }
  if (!SUPPORTED_CATEGORIES.has(category)) {
    throw new Error('--category must be either full or oversize. Add aliases, rotations, and composite icons manually.')
  }
  if (category === 'oversize' && (options.module || options.component)) {
    throw new Error('--module and --component overrides apply only to icons, not oversize logos.')
  }

  const file = options.file || name
  validateSegment(file, '--file')
  if (options.module) validateSegment(options.module, '--module')
  if (options.component && !/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(options.component)) {
    throw new Error('--component must be a valid JavaScript identifier.')
  }

  const sourcePath = path.resolve(options.source)
  if (!fs.existsSync(sourcePath)) throw new Error(`Source definition not found: ${sourcePath}`)
  let definition
  try {
    definition = JSON.parse(fs.readFileSync(sourcePath, 'utf8'))
  } catch (error) {
    throw new Error(`Source definition is not valid JSON: ${error.message}`)
  }
  validateDefinition(definition, category)

  const { manifest, manifestPath, original } = readManifest(root)
  if (!Array.isArray(manifest[category])) throw new Error(`Manifest category is missing: ${category}`)
  const entry = { name, file, legacyRegistry: false }
  if (options.module) entry.module = options.module
  if (options.component) entry.component = options.component
  validateUniqueEntry(manifest, entry, category)

  const targetPath = definitionPath(root, category, file)
  const sourceIsTarget = isSamePath(sourcePath, targetPath)
  if (!sourceIsTarget && fs.existsSync(targetPath)) {
    throw new Error(`Definition target already exists: ${targetPath}`)
  }

  let targetCreated = false
  try {
    if (!sourceIsTarget) {
      fs.mkdirSync(path.dirname(targetPath), { recursive: true })
      fs.writeFileSync(targetPath, `${JSON.stringify(definition, null, 2)}\n`)
      targetCreated = true
    }
    manifest[category].push(entry)
    fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`)
    regenerate()
  } catch (error) {
    fs.writeFileSync(manifestPath, original)
    if (targetCreated && fs.existsSync(targetPath)) fs.rmSync(targetPath)
    try {
      regenerate()
    } catch (restoreError) {
      console.error(`Warning: could not regenerate restored icon outputs: ${restoreError.message}`)
    }
    throw error
  }

  const importPath = category === 'oversize' ? `staples-ui/dist/icons/logos/${file}` : `staples-ui/dist/icons/${entryModule(entry)}`
  return { category, entry, importPath, targetPath }
}

function main() {
  try {
    const options = parseArgs(process.argv.slice(2))
    if (options.help) {
      console.log(usage)
      return
    }
    const result = addIcon(options)
    console.log(`Added ${result.category === 'oversize' ? 'logo' : 'icon'} "${result.entry.name}".`)
    console.log(`Definition: ${path.relative(ROOT, result.targetPath)}`)
    console.log(`Import: ${result.importPath}`)
    console.log('Review the artwork in Storybook and include the icon in the release notes.')
  } catch (error) {
    console.error(error.message)
    console.error('\nRun npm run icons:add -- help for usage.')
    process.exitCode = 1
  }
}

if (require.main === module) main()

module.exports = {
  addIcon,
  componentName,
  parseArgs,
  validateDefinition,
}