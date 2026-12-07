const js = require('@eslint/js');
const globals = require('globals');
const react = require('eslint-plugin-react');
const hooks = require('eslint-plugin-react-hooks');

module.exports = [{ ignores: ['node_modules/**', 'build/**'] }, {
  files: ['src/**/*.{js,jsx}'],
  languageOptions: { ecmaVersion: 'latest', sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } }, globals: { ...globals.browser, process: 'readonly' } },
  plugins: { react, 'react-hooks': hooks },
  rules: {
    ...js.configs.recommended.rules,
    'react/jsx-uses-react': 'error',
    'react/jsx-uses-vars': 'error',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    'no-unused-vars': ['error', { caughtErrors: 'none' }],
  },
}, {
  files: ['src/**/*.test.{js,jsx}'],
  languageOptions: { globals: { ...globals.jest, ...globals.node } },
}];
