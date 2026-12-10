const path = require('path')

const ROOT_DIR = process.cwd()
const PACKAGE_NAME = 'staples-ui'
const OUTPUT_DIR_NAME = 'ai-component-docs'

module.exports = {
  ROOT_DIR,
  COMPONENTS_DIR: path.join(ROOT_DIR, 'src', 'components'),
  OUTPUT_DIR_NAME,
  OUTPUT_DIR: path.join(ROOT_DIR, OUTPUT_DIR_NAME),
  MASTER_FILE: path.join(ROOT_DIR, 'AI_COMPONENT_GUIDE.md'),
  PACKAGE_NAME,
  PACKAGE_ROOT_PATH: `node_modules/${PACKAGE_NAME}`,
  PACKAGE_DOCS_PATH: `node_modules/${PACKAGE_NAME}/${OUTPUT_DIR_NAME}`,
  MAX_EXAMPLE_LENGTH: 1200,
  TOKEN_SOURCE_PATHS: [
    'src/styles/tokens.js',
    'src/styles/tokens/colors.js',
    'src/styles/tokens/colors.scss',
    'src/styles/tokens/colors.css',
    'src/styles/tokens/typography.js',
    'src/styles/tokens/typography.scss',
    'src/styles/tokens/typography.css',
    'src/styles/tokens/elevation.js',
    'src/styles/tokens/elevation.scss',
    'src/styles/tokens/elevation.css',
    'src/styles/tokens/tokens.js',
    'src/styles/tokens/tokens.scss',
    'src/styles/tokens/tokens.css',
  ],
  IGNORE_DIRS: new Set([
    'node_modules',
    'dist',
    'build',
    'coverage',
    '__snapshots__',
  ]),
  FORM_DOC_PATHS: [
    'src/components/Formik',
    'src/components/Formik/Formik',
    'src/components/Formik/FormikWrapper',
    'src/components/Formik/FormikElement',
  ],
  VALID_COMPONENT_EXTENSIONS: new Set([
    '.js',
    '.jsx',
    '.ts',
    '.tsx',
  ]),
}
