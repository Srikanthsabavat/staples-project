const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { afterEach, test } = require('node:test')

const {
  buildTokenFiles,
  checkTokenFiles,
  cssCustomPropertyName,
  validateTokens,
  writeTokenFiles,
} = require('./generate-tokens')
const legacyColorMigrations = require('./legacy-color-migrations.json')
const {
  lintTokenMigrations,
  scanContent,
} = require('./lib/token-migration-linter')
const { runCli } = require('./lint-token-migrations')

const tempDirs = []

function makeTempDir() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'staples-ui-tokens-'))
  tempDirs.push(tempDir)
  return tempDir
}

function writeJson(filePath, value) {
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), 'utf8')
}

function withSilentConsole(callback) {
  const originalLog = console.log

  console.log = () => {}

  try {
    return callback()
  } finally {
    console.log = originalLog
  }
}

const sampleTokens = {
  colors: {
    baseTokens: {
      redPalette: {
        color_red_600: '#C00',
        color_white: '#FFFFFF',
        color_shadow: 'rgba(0, 0, 0, .09)',
      },
      orangePalette: {
        ink_orange: '#F47F20',
      },
      transparentPalette: {
        color_transparent: 'transparent',
      },
    },
    typographyTokens: {
      textColors: {
        text_brand: '#C00',
        color_text_brand: '#C00',
      },
    },
    iconTokens: {
      color_icon_brand: '#C00',
    },
    borderTokens: {
      color_border_brand: '#C00',
      color_border_brand_active: '#A30000',
    },
    backgroundTokens: {
      background_brand: '#C00',
      background_brand_hover: '#A30000',
    },
    staplesBrandTokens: {
      staples: {
        brand_primary: '#C00',
      },
    },
  },
  typography: {
    baseTokens: {
      typeScale: {
        font_family: 'Motiva',
        font_size_01: 12,
        line_height_01: 1.25,
        letter_spacing_00: 0,
      },
    },
    titleTokens: {
      title_1: {
        'font-size': 12,
        'line-height': 1.25,
      },
    },
  },
  elevation: {
    elevation_00: 'none',
    elevation_01: '0px 1px 0px 0px rgba(0, 0, 0, .09)',
  },
}

afterEach(() => {
  while (tempDirs.length) {
    fs.rmSync(tempDirs.pop(), { recursive: true, force: true })
  }
})

test('buildTokenFiles creates JS, SCSS, and CSS files for each token section', () => {
  const fileNames = buildTokenFiles(sampleTokens).map(({ fileName }) => fileName)

  assert.deepEqual(fileNames, [
    'colors.js',
    'colors.scss',
    'colors.css',
    'typography.js',
    'typography.scss',
    'typography.css',
    'elevation.js',
    'elevation.scss',
    'elevation.css',
    'tokens.js',
    'tokens.scss',
    'tokens.css',
    'tokens-custom-properties.scss',
    'tailwind.config.js',
  ])
})

test('generated JS resolves token values for runtime compatibility', () => {
  const colorsJs = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'colors.js')
    .content

  assert.doesNotMatch(colorsJs, /import tokens from "\.\/tokens\.json";/)
  assert.match(
    colorsJs,
    /"color_red_600": "#C00"/
  )
  assert.match(
    colorsJs,
    /"text_brand": "#C00"/
  )
})

test('generated JS omits tokens.json imports', () => {
  const elevationJs = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'elevation.js')
    .content

  assert.doesNotMatch(elevationJs, /import tokens from "\.\/tokens\.json";/)
  assert.match(elevationJs, /export const elevation_00 = "none";/)
})

