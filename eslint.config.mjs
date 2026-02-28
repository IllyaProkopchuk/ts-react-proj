import js from '@eslint/js'
import reactPlugin from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import typescriptEslint from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import prettierConfig from 'eslint-config-prettier'

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: ['.next/**', 'node_modules/**', 'public/**', 'out/**', 'build/**']
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooks,
      '@typescript-eslint': typescriptEslint
    },
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: './tsconfig.json',
        ecmaFeatures: { jsx: true }
      }
    },
    rules: {
      // Базові правила JS та TS
      ...js.configs.recommended.rules,
      ...typescriptEslint.configs.recommended.rules,

      // Базові правила React
      ...reactPlugin.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,

      // Твої кастомні правила
      '@typescript-eslint/no-explicit-any': 'warn',
      'react/self-closing-comp': 'off' // Вимкни, якщо не стоїть плагін react
    }
  },
  prettierConfig
]
