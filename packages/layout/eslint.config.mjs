import { defineConfig } from 'eslint/config'
import nxEslintPlugin from '@nx/eslint-plugin'
import baseConfig from '../../eslint.config.mjs'
import midasPlugin from '../../tools/eslint/index.js'
import pkg from './package.json' with { type: 'json' }
import * as jsoncEslintParser from 'jsonc-eslint-parser'

export default defineConfig([
  ...nxEslintPlugin.configs['flat/react'],
  ...baseConfig,
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    ignores: ['!**/*'],
    plugins: {
      midas: midasPlugin,
    },
    rules: {
      'midas/handle-deprecated-comments': [
        1,
        {
          version: pkg.version,
        },
      ],
      'jsx-a11y/no-autofocus': 'off',
    },
  },
  {
    files: ['{package,project}.json'],
    rules: {
      '@nx/dependency-checks': [
        'error',
        {
          buildTargets: ['build'],
          ignoredDependencies: [
            // peer dependencies
            'react-dom',
            // The peer range is the next major of @midas-ds/components, which
            // the workspace only reaches when it's released. The dependency
            // policy test and check-bundled-dependencies cover the declaration
            '@midas-ds/components',
          ],
          includeTransitiveDependencies: false,
          ignoredFiles: [
            '{projectRoot}/vite.config.mts',
            '{projectRoot}/vitest.config.mts',
            '{projectRoot}/vitest.setup.mts',
          ],
          checkMissingDependencies: true,
          checkObsoleteDependencies: true,
          checkVersionMismatches: true,
        },
      ],
    },
    languageOptions: {
      parser: jsoncEslintParser,
    },
  },
])
