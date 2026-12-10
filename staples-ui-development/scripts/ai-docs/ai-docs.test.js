const fs = require('fs')
const assert = require('node:assert/strict')
const test = require('node:test')
const path = require('path')
const { generateComponentDocs } = require('./component-docs-v2')
const { MASTER_FILE, OUTPUT_DIR } = require('./config')
const { generateFormDoc } = require('./form-docs-v2')
const { generateTokenDoc } = require('./token-docs-v2')

test('component docs use Storybook metadata and public component imports', () => {
  const docs = generateComponentDocs()
  const button = docs.find((doc) => doc.componentName === 'Button')
  const table = docs.find((doc) => doc.componentName === 'Table')
  const bottomSheet = docs.find((doc) => doc.componentName === 'BottomSheet')

  assert.ok(docs.length > 60)
  assert.ok(docs.some((doc) => doc.componentName === 'HorizontalCarousel'))
  assert.ok(docs.some((doc) => doc.componentName === 'FormikElement'))
  assert.match(button.content, /The button is an inline element/)
  assert.match(button.content, /disabled state of the button/)
  assert.match(button.content, /Button Example/)
  assert.equal(table.importPath, 'staples-ui/dist/components/Table/Table')
  assert.match(bottomSheet.importStatement, /^import BottomSheet from/)
  assert.doesNotMatch(table.content, /TableCell/)
  assert.equal(
    docs.some((doc) => doc.componentName === 'ButtonWrapper'),
    false
  )
})

test('token docs use the canonical inventory without repeated source paths', () => {
  const docs = generateTokenDoc()

  assert.match(docs, /tokens\.color_text_primary/)
  assert.match(docs, /--sui-color-text-primary/)
  assert.match(docs, /tokens\.title_bold_01/)
  assert.doesNotMatch(docs, /node_modules\/staples-ui\/src/)
})

test('icon migration docs retain deprecated prop types and direct imports', () => {
  const docs = generateComponentDocs()
  const circle = docs.find((doc) => doc.componentName === 'CircleIcon').content
  const stack = docs.find((doc) => doc.componentName === 'StackIcons').content
  const double = docs.find((doc) => doc.componentName === 'DoubleIcon').content
  const logo = docs.find((doc) => doc.componentName === 'Logo').content

  assert.match(circle, /\| `name` \| PropTypes.string/)
  assert.match(circle, /import InkDropsIcon from 'staples-ui\/dist\/icons\/ink-drops'/)
  assert.match(stack, /sizes may differ/)
  assert.doesNotMatch(stack, /\*\*Deprecated:\*\*/)
  assert.match(double, /\*\*Deprecated:\*\*/)
  assert.match(double, /import \{ StackIcons \} from 'staples-ui\/dist\/components\/Icon\/StackIcons'/)
  assert.match(logo, /\*\*Deprecated:\*\*/)
  assert.match(logo, /import StaplesLogo from 'staples-ui\/dist\/icons\/logos\/staples-logo'/)
  assert.match(logo, /<StaplesLogo/)
})

test('dynamic font migration docs provide the two supported Sass solutions', () => {
  const dynamicFontDoc = fs.readFileSync(path.join(OUTPUT_DIR, 'dynamic-font-files-migration.md'), 'utf8')
  const masterDoc = fs.readFileSync(MASTER_FILE, 'utf8')

  assert.match(dynamicFontDoc, /Do not write the Motiva font stack directly/)
  assert.match(dynamicFontDoc, /@include font_base;\n  font-weight: 700/)
  assert.match(dynamicFontDoc, /@include font_bold;\n  font-weight: 700/)
  assert.match(dynamicFontDoc, /asks the browser to resolve or synthesize a\s+weight/)
  assert.match(masterDoc, /dynamic-font-files-migration\.md/)
})

test('form docs provide a consumer import instead of unpublished source paths', () => {
  const docs = generateFormDoc()

  assert.match(docs, /staples-ui\/dist\/components\/Formik\/FormikWrapper/)
  assert.doesNotMatch(docs, /node_modules\/staples-ui\/src/)
})
