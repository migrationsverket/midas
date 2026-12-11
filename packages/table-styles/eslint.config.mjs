import baseConfig from '../../eslint.config.mjs'
import * as jsoncEslintParser from 'jsonc-eslint-parser'

export default [
  ...baseConfig,
  {
    files: ['{package,project}.json'],
    rules: {
      '@nx/dependency-checks': [
        'error',
        {
          buildTargets: ['build'],
          ignoredDependencies: [
            // table-styles has an implicit dependency to theme
            '@midas-ds/theme',
            // The peer range is the next major of @midas-ds/components, which
            // the workspace only reaches when it's released. The dependency
            // policy test and check-bundled-dependencies cover the declaration
            '@midas-ds/components',
          ],
          includeTransitiveDependencies: false,
          ignoredFiles: [
            '{projectRoot}/vite.config.mts',
            '{projectRoot}/vitest.config.mts',
            '{projectRoot}/vitest.config.visual.mts',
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
]
