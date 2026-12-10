module.exports = {
  extends: 'stylelint-config-standard-scss',
  rules: {
    'scss/dollar-variable-pattern': '^[A-Za-z][A-Za-z0-9_-]*$',
    'scss/double-slash-comment-whitespace-inside': null,
    'selector-class-pattern': '^[a-z][a-zA-Z0-9-]*$',
    'media-feature-range-notation': null,
  },
}
