module.exports = {
  parser: '@typescript-eslint/parser',  
  extends: [
    'plugin:react/recommended',  
    'plugin:@typescript-eslint/recommended',
    'next/core-web-vitals',
  ],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
  },
  rules: {
    // Place to specify ESLint rules.  
    // It’s best to place them in the individual configuration files.
  },
  settings: {
    react: {
      version: 'detect',  
    },
  },
};