import { defineConfig, globalIgnores } from 'eslint/config'

import globals from 'globals'

import js from '@eslint/js'
import ts from 'typescript-eslint'

import react from '@eslint-react/eslint-plugin'

import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  globalIgnores([
    'node_modules',
    'android',
    'ios',
    'coverage',
    'uniwind-types.d.ts'
  ]),
  ts.configs.recommended,
  js.configs.recommended,
  stylistic.configs.customize({
    indent: 2,
    quotes: 'single',
    semi: false,
    commaDangle: 'never',
    braceStyle: '1tbs',
    arrowParens: 'always',
    blockSpacing: true,
    keySpacing: true,
    quoteProps: 'consistent',
    jsx: true,
    jsxQuotes: 'prefer-double',
    severity: 'error'
  }),
  react.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.es2022,
        React: true,
        JSX: true
      }
    }
  }
])
