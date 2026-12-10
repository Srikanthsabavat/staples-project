const eslintConfigPrettier = require('eslint-config-prettier')
const importPlugin = require('eslint-plugin-import')
const jsxA11yPlugin = require('eslint-plugin-jsx-a11y')
const reactPlugin = require('eslint-plugin-react')
const reactHooksPlugin = require('eslint-plugin-react-hooks')

const browserGlobals = {
  Blob: 'readonly',
  Event: 'readonly',
  FileReader: 'readonly',
  HTMLInputElement: 'readonly',
  HTMLElement: 'readonly',
  KeyboardEvent: 'readonly',
  MouseEvent: 'readonly',
  URL: 'readonly',
  cancelAnimationFrame: 'readonly',
  clearInterval: 'readonly',
  clearTimeout: 'readonly',
  console: 'readonly',
  document: 'readonly',
  navigator: 'readonly',
  requestAnimationFrame: 'readonly',
  setInterval: 'readonly',
  setTimeout: 'readonly',
  window: 'readonly',
}

const jestGlobals = {
  afterAll: 'readonly',
  afterEach: 'readonly',
  beforeAll: 'readonly',
  beforeEach: 'readonly',
  describe: 'readonly',
  expect: 'readonly',
  it: 'readonly',
  jest: 'readonly',
  test: 'readonly',
}

const nodeGlobals = {
  __dirname: 'readonly',
  __filename: 'readonly',
  exports: 'writable',
  module: 'writable',
  process: 'readonly',
  require: 'readonly',
}

const trailingCommaOptions = {
  arrays: 'always-multiline',
  objects: 'always-multiline',
  imports: 'always-multiline',
  exports: 'always-multiline',
  functions: 'never',
}

const deferredFormatterFiles = [
  'src/components/ErrorPage/images/NoneImage.js',
  'src/components/ErrorPage/images/NotFoundImage.js',
  'src/components/ErrorPage/images/OldErrorImage.js',
  'src/components/ErrorPage/images/ServerErrorImage.js',
  'src/styles/svg.js',
  'src/styles/tokens.js',
  'src/styles/tokens/**/*.js',
]

module.exports = [
  {
    ignores: [
      'build/**',
      'coverage/**',
      'dist/**',
      'node_modules/**',
      'public/**',
      'storybook-static/**',
    ],
  },
  eslintConfigPrettier,
  {
    files: ['**/*.js', '**/*.jsx'],
    languageOptions: {
      globals: browserGlobals,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
      import: importPlugin,
      'jsx-a11y': jsxA11yPlugin,
    },
    settings: {
      react: {
        version: 'detect', // Automatically detect React version
      },
      'import/core-modules': [
        '@storybook/addon-docs/blocks',
        'storybook/actions',
        'storybook/test',
      ],
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx'],
        },
      },
    },
    rules: {
      // ESLint Recommended Rules
      'no-unused-vars': 'warn',
      'no-console': 'warn',
      'no-multi-spaces': 'error',
      'no-trailing-spaces': [
        'error',
        {
          skipBlankLines: true,
          ignoreComments: true,
        },
      ],
      // React Plugin Rules
      'react/react-in-jsx-scope': 'error',
      'react/jsx-uses-react': 'error',
      'react/jsx-uses-vars': 'error',
      'react/jsx-first-prop-new-line': ['error', 'multiline'],
      'react/jsx-closing-bracket-location': ['error', 'line-aligned'],
      'react/jsx-indent-props': ['error', 2],
      'react/jsx-max-props-per-line': [
        'error',
        {
          maximum: 1,
          when: 'always',
        },
      ],
      'react/jsx-tag-spacing': [
        'error',
        {
          closingSlash: 'never',
          beforeSelfClosing: 'always',
          afterOpening: 'never',
          beforeClosing: 'never',
        },
      ],
      'react/prop-types': 'off',
      // React Hooks Plugin Rules
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      // Import Plugin Rules
      'import/no-unresolved': 'error',
      'import/named': 'error',
      'import/namespace': 'error',
      'import/default': 'error',
      'import/export': 'error',
      'import/order': [
        'warn',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
      // Accessibility Rules
      ...jsxA11yPlugin.flatConfigs.recommended.rules,
    },
  },
  {
    files: ['src/components/OptionPicker/**/*.js'],
    settings: {
      'jsx-a11y': {
        components: {
          StyledOptionPicker: 'ul',
          StyledOptionsListItem: 'li',
          StyledOptionLabel: 'div',
          StyledOptionsListLabel: 'div',
          VisuallyHidden: 'span',
        },
      },
    },
    rules: {
      // ARIA in HTML permits radio roles on li when its parent is a radiogroup,
      // rather than a list. Keep the existing ul/li markup for consumer selectors.
      'jsx-a11y/no-noninteractive-element-to-interactive-role': ['error', {
        ...jsxA11yPlugin.flatConfigs.recommended.rules['jsx-a11y/no-noninteractive-element-to-interactive-role'][1],
        li: ['radio'],
      }],
    },
  },
  {
    files: ['src/components/Thumbnails/**/*.js'],
    settings: {
      'jsx-a11y': {
        components: {
          ThumbnailContainer: 'div',
          Thumb: 'div',
        },
      },
    },
  },
  {
    files: ['*.js', '.storybook/**/*.js', 'src/**/*.js', 'src/**/*.jsx', 'scripts/**/*.js'],
    ignores: deferredFormatterFiles,
    rules: {
      'comma-dangle': ['error', trailingCommaOptions],
      'object-curly-spacing': ['error', 'always'],
      quotes: ['error', 'single', { avoidEscape: true }],
      semi: ['error', 'never'],
    },
  },
  {
    files: [
      '**/*.test.js',
      '**/*.test.jsx',
      '**/__mocks__/**/*.js',
      '**/__mocks__/**/*.jsx',
      '**/__tests__/**/*.js',
      '**/__tests__/**/*.jsx',
      'src/setupTests.js',
    ],
    languageOptions: {
      globals: {
        ...browserGlobals,
        ...jestGlobals,
      },
    },
  },
  {
    files: ['*.js', 'scripts/**/*.js'],
    languageOptions: {
      globals: {
        ...nodeGlobals,
      },
    },
  },
  {
    files: [
      'src/**/*.docs.js',
      'src/**/*.stories.js',
      'src/**/*.stories.jsx',
    ],
    languageOptions: {
      globals: {
        ...browserGlobals,
        ...nodeGlobals,
      },
    },
    rules: {
      'react/jsx-first-prop-new-line': ['error', 'always'],
      'react/jsx-indent': ['error', 2],
      'react/jsx-one-expression-per-line': ['error', { allow: 'none' }],
    },
  },
]
