const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { afterEach, test } = require('node:test')
const { addIcon, parseArgs, validateDefinition } = require('./add-icon')

const tempDirs = []

function createFixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'staples-ui-icon-add-'))
  tempDirs.push(root)
  const definitions = path.join(root, 'src', 'styles', 'icons')
  fs.mkdirSync(path.join(definitions, 'full'), { recursive: true })
  fs.mkdirSync(path.join(definitions, 'oversize'), { recursive: true })
  const scripts = path.join(root, 'scripts', 'icons')
  fs.mkdirSync(scripts, { recursive: true })
    ;['generate-icon-modules.js', 'generate-storybook-icon-metadata.js'].forEach((file) => {
      fs.writeFileSync(path.join(scripts, file), "require('node:fs').appendFileSync('generator-runs.txt', '1')\n")
    })
  const manifest = { full: [], rotated: [], oversize: [], renamed: [], special: [] }
  fs.writeFileSync(path.join(definitions, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  const source = path.join(root, 'incoming.json')
  fs.writeFileSync(source, JSON.stringify({ viewHeight: 24, viewWidth: 24, paths: ['M0 0h24v24H0z'] }))
  return { root, source }
}

afterEach(() => {
  while (tempDirs.length) {
    fs.rmSync(tempDirs.pop(), { recursive: true, force: true })
  }
})

test('parseArgs accepts the common positional icon workflow', () => {
  assert.deepEqual(parseArgs(['order-history', './icon.json']), { category: 'full', name: 'order-history', source: './icon.json' })
})

test('parseArgs accepts an oversize logo category', () => {
  assert.deepEqual(parseArgs(['partner-logo', './logo.json', 'oversize']), { category: 'oversize', name: 'partner-logo', source: './logo.json' })
})

test('addIcon copies a definition, registers it as direct-only, and regenerates outputs', () => {
  const fixture = createFixture()
  const result = addIcon({ name: 'order-history', source: fixture.source, category: 'full' }, { root: fixture.root })
  const manifest = JSON.parse(fs.readFileSync(path.join(fixture.root, 'src', 'styles', 'icons', 'manifest.json')))

  assert.equal(fs.readFileSync(path.join(fixture.root, 'generator-runs.txt'), 'utf8'), '11')
  assert.deepEqual(manifest.full, [{ name: 'order-history', file: 'order-history', legacyRegistry: false }])
  assert.equal(fs.existsSync(result.targetPath), true)
  assert.equal(result.importPath, 'staples-ui/dist/icons/order-history')
})

test('addIcon rolls back the definition and manifest when generation fails', () => {
  const fixture = createFixture()
  let generations = 0
  assert.throws(
    () =>
      addIcon(
        { name: 'broken-icon', source: fixture.source, category: 'full' },
        {
          root: fixture.root,
          regenerate: () => {
            generations += 1
            if (generations === 1) throw new Error('generation failed')
          },
        }
      ),
    /generation failed/
  )

  const manifest = JSON.parse(fs.readFileSync(path.join(fixture.root, 'src', 'styles', 'icons', 'manifest.json')))
  assert.deepEqual(manifest.full, [])
  assert.equal(fs.existsSync(path.join(fixture.root, 'src', 'styles', 'icons', 'full', 'broken-icon.json')), false)
  assert.equal(generations, 2)
})

test('addIcon rejects duplicate names before writing files', () => {
  const fixture = createFixture()
  const manifestPath = path.join(fixture.root, 'src', 'styles', 'icons', 'manifest.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath))
  manifest.full.push({ name: 'account', file: 'account' })
  fs.writeFileSync(manifestPath, JSON.stringify(manifest))

  assert.throws(() => addIcon({ name: 'account', source: fixture.source, category: 'full' }, { root: fixture.root, regenerate: () => { } }), /already exists/)
})

test('addIcon requires a canonical lowercase kebab-case public name', () => {
  const fixture = createFixture()
  assert.throws(() => addIcon({ name: 'Order History', source: fixture.source, category: 'full' }, { root: fixture.root, regenerate: () => { } }), /lowercase kebab-case/)
})

test('oversize definitions require explicit dimensions', () => {
  assert.throws(() => validateDefinition({ paths: ['M0 0'] }, 'oversize'), /require positive viewHeight and viewWidth/)
})

test('oversize logos reject icon-only module overrides', () => {
  const fixture = createFixture()
  assert.throws(
    () =>
      addIcon(
        {
          name: 'partner-logo',
          source: fixture.source,
          category: 'oversize',
          module: 'different-module',
        },
        { root: fixture.root, regenerate: () => { } }
      ),
    /apply only to icons/
  )
})