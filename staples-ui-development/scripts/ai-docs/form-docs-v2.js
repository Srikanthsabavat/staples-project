function generateFormDoc() {
  return `# UXE Form Integration Guide

Use the staples-ui Formik integration when a form is managed by Formik. It centralizes value, touched, validation, error-message, disabled, and required-state wiring.

## Import

\`\`\`js
import { FormikWrapper } from 'staples-ui/dist/components/Formik/FormikWrapper'
\`\`\`

See \`formik-wrapper.md\` for its generated prop metadata and base Storybook example.

## Supported field components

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

## Rules

- Prefer FormikWrapper instead of manually binding Formik value, touched, error, onChange, and onBlur state.
- Use the field component's own documentation for its visual and accessibility props.
- Preserve IDs, labels, required state, and error-description relationships.
- Do not invent wrapper configuration keys; use only documented FormikWrapper props.
- Wire a field manually only when the wrapper cannot represent the required interaction.
`
}

module.exports = { generateFormDoc }
