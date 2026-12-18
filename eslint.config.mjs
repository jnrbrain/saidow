import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist/**', 'js/**', 'node_modules/**', 'projects/**', 'assets/**', '.wrangler/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: { ...globals.browser, ...globals.node }
    }
  },
  {
    files: ['main.js'],
    languageOptions: {
      globals: {
        TRANSLATIONS: 'readonly',
        updateProjectDetailI18n: 'readonly'
      }
    }
  },
  {
    files: ['src/**/*.ts'],
    languageOptions: { globals: globals.browser }
  },
  {
    files: ['scripts/**/*.mjs', 'eslint.config.mjs'],
    languageOptions: { globals: globals.node }
  },
  {
    files: ['generate-project-pages.mjs'],
    languageOptions: { globals: globals.node }
  }
);
