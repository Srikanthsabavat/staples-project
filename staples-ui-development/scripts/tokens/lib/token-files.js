const fs = require('fs')
const path = require('path')
const {
  INPUT_FILE,
  OUTPUT_DIR,
} = require('./constants')
const { hasGeneratedHeader } = require('./generated-headers')
const { buildCombinedCssContent, buildCssContent } = require('./render-css')
const { buildCombinedJsContent, buildJsContent } = require('./render-js')
const { buildCombinedScssContent, buildScssContent } = require('./render-scss')
const { buildTailwindConfigContent, buildTailwindConfigModuleContent } = require('./render-tailwind')
const { toKebabCase } = require('./utils')
const { assertValidTokens } = require('./validate-tokens')

function loadTokens(inputFile = INPUT_FILE) {
  return JSON.parse(fs.readFileSync(inputFile, 'utf8'))
}

function buildTokenFiles(tokens) {
  assertValidTokens(tokens)

  const files = Object.entries(tokens).flatMap(([sectionName, sectionData]) => {
    const fileName = toKebabCase(sectionName)

    return [
      {
        fileName: `${fileName}.js`,
        content: buildJsContent(sectionData, sectionName),
      },
      {
        fileName: `${fileName}.scss`,
        content: buildScssContent(sectionData),
      },
      {
        fileName: `${fileName}.css`,
        content: buildCssContent(sectionData, sectionName),
      },
    ]
  })

  files.push(
    {
      fileName: 'tokens.js',
      content: buildCombinedJsContent(tokens),
    },
    {
      fileName: 'tokens.scss',
      content: buildCombinedScssContent(tokens),
    },
    {
      fileName: 'tokens.css',
      content: buildCombinedCssContent(tokens),
    },
    {
      fileName: 'tokens-custom-properties.scss',
      content: buildCombinedCssContent(tokens),
    },
    {
      fileName: 'tailwind.config.js',
      content: buildTailwindConfigContent(tokens),
    },
    {
      fileName: 'tailwind.config.mjs',
      content: buildTailwindConfigModuleContent(tokens),
    }
  )

  return files
}

function writeTokenFiles({
  inputFile = INPUT_FILE,
  outputDir = OUTPUT_DIR,
} = {}) {
  const files = buildTokenFiles(loadTokens(inputFile))

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  files.forEach(({ fileName, content }) => {
    const normalizedContent = content.replace(/\r\n/g, '\n')
    fs.writeFileSync(path.join(outputDir, fileName), normalizedContent, 'utf8')
  })

  return files
}

function checkTokenFiles({
  inputFile = INPUT_FILE,
  outputDir = OUTPUT_DIR,
} = {}) {
  const files = buildTokenFiles(loadTokens(inputFile))
  const expectedFileNames = new Set(files.map(({ fileName }) => fileName))
  const mismatches = []

  files.forEach(({ fileName, content }) => {
    const outputFile = path.join(outputDir, fileName)
    const existing = fs.existsSync(outputFile)
      ? fs.readFileSync(outputFile, 'utf8')
      : null

    if (existing !== content) {
      mismatches.push(fileName)
    }
  })

  if (fs.existsSync(outputDir)) {
    fs.readdirSync(outputDir)
      .filter(fileName => /\.(?:css|js|scss)$/.test(fileName))
      .forEach((fileName) => {
        const outputFile = path.join(outputDir, fileName)
        const existing = fs.readFileSync(outputFile, 'utf8')

        if (hasGeneratedHeader(existing) && !expectedFileNames.has(fileName)) {
          mismatches.push(fileName)
        }
      })
  }

  return mismatches
}

module.exports = {
  buildTokenFiles,
  checkTokenFiles,
  loadTokens,
  writeTokenFiles,
}
