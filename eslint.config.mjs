import antfu from '@antfu/eslint-config'
import jsdoc from 'eslint-plugin-jsdoc'
import sonarjs from 'eslint-plugin-sonarjs'
import globals from 'globals'

export default antfu(
  { stylistic: true, ignores: ['node_modules'] },
  {
    files: ['**/*.js'],
    languageOptions: { globals: { ...globals.browser, ...globals.serviceworker } },
    plugins: { sonarjs, jsdoc },
    rules: {
      'sonarjs/cognitive-complexity': ['error', 15],
      'max-depth': ['error', 4],
      'jsdoc/require-jsdoc': ['error', { require: { FunctionDeclaration: true } }],
      'jsdoc/require-param': 'error',
      'jsdoc/require-returns': 'error',
      'antfu/reasonable-newline': 'off',
      'style/arrow-parens': ['error', 'as-needed', { requireForBlockBody: false }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
)
