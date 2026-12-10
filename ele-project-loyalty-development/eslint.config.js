const js = require('@eslint/js');
const react = require('eslint-plugin-react');
const babelParser = require('@babel/eslint-parser');
const globals = require('globals');

// Import custom rules
const customRules = require('./src/eslint-custom-rules');

module.exports = [
    // Global ignores
    {
        ignores: ['lib/**', 'node_modules/**', 'npm/**']
    },

    // Base configuration
    {
        files: ['src/**/*.{js,jsx}'],
        languageOptions: {
            parser: babelParser,
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                },
                requireConfigFile: false,
                babelOptions: {
                    presets: ['@babel/preset-react']
                }
            },
            globals: {
                ...globals.browser,
                ...globals.node,
                ...globals.es2021
            }
        },
        plugins: {
            react,
            // Add custom rules as a plugin
            'custom': {
                rules: customRules.rules
            }
        },
        settings: {
            react: {
                version: '16.0'
            }
        },
        rules: {
            // ESLint recommended rules
            ...js.configs.recommended.rules,

            // React recommended rules
            ...react.configs.recommended.rules,

            // Custom style rules
            'arrow-body-style': ['warn', 'as-needed'],
            'array-bracket-spacing': 'error',
            'arrow-parens': ['error', 'always'],
            'arrow-spacing': 'error',
            'block-spacing': 'error',
            'brace-style': 'off',
            'comma-spacing': ['error', { 'before': false, 'after': true }],
            'computed-property-spacing': ['error', 'never'],
            'indent': ['error', 4, { 'SwitchCase': 1, 'MemberExpression': 1 }],
            'keyword-spacing': 'error',
            'lines-between-class-members': 'error',
            'no-multi-assign': 'error',
            'no-multi-spaces': 'error',
            'no-multiple-empty-lines': ['error', { 'max': 2, 'maxEOF': 1 }],
            'no-confusing-arrow': ['error', { 'allowParens': true }],
            'no-console': ['warn', { 'allow': ['warn', 'error'] }],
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
            'quotes': ['error', 'single', { 'allowTemplateLiterals': true }],
            'jsx-quotes': ['error', 'prefer-double'],

            // React rules
            'react/display-name': ['off'],
            'react/jsx-equals-spacing': ['error', 'never'],
            'react/jsx-indent': ['warn', 4, { 'checkAttributes': true, 'indentLogicalExpressions': true }],
            'react/jsx-indent-props': ['warn', 4],
            'react/jsx-key': 'error',
            'react/jsx-no-target-blank': ['error', { 'enforceDynamicLinks': 'never' }],
            'react/jsx-pascal-case': ['error', { allowAllCaps: true }],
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

            // Additional rules
            'rest-spread-spacing': 'error',
            'semi': ['error', 'always'],
            'space-before-blocks': 'error',
            'template-curly-spacing': 'error',

            // Custom rules
            'custom/no-static-image-imports': 'error'
        }
    }
];