test('generated SCSS resolves token values for runtime compatibility', () => {
  const colorsScss = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'colors.scss')
    .content

  assert.match(colorsScss, /\$color_red_600: #C00;/)
  assert.match(colorsScss, /\$text_brand: #C00;/)
  assert.doesNotMatch(colorsScss, /;\n\n\$/)
})

test('generated SCSS normalizes stylelint-formatted values', () => {
  const files = buildTokenFiles(sampleTokens)
  const colorsScss = files.find(({ fileName }) => fileName === 'colors.scss').content
  const typographyScss = files.find(({ fileName }) => fileName === 'typography.scss').content
  const elevationScss = files.find(({ fileName }) => fileName === 'elevation.scss').content
  const tokensCustomPropertiesScss = files
    .find(({ fileName }) => fileName === 'tokens-custom-properties.scss')
    .content

  assert.match(colorsScss, /\$color_white: #FFF;/)
  assert.match(colorsScss, /\$color_shadow: rgb\(0 0 0 \/ 9%\);/)
  assert.match(typographyScss, /\$font_family: motiva;/)
  assert.match(elevationScss, /\$elevation_01: 0px 1px 0px 0px rgb\(0 0 0 \/ 9%\);/)
  assert.match(tokensCustomPropertiesScss, /--sui-color-white: #FFF;/)
  assert.match(tokensCustomPropertiesScss, /--sui-font-family: motiva;/)
})

test('generated typography JS and SCSS add length units only where CSS requires them', () => {
  const typographyJs = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'typography.js')
    .content
  const typographyScss = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'typography.scss')
    .content

  assert.match(typographyJs, /"font_size_01": "12px"/)
  assert.match(typographyJs, /"line_height_01": 1.25/)
  assert.match(typographyJs, /"font-size": "12px"/)
  assert.match(typographyScss, /\$font_size_01: 12px;/)
  assert.match(typographyScss, /\$line_height_01: 1.25;/)
  assert.match(typographyScss, /font-size: 12px/)
})

test('generated combined token JS composes the section modules', () => {
  const tokensJs = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'tokens.js')
    .content

  assert.match(tokensJs, /import \* as colorsModule from "\.\/colors";/)
  assert.match(tokensJs, /import \* as typographyModule from "\.\/typography";/)
  assert.match(tokensJs, /import \* as elevationModule from "\.\/elevation";/)
  assert.match(tokensJs, /export const tokens = \{/)
  assert.match(tokensJs, /\.\.\.colorsModule\.baseTokens\.redPalette/)
  assert.match(tokensJs, /\.\.\.typographyModule\.titleTokens/)
  assert.match(tokensJs, /\.\.\.elevationModule/)
  assert.doesNotMatch(tokensJs, /var\(--sui-/)
})

test('generated combined token SCSS imports the section files', () => {
  const tokensScss = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'tokens.scss')
    .content

  assert.match(tokensScss, /@import "\.\/colors";/)
  assert.match(tokensScss, /@import "\.\/typography";/)
  assert.match(tokensScss, /@import "\.\/elevation";/)
  assert.doesNotMatch(tokensScss, /\$color_red_600:/)
  assert.equal((tokensScss.match(/AUTO-GENERATED FILE/g) || []).length, 1)
})

test('generated CSS exposes prefixed custom properties and preserves aliases', () => {
  const colorsCss = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'colors.css')
    .content

  assert.match(colorsCss, /AUTO-GENERATED FILE - DO NOT EDIT/)
  assert.match(colorsCss, /--sui-color-red-600: #C00;/)
  assert.match(colorsCss, /--sui-text-brand: var\(--sui-color-red-600\);/)
})

test('generated typography CSS adds length units only where CSS requires them', () => {
  const typographyCss = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'typography.css')
    .content

  assert.match(typographyCss, /--sui-font-size-01: 12px;/)
  assert.match(typographyCss, /--sui-line-height-01: 1.25;/)
})

test('generated combined token CSS exposes all section custom properties', () => {
  const tokensCss = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'tokens.css')
    .content

  assert.match(tokensCss, /AUTO-GENERATED FILE - DO NOT EDIT/)
  assert.match(tokensCss, /:root/)
  assert.match(tokensCss, /--sui-color-red-600: #C00;/)
  assert.match(tokensCss, /--sui-font-size-01: 12px;/)
  assert.match(tokensCss, /--sui-elevation-00: none;/)
  assert.doesNotMatch(tokensCss, /@import/)
})

test('generated token custom property SCSS exposes all section custom properties', () => {
  const tokensCustomPropertiesScss = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'tokens-custom-properties.scss')
    .content

  assert.match(tokensCustomPropertiesScss, /AUTO-GENERATED FILE - DO NOT EDIT/)
  assert.match(tokensCustomPropertiesScss, /:root/)
  assert.match(tokensCustomPropertiesScss, /--sui-color-red-600: #C00;/)
  assert.match(tokensCustomPropertiesScss, /--sui-font-size-01: 12px;/)
  assert.match(tokensCustomPropertiesScss, /--sui-elevation-00: none;/)
  assert.doesNotMatch(tokensCustomPropertiesScss, /@import/)
})

test('generated Tailwind config exposes token-backed theme values', () => {
  const tailwindConfig = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'tailwind.config.js')
    .content

  assert.match(tailwindConfig, /AUTO-GENERATED FILE - DO NOT EDIT/)
  assert.match(tailwindConfig, /module\.exports = \{/)
  assert.match(tailwindConfig, /"color-red-600": "var\(--sui-color-red-600\)"/)
  assert.match(tailwindConfig, /colors: \{[\s\S]*"red": \{[\s\S]*"600": "var\(--sui-color-red-600\)"/)
  assert.match(tailwindConfig, /backgroundColor: \{[\s\S]*"brand": \{[\s\S]*"DEFAULT": "var\(--sui-background-brand\)"[\s\S]*"hover": "var\(--sui-background-brand-hover\)"/)
  assert.match(tailwindConfig, /textColor: \{[\s\S]*"brand": "var\(--sui-color-text-brand\)"/)
  assert.match(tailwindConfig, /borderColor: \{[\s\S]*"brand": \{[\s\S]*"DEFAULT": "var\(--sui-color-border-brand\)"[\s\S]*"active": "var\(--sui-color-border-brand-active\)"/)
  assert.match(tailwindConfig, /fill: \{[\s\S]*"brand": "var\(--sui-color-icon-brand\)"/)
  assert.match(tailwindConfig, /stroke: \{[\s\S]*"brand": "var\(--sui-color-icon-brand\)"/)
  assert.match(tailwindConfig, /"brand": \{[\s\S]*"primary": "var\(--sui-brand-primary\)"[\s\S]*"DEFAULT": "var\(--sui-brand-primary\)"/)
  assert.match(tailwindConfig, /fontFamily: \{[\s\S]*"sans": \[[\s\S]*"var\(--sui-font-family\)"/)
  assert.match(tailwindConfig, /fontSize: \{[\s\S]*"01": "var\(--sui-font-size-01\)"/)
  assert.match(tailwindConfig, /fontSize: \{[\s\S]*"title-1": \[[\s\S]*"var\(--sui-title-1-font-size\)"/)
  assert.match(tailwindConfig, /lineHeight: \{[\s\S]*"01": "var\(--sui-line-height-01\)"/)
  assert.match(tailwindConfig, /letterSpacing: \{[\s\S]*"00": "var\(--sui-letter-spacing-00\)"/)
  assert.match(tailwindConfig, /boxShadow: \{[\s\S]*"01": "var\(--sui-elevation-01\)"/)
  assert.match(tailwindConfig, /staplesTokens/)
})

test('generated combined token CSS includes theme custom property overrides', () => {
  const tokensCss = buildTokenFiles(sampleTokens)
    .find(({ fileName }) => fileName === 'tokens.css')
    .content

  assert.doesNotMatch(tokensCss, /data-sui-theme="hitouch"|sui-theme-hitouch/)
  assert.doesNotMatch(tokensCss, /--sui-brand-primary: var\(--sui-brand-hitouch-orange\);/)
  assert.doesNotMatch(tokensCss, /--sui-background-brand-hover: var\(--sui-color-orange-300\);/)
  assert.match(tokensCss, /\[data-sui-theme="southwest"\]/)
  assert.match(tokensCss, /--sui-brand-primary: var\(--sui-color-navy-600\);/)
  assert.match(tokensCss, /--sui-background-brand-hover: var\(--sui-color-navy-400\);/)
})

test('cssCustomPropertyName uses the sui namespace', () => {
  assert.equal(cssCustomPropertyName('body_copy_fontSize'), '--sui-body-copy-font-size')
})

test('checkTokenFiles reports drift until generated files are written', () => {
  const tempDir = makeTempDir()
  const inputFile = path.join(tempDir, 'tokens.json')
  const outputDir = path.join(tempDir, 'tokens')

  writeJson(inputFile, sampleTokens)

  assert.deepEqual(checkTokenFiles({ inputFile, outputDir }), [
    'colors.js',
    'colors.scss',
    'colors.css',
    'typography.js',
    'typography.scss',
    'typography.css',
    'elevation.js',
    'elevation.scss',
    'elevation.css',
    'tokens.js',
    'tokens.scss',
    'tokens.css',
    'tokens-custom-properties.scss',
    'tailwind.config.js',
  ])

  writeTokenFiles({ inputFile, outputDir })

  assert.deepEqual(checkTokenFiles({ inputFile, outputDir }), [])
})

test('checkTokenFiles reports stale generated token files', () => {
  const tempDir = makeTempDir()
  const inputFile = path.join(tempDir, 'tokens.json')
  const outputDir = path.join(tempDir, 'tokens')

  writeJson(inputFile, sampleTokens)
  writeTokenFiles({ inputFile, outputDir })
  fs.writeFileSync(
    path.join(outputDir, 'elevation-token.scss'),
    '/* AUTO-GENERATED FILE - DO NOT EDIT */\n$elevation_00: none;',
    'utf8'
  )

  assert.deepEqual(checkTokenFiles({ inputFile, outputDir }), [
    'elevation-token.scss',
  ])
})

test('validateTokens accepts a well-formed token source', () => {
  assert.deepEqual(validateTokens(sampleTokens), [])
})

test('validateTokens requires the expected top-level sections', () => {
  assert.deepEqual(validateTokens({ colors: {}, typography: {} }), [
    'elevation section is required and must be an object.',
  ])
})

test('validateTokens rejects invalid JS export names', () => {
  assert.deepEqual(validateTokens({
    colors: {
      'bad-export': '#C00',
    },
    typography: {},
    elevation: {},
  }), [
    'colors.bad-export is not a valid JS export name.',
  ])
})

test('validateTokens rejects unsupported token leaf values', () => {
  assert.deepEqual(validateTokens({
    colors: {
      baseTokens: {
        redPalette: {
          color_red_600: true,
        },
      },
    },
    typography: {},
    elevation: {},
  }), [
    'colors.baseTokens.redPalette.color_red_600 must be a string or finite number.',
  ])
})

test('validateTokens rejects SCSS variable collisions from flattened sections', () => {
  assert.deepEqual(validateTokens({
    colors: {
      tokenGroup: {
        first: {
          duplicate_token: '#000',
        },
        second: {
          duplicate_token: '#fff',
        },
      },
    },
    typography: {},
    elevation: {},
  }), [
    'colors.tokenGroup flattens multiple values into $duplicate_token: colors.tokenGroup.first.duplicate_token, colors.tokenGroup.second.duplicate_token.',
  ])
})

test('validateTokens rejects CSS custom property name collisions', () => {
  assert.deepEqual(validateTokens({
    colors: {
      baseTokens: {
        redPalette: {
          color_red_600: '#C00',
        },
      },
      tokenGroup: {
        nested: {
          'color-red-600': '#B00',
        },
      },
    },
    typography: {},
    elevation: {},
  }), [
    'colors.tokenGroup.color-red-600 and colors.baseTokens.redPalette.color_red_600 both generate --sui-color-red-600.',
  ])
})

test('scanContent reports explicit JS, SCSS, and CSS token migration matches', () => {
  const findings = scanContent(
    "tokens.text_primary; tokens['icon_brand']; $text_link; color: var(--sui-border-primary);",
    [
      {
        type: 'js-token-member',
        from: 'tokens.text_primary',
        to: 'tokens.color_text_primary',
        pattern: /\btokens(\s*\??\.\s*)text_primary(?![\w$])/g,
        replace: (match, access) => `tokens${access}color_text_primary`,
      },
      {
        type: 'js-token-bracket',
        from: 'tokens["icon_brand"]',
        to: 'tokens["color_icon_brand"]',
        pattern: /\btokens(\s*\[\s*)(["'])icon_brand\2(\s*\])/g,
        replace: (match, open, quote, close) => `tokens${open}${quote}color_icon_brand${quote}${close}`,
      },
      {
        type: 'scss-token',
        from: '$text_link',
        to: '$color_text_link',
        pattern: /\$text_link(?![\w-])/g,
      },
      {
        type: 'css-custom-property',
        from: '--sui-border-primary',
        to: '--sui-color-border-primary',
        pattern: /--sui-border-primary(?![\w-])/g,
      },
    ]
  )

  assert.deepEqual(findings.map(({ from, to }) => ({ from, to })), [
    { from: 'tokens.text_primary', to: 'tokens.color_text_primary' },
    { from: "tokens['icon_brand']", to: "tokens['color_icon_brand']" },
    { from: '$text_link', to: '$color_text_link' },
    { from: '--sui-border-primary', to: '--sui-color-border-primary' },
  ])
})

test('lintTokenMigrations fixes explicit token migrations', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.scss')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(
    filePath,
    ".example { color: var(--sui-text-primary); border-color: $border_primary; background: ${tokens.text_primary}; fill: ${tokens['border_primary']}; }",
    'utf8'
  )
  writeJson(inputFile, sampleTokens)

  const results = lintTokenMigrations({
    entryPaths: ['src'],
    fix: true,
    includeValues: false,
    inputFile,
    migrations: [
      {
        from: 'text_primary',
        to: 'color_text_primary',
      },
      {
        from: 'border_primary',
        to: 'color_border_primary',
      },
    ],
    rootDir: tempDir,
  })

  assert.equal(results.length, 1)
  assert.equal(
    fs.readFileSync(filePath, 'utf8'),
    ".example { color: var(--sui-color-text-primary); border-color: $color_border_primary; background: ${tokens.color_text_primary}; fill: ${tokens['color_border_primary']}; }"
  )
})

test('lintTokenMigrations preserves SCSS token declarations while fixing references', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'tokens.scss')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(
    filePath,
    '$border_primary: $text_primary;\n.example { border-color: $border_primary; }',
    'utf8'
  )
  writeJson(inputFile, sampleTokens)

  const results = lintTokenMigrations({
    entryPaths: ['src'],
    fix: true,
    includeValues: false,
    inputFile,
    migrations: [
      {
        from: 'text_primary',
        to: 'color_text_primary',
      },
      {
        from: 'border_primary',
        to: 'color_border_primary',
      },
    ],
    rootDir: tempDir,
  })

  assert.deepEqual(results[0].findings.map(({ from, to }) => ({ from, to })), [
    { from: '$text_primary', to: '$color_text_primary' },
    { from: '$border_primary', to: '$color_border_primary' },
  ])
  assert.equal(
    fs.readFileSync(filePath, 'utf8'),
    '$border_primary: $color_text_primary;\n.example { border-color: $color_border_primary; }'
  )
})

test('lintTokenMigrations reports raw value suggestions without fixing them', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, "const color = '#F47F20';", 'utf8')
  writeJson(inputFile, sampleTokens)

  const results = lintTokenMigrations({
    entryPaths: ['src'],
    fix: true,
    includeValues: true,
    inputFile,
    migrations: [],
    rootDir: tempDir,
  })

  assert.deepEqual(results[0].findings.map(({ type, to }) => ({ type, to })), [
    { type: 'raw-value', to: 'ink_orange' },
  ])
  assert.equal(fs.readFileSync(filePath, 'utf8'), "const color = '#F47F20';")
})

test('runCli rejects the retired breaking token migration flag', () => {
  const tempDir = makeTempDir()
  const inputFile = path.join(tempDir, 'tokens.json')

  writeJson(inputFile, sampleTokens)

  assert.throws(() => runCli(['--breaking-tokens', 'src'], {
    inputFile,
    rootDir: tempDir,
  }), /Breaking token migrations are no longer supported/)
})

test('runCli moves typography color token imports to the combined tokens file', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(
    filePath,
    "import { baseTokens, typographyTokens, titleTokens } from 'staples-ui/dist/styles/tokens/typography';\nconst color = typographyTokens.textColors.color_text_primary;",
    'utf8'
  )
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(
    fs.readFileSync(filePath, 'utf8'),
    "import { baseTokens, titleTokens } from 'staples-ui/dist/styles/tokens/typography';\nimport { tokens } from 'staples-ui/dist/styles/tokens';\nconst color = tokens.color_text_primary;"
  )
})

test('runCli rewrites direct typography color token imports to combined tokens', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(
    filePath,
    "import { typographyTokens as textColorTokens } from 'staples-ui/dist/styles/tokens/typography';",
    'utf8'
  )
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(
    fs.readFileSync(filePath, 'utf8'),
    "import { tokens as textColorTokens } from 'staples-ui/dist/styles/tokens';"
  )
})

test('legacy color migration targets existing tokens', () => {
  const tokenNames = new Set()

  function collectTokenNames(value) {
    Object.entries(value).forEach(([key, childValue]) => {
      if (childValue && typeof childValue === 'object' && !Array.isArray(childValue)) {
        collectTokenNames(childValue)
        return
      }

      tokenNames.add(key)
    })
  }

  collectTokenNames(sampleTokens)
  collectTokenNames(require('../../src/styles/tokens/tokens.json'))

  const missingMigrationTargets = legacyColorMigrations.migrations
    .filter(({ to }) => !tokenNames.has(to))
    .map(({ to }) => to)

  assert.deepEqual(missingMigrationTargets, [])
})

test('legacy color migrations cover every legacy color export exactly once', () => {
  const source = fs.readFileSync(path.resolve(__dirname, '../../src/styles/colors.js'), 'utf8')
  const colorsStart = source.indexOf('export const colors = {')
  const colorsEnd = source.indexOf('\n}\n\nexport const colorNames', colorsStart)
  const legacyColorNames = [...source.slice(colorsStart, colorsEnd).matchAll(/^  ([A-Za-z0-9_]+):/gm)]
    .map(([, colorName]) => colorName)
    .sort()
  const migrationSources = legacyColorMigrations.migrations
    .map(({ from }) => from)
    .sort()

  assert.deepEqual(migrationSources, legacyColorNames)
})

test('legacy color migrations classify value-preserving and approximate replacements', () => {
  const source = fs.readFileSync(path.resolve(__dirname, '../../src/styles/colors.js'), 'utf8')
  const colorsStart = source.indexOf('export const colors = {')
  const colorsEnd = source.indexOf('\n}\n\nexport const colorNames', colorsStart)
  const legacyColors = Object.fromEntries(
    [...source.slice(colorsStart, colorsEnd).matchAll(/^  ([A-Za-z0-9_]+):\s*'([^']+)'/gm)]
      .map(([, name, value]) => [name, value])
  )
  const tokenColors = {}
  const normalizeColor = (value) => {
    const normalized = value.toLowerCase().replace(/\s/g, '')
    const namedColors = { black: '#000000', white: '#ffffff' }

    if (namedColors[normalized]) {
      return namedColors[normalized]
    }

    return normalized.replace(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/, '#$1$1$2$2$3$3')
  }
  const collectTokenColors = (value) => {
    Object.entries(value).forEach(([key, childValue]) => {
      if (childValue && typeof childValue === 'object' && !Array.isArray(childValue)) {
        collectTokenColors(childValue)
        return
      }

      tokenColors[key] = childValue
    })
  }

  collectTokenColors(require('../../src/styles/tokens/tokens.json').colors)

  const incorrectlyClassified = legacyColorMigrations.migrations.filter(({ from, to, approximate = false }) => (
    (normalizeColor(legacyColors[from]) !== normalizeColor(tokenColors[to])) !== approximate
  ))

  assert.deepEqual(incorrectlyClassified, [])
})

test('every token migration fixture script scans every fixture file', () => {
  const fixtureFiles = [
    'token-migration-test-fixture.js',
    'token-migration-test-fixture.jsx',
    'token-migration-test-fixture.scss',
  ]
  const fixtureScripts = Object.entries(require('../../package.json').scripts)
    .filter(([scriptName]) => scriptName.startsWith('tokens:test-fixture:'))
  const incompleteScripts = fixtureScripts.flatMap(([scriptName, command]) => {
    const missingFiles = fixtureFiles.filter(fixtureFile => !command.includes(fixtureFile))

    return missingFiles.length ? [{ scriptName, missingFiles }] : []
  })

  assert.deepEqual(incompleteScripts, [])
})

test('legacy same-name colors migrate from the colors export without flagging token references', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.scss')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(
    filePath,
    "import { colors } from 'staples-ui/dist/styles/colors';\nconst legacy = colors.ink_gray;\nconst legacyBracket = colors['color_red_800'];\nconst current = tokens.ink_gray;\n.example { color: $ink_gray; fill: var(--sui-ink-gray); }",
    'utf8'
  )
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', '--legacy-variables', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(
    fs.readFileSync(filePath, 'utf8'),
    "import { colors } from 'staples-ui/dist/styles/colors';\nimport { tokens } from 'staples-ui/dist/styles/tokens';\nconst legacy = tokens.ink_gray;\nconst legacyBracket = tokens['color_red_800'];\nconst current = tokens.ink_gray;\n.example { color: $ink_gray; fill: var(--sui-ink-gray); }"
  )
})

test('runCli leaves legacy variable migrations unchanged without the legacy variables flag', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.scss')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, '.example { color: ${colors.premium_1}; }', 'utf8')
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(fs.readFileSync(filePath, 'utf8'), '.example { color: ${colors.premium_1}; }')
})

test('runCli fixes legacy variable migrations from the invoking project root with the legacy variables flag', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.scss')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(
    filePath,
    "import { colors } from 'staples-ui/dist/styles/colors';\nimport { typographyTokens } from 'staples-ui/dist/styles/tokens/typography';\nconst token = typographyTokens.textColors.text_primary;\nconst legacyColor = colors.premium_1;\nconst legacyBracketColor = colors['dark_gray_1'];\n.example { background: $transparent; border-color: $staples_red; fill: var(--sui-link-blue); }",
    'utf8'
  )
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', '--legacy-variables', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(
    fs.readFileSync(filePath, 'utf8'),
    "import { colors } from 'staples-ui/dist/styles/colors';\nimport { tokens } from 'staples-ui/dist/styles/tokens';\nimport { typographyTokens } from 'staples-ui/dist/styles/tokens/typography';\nconst token = typographyTokens.textColors.text_primary;\nconst legacyColor = tokens.brand_dark_premium;\nconst legacyBracketColor = tokens['color_gray_600'];\n.example { background: $color_transparent; border-color: $brand_primary; fill: var(--sui-color-text-link); }"
  )
})

test('legacy variable migration leaves value-changing replacements for the approximate command', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(
    filePath,
    "import { colors } from 'staples-ui/dist/styles/colors';\nconst exact = colors.staples_red;\nconst approximate = colors.light_gray_3;",
    'utf8'
  )
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', '--legacy-variables', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(
    fs.readFileSync(filePath, 'utf8'),
    "import { colors } from 'staples-ui/dist/styles/colors';\nimport { tokens } from 'staples-ui/dist/styles/tokens';\nconst exact = tokens.brand_primary;\nconst approximate = colors.light_gray_3;"
  )
})

test('approximate legacy variable migration only applies value-changing replacements', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(
    filePath,
    "import { colors } from 'staples-ui/dist/styles/colors';\nconst exact = colors.staples_red;\nconst approximate = colors.light_gray_3;",
    'utf8'
  )
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', '--approximate-legacy-variables', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(
    fs.readFileSync(filePath, 'utf8'),
    "import { colors } from 'staples-ui/dist/styles/colors';\nimport { tokens } from 'staples-ui/dist/styles/tokens';\nconst exact = colors.staples_red;\nconst approximate = tokens.color_gray_200;"
  )
})

test('legacy color migration preserves dynamic fallbacks and existing token imports', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(
    filePath,
    "import { colors } from 'staples-ui/dist/styles/colors';\nimport { tokens } from 'staples-ui/dist/styles/tokens';\nconst resolved = tokens[name] || colors[name];\nconst legacy = colors.staples_red;",
    'utf8'
  )
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', '--legacy-variables', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(
    fs.readFileSync(filePath, 'utf8'),
    "import { colors } from 'staples-ui/dist/styles/colors';\nimport { tokens } from 'staples-ui/dist/styles/tokens';\nconst resolved = tokens[name] || colors[name];\nconst legacy = tokens.brand_primary;"
  )
})

