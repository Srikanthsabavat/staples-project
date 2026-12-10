const fs = require('fs')
const path = require('path')
const {
  ROOT_DIR,
  PACKAGE_ROOT_PATH,
  FORM_DOC_PATHS,
} = require('./config')

function getExistingFormPaths() {
  return FORM_DOC_PATHS.filter((relativePath) =>
    fs.existsSync(path.join(ROOT_DIR, relativePath))
  )
}

function generateFormDoc() {
  const paths = getExistingFormPaths()

  return `# UXE Form Integration Guide

This file helps AI tools integrate form components correctly.

## Main Rule

When integrating staples-ui form elements in a Formik form, prefer the Formik wrapper/integration component instead of manually wiring value, error, touched, and change handling.

Use Formik integration for components such as:

- TextInput
- TextArea
- Dropdown
- CheckBox
- Radio
- Toggle
- Quantity
- Filter
- Selector
- OptionPicker

## Why

Formik integration should be preferred because it usually standardizes:

- field value binding
- onChange handling
- onBlur handling
- validation error display
- touched state
- disabled state
- required state
- accessibility attributes
- error messaging

## AI Rules

- Do not manually wire Formik state unless the Formik wrapper does not support the component.
- Do not invent Formik prop names.
- Check the form integration source before generating form code.
- Preserve accessibility props such as \`aria-label\`, \`aria-describedby\`, \`id\`, and error message wiring.
- If the component has a documented Formik wrapper, use it.

## Source Paths To Check

${paths.length
    ? paths.map((relativePath) => `- \`${PACKAGE_ROOT_PATH}/${relativePath}\``).join('\n')
    : '- No known Formik integration source paths found by the generator.'}
`
}

module.exports = {
  generateFormDoc,
}