const { buildBaseTokenMap } = require('./lib/base-token-map')
const { OUTPUT_DIR } = require('./lib/constants')
const {
  buildCssContent,
  buildCombinedCssContent,
  collectCssCustomProperties,
  createCss,
  createThemeCssOverrides,
} = require('./lib/render-css')
const {
  buildCombinedJsContent,
  buildExports,
  buildJsContent,
  leafContainerPaths,
  moduleAccess,
  objectToJs,
  spreadPathsForSection,
} = require('./lib/render-js')
const {
  buildCombinedScssContent,
  buildScssContent,
  createCombinedScss,
  createScss,
} = require('./lib/render-scss')
const {
  buildTailwindConfigContent,
  collectTailwindTheme,
} = require('./lib/render-tailwind')
const {
  buildTokenFiles,
  checkTokenFiles,
  loadTokens,
  writeTokenFiles,
} = require('./lib/token-files')
const {
  cssCustomPropertyName,
  flatten,
  toKebabCase,
} = require('./lib/utils')
const {
  assertValidTokens,
  validateTokens,
} = require('./lib/validate-tokens')

function runCli(argv = process.argv.slice(2)) {
  const check = argv.includes('--check')
  const validate = argv.includes('--validate')

  if (validate) {
    assertValidTokens(loadTokens())
    console.log('Token source is valid')
    return 0
  }

  if (check) {
    const mismatches = checkTokenFiles()

    if (mismatches.length) {
      console.error('Token files are out of date. Run npm run tokens:generate.')
      mismatches.forEach(fileName => console.error(`- ${fileName}`))
      return 1
    }

    console.log('Token files are up to date')
    return 0
  }

  writeTokenFiles()
  console.log('Tokens generated')
  console.log(OUTPUT_DIR)
  return 0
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
  assertValidTokens,
  buildBaseTokenMap,
  buildCombinedJsContent,
  buildCombinedScssContent,
  buildExports,
  buildJsContent,
  buildCssContent,
  buildCombinedCssContent,
  buildScssContent,
  buildTailwindConfigContent,
  buildTokenFiles,
  checkTokenFiles,
  collectTailwindTheme,
  collectCssCustomProperties,
  createCombinedScss,
  createCss,
  createThemeCssOverrides,
  createScss,
  cssCustomPropertyName,
  flatten,
  leafContainerPaths,
  loadTokens,
  moduleAccess,
  objectToJs,
  runCli,
  spreadPathsForSection,
  validateTokens,
  toKebabCase,
  writeTokenFiles,
}