test('legacy color migration ignores colors members without a legacy colors import', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')
  const content = "const colors = { staples_red: '#c00' };\nconst localColor = colors.staples_red;"

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, content, 'utf8')
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', '--legacy-variables', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(fs.readFileSync(filePath, 'utf8'), content)
})

test('legacy color migration leaves dynamic-only legacy colors imports unchanged', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')
  const content = "import { colors } from 'staples-ui/dist/styles/colors';\nconst resolved = colors[name];"

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, content, 'utf8')
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--fix', '--legacy-variables', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
  assert.equal(fs.readFileSync(filePath, 'utf8'), content)
})

test('runCli reports no-choice hard-coded color suggestions', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, "const color = '#F47F20';", 'utf8')
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--hard-coded-colors', '--no-choice', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 1)
})

test('runCli excludes non-color token values from hard-coded color suggestions', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, "const shadow = '0 0 0 none'; const variable = '$transparent';", 'utf8')
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--hard-coded-colors', '--no-choice', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 0)
})

test('runCli reports hard-coded typography only in typography property context', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.scss')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, '.example { font-size: 12px; box-shadow: 0 0 0 12px; }', 'utf8')
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--hard-coded-typography', '--no-choice', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 1)
})

test('runCli reports complete hard-coded elevation values', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.scss')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, '.example { box-shadow: 0px 1px 0px 0px rgba(0, 0, 0, .09); }', 'utf8')
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--hard-coded-elevation', '--no-choice', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 1)
})

test('runCli reports choice hard-coded color suggestions', () => {
  const tempDir = makeTempDir()
  const filePath = path.join(tempDir, 'src', 'Example.js')
  const inputFile = path.join(tempDir, 'tokens.json')

  fs.mkdirSync(path.dirname(filePath), { recursive: true })
  fs.writeFileSync(filePath, "const color = '#C00';", 'utf8')
  writeJson(inputFile, sampleTokens)

  const exitCode = withSilentConsole(() => runCli(['--hard-coded-colors', '--choice', 'src'], {
    inputFile,
    rootDir: tempDir,
  }))

  assert.equal(exitCode, 1)
})
