module.exports = {
  'env': {
    'browser': true,
    'node': true,
    'es6': true
  },
  'extends': ['eslint:recommended', 'next', 'next/core-web-vitals'],
  'plugins': ['react', 'promise'],
  'parser': '@babel/eslint-parser',
  'parserOptions': {
    'requireConfigFile': false,
    'ecmaVersion': 6,
    'sourceType': 'module',
    'ecmaFeatures': {
      'jsx': true
    },
    'babelOptions': {
      'presets': [require.resolve('next/babel')]
    }
  },
  'settings': {
    'react': {
      'version': 'detect'
    }
  },
  'rules': {
    'arrow-body-style': ['error', 'as-needed'],
    'array-bracket-spacing': 'error',
    'arrow-parens': ['error', 'always'],
    'arrow-spacing': 'error',
    'block-spacing': 'error',
    'brace-style': 'error',
    'comma-spacing': ['error', { 'before': false, 'after': true }],
    'computed-property-spacing': ['error', 'never'],
    'indent': ['error', 2, { 'SwitchCase': 1, 'MemberExpression': 1 }],
    'jsx-quotes': ['error', 'prefer-single'],
    'keyword-spacing': 'error',
    'lines-between-class-members': 'error',
    'no-multi-assign': 'error',
    'no-multi-spaces': 'error',
    'no-multiple-empty-lines': ['error', { 'max': 2, 'maxEOF': 1 }],
    'no-confusing-arrow': ['error', { 'allowParens': true }],
    'no-console': 'warn',
    'no-duplicate-imports': 'error',
    'no-trailing-spaces': 'error',
    'no-useless-computed-key': 'error',
    'no-useless-rename': 'error',
    'no-var': 'error',
    'object-curly-spacing': ['error', 'always'],
    'one-var-declaration-per-line': 'error',
    'padding-line-between-statements': [
      'error',
      { 'blankLine': 'always', 'prev': 'class', 'next': '*' },
      { 'blankLine': 'always', 'prev': '*', 'next': 'class' },
      { 'blankLine': 'always', 'prev': 'cjs-import', 'next': '*' },
      { 'blankLine': 'never', 'prev': 'cjs-import', 'next': ['cjs-import', 'import'] },
      { 'blankLine': 'always', 'prev': 'import', 'next': '*' },
      { 'blankLine': 'never', 'prev': 'import', 'next': ['import', 'cjs-import'] }
    ],
    'prefer-const': 'error',
    'prefer-template': 'error',
    'quotes': ['error', 'single'],
    'react/jsx-equals-spacing': ['error', 'never'],
    'react/jsx-indent': ['error', 2, { 'checkAttributes': true, 'indentLogicalExpressions': true }],
    'react/jsx-indent-props': ['error', 2],
    'react/jsx-key': 'error',
    'react/jsx-no-target-blank': ['error', { 'enforceDynamicLinks': 'never' }],
    'react/jsx-pascal-case': 'error',
    'react/jsx-tag-spacing': ['error', { 'beforeSelfClosing': 'always' }],
    'react/jsx-wrap-multilines': ['error', { 'declaration': true, 'assignment': true, 'return': true, 'arrow': true }],
    'react/no-children-prop': 'error',
    'react/no-danger-with-children': 'error',
    'react/no-deprecated': 'error',
    'react/no-direct-mutation-state': 'error',
    'react/no-find-dom-node': 'error',
    'react/no-is-mounted': 'error',
    'react/no-string-refs': 'error',
    'react/no-typos': 'error',
    'react/no-unknown-property': 'error',
    'react/prefer-es6-class': ['error', 'always'],
    'react/prop-types': 'error',
    'react/react-in-jsx-scope': 'error',
    'react/require-render-return': 'error',
    'react/self-closing-comp': ['error', { 'component': true, 'html': true }],
    'react/void-dom-elements-no-children': 'error',
    'rest-spread-spacing': 'error',
    'semi': ['error', 'always'],
    'space-before-blocks': 'error',
    'template-curly-spacing': 'error'
  }
}