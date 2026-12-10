const path = require('path')

const SCRIPT_DIR = path.resolve(__dirname, '..')
const ROOT_DIR = path.resolve(SCRIPT_DIR, '../..')

const INPUT_FILE = path.join(ROOT_DIR, 'src/styles/tokens/tokens.json')
const OUTPUT_DIR = path.join(ROOT_DIR, 'src/styles/tokens')

const JS_HEADER = `/**
 * AUTO-GENERATED FILE - DO NOT EDIT
 * Generated from tokens.json
 */
`

const SCSS_HEADER = `/*!
 * AUTO-GENERATED FILE - DO NOT EDIT
 * Generated from tokens.json
 */
`

const CSS_HEADER = `/*
 * AUTO-GENERATED FILE - DO NOT EDIT
 * Generated from tokens.json
 */
`

const CSS_VAR_PREFIX = '--sui'
const GENERATED_HEADER_TEXT = 'AUTO-GENERATED FILE - DO NOT EDIT'

const TYPOGRAPHY_SECTIONS = new Set([
  'titleTokens',
  'bodyCopyTokens',
  'priceLinkTokens',
])

const REQUIRED_SECTIONS = [
  'colors',
  'typography',
  'elevation',
]

const JS_IDENTIFIER = /^[A-Za-z_$][\w$]*$/

module.exports = {
  CSS_HEADER,
  CSS_VAR_PREFIX,
  GENERATED_HEADER_TEXT,
  INPUT_FILE,
  JS_HEADER,
  JS_IDENTIFIER,
  OUTPUT_DIR,
  REQUIRED_SECTIONS,
  ROOT_DIR,
  SCSS_HEADER,
  TYPOGRAPHY_SECTIONS,
}
