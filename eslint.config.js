import eslint from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';
import eslintPluginAstro from 'eslint-plugin-astro';
import eslintConfigPrettier from 'eslint-config-prettier';

export default [
  // Global ignores
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      '.astro/**',
      'public/**',
      '*.config.js',
      '*.config.mjs',
      'src/env.d.ts',
      // Files with is:raw content that causes parser issues
      'src/pages/tech/bitcoin-core/op-csv.astro',
      'src/pages/tech/bitcoin-core/pruning.astro',
      'src/pages/tech/lightning/lightning-address.astro',
      'src/pages/tech/lightning/lnurl.astro',
      'src/pages/tech/lightning/network-topology.astro',
      'src/pages/tech/lightning/revocation.astro',
    ],
  },

  // Base ESLint recommended rules
  eslint.configs.recommended,

  // TypeScript files
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },

  // Astro files
  ...eslintPluginAstro.configs.recommended,

  // Disable rules that conflict with Prettier
  eslintConfigPrettier,

  // Custom rules for all files
  {
    languageOptions: {
      globals: {
        // Browser globals
        window: 'readonly',
        document: 'readonly',
        navigator: 'readonly',
        localStorage: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        console: 'readonly',
        HTMLElement: 'readonly',
        HTMLInputElement: 'readonly',
        HTMLAnchorElement: 'readonly',
        IntersectionObserver: 'readonly',
        // Web APIs
        Response: 'readonly',
        Request: 'readonly',
        URL: 'readonly',
        // Google Analytics
        dataLayer: 'writable',
        gtag: 'writable',
      },
    },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-unused-vars': 'off', // Handled by TypeScript
      'no-undef': 'off', // Handled by TypeScript (astro check); browser globals are typed via lib.dom
    },
  },
];
