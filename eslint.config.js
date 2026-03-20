import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
  {
    files: ['src/features/*/components/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/features/*/services/*', '@/services/*'],
              message:
                'Feature components must not call APIs directly. Move data access into hooks or services.',
            },
            {
              group: ['@/features/*/pages/*'],
              message:
                'Route pages must stay in pages/. Do not import page modules into feature components.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/*/pages/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/features/*/services/*', '@/services/*'],
              message:
                'Pages should compose hooks and components instead of calling services directly.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/*/services/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react',
              message: 'Services are data-access modules and must not contain React code.',
            },
            {
              name: 'react-router-dom',
              message: 'Services must stay framework-agnostic and should not contain routing logic.',
            },
          ],
          patterns: [
            {
              group: ['@/components/*', '@/features/*/components/*', '@/features/*/pages/*'],
              message:
                'Services must not depend on UI or route modules. Keep them as pure data-access code.',
            },
            {
              group: ['@/features/*/hooks/*', '@/hooks/*'],
              message:
                'Services must not depend on hooks. Move shared logic down into services or lib instead.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/auth/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/components/layout/*'],
              message:
                'Auth-specific modules should stay in src/features/auth unless the code is truly reusable globally. Shared UI from components/ui is allowed.',
            },
            {
              group: ['@/hooks/*', '@/services/*', '@/types/*'],
              message:
                'Default auth code to src/features/auth/* first. Only use global shared folders for truly reusable modules.',
            },
          ],
        },
      ],
    },
  },
])
