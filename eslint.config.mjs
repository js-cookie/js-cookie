import { defineConfig } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'

const languageOptions = {
  globals: {
    ...globals.browser
  }
}
export default defineConfig([
  {
    ignores: ['dist/*']
  },
  {
    ...js.configs.recommended,
    files: ['**/*.js'],
    languageOptions: {
      ...languageOptions,
      sourceType: 'commonjs'
    }
  },
  {
    ...js.configs.recommended,
    files: ['**/*.mjs'],
    languageOptions: {
      ...languageOptions,
      ecmaVersion: 2021
    }
  },
  {
    files: ['src/**/*.mjs'],
    languageOptions: {
      ecmaVersion: 2015
    },
    rules: {
      'no-unused-vars': ['error', { caughtErrorsIgnorePattern: '^_' }]
    }
  }
])
