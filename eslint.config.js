import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default tseslint.config(
  {
    ignores: [
      'vendor',
      'node_modules',
      'public/build',
      'public/hot',
      'public/storage',
      'storage',
      'bootstrap/cache',
    ],
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['resources/js/**/*.{ts,tsx}'],

    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },

    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },

    rules: {
    ...reactHooks.configs.recommended.rules,

    'react-hooks/set-state-in-effect': 'off',

    'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
    ],

    '@typescript-eslint/no-unused-vars': [
        'warn',
        {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
        },
    ],
    },
  }
);