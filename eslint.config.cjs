/** @type {import('eslint').FlatConfig[]} */
const reactEslint = require('eslint-plugin-react');
const typescriptEslint = require('@typescript-eslint/eslint-plugin');
module.exports = [
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: require('@typescript-eslint/parser'),
      ecmaVersion: 2020,
      sourceType: 'module',
    },
    rules: {
      // Add your ESLint rules here
    },
  },
  {
      plugins: {
        react: reactEslint,
        '@typescript-eslint': typescriptEslint,
      },
      rules: {
        'react/react-in-jsx-scope': 'off',
        '@typescript-eslint/no-unused-vars': ['warn'],
        'react/prop-types': 'off',
      },
  }
];