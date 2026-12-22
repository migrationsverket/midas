/** Nx plugin: gives every package with CSS files a `stylelint` target */

import { type CreateNodes, createNodesFromFiles } from '@nx/devkit'

export const createNodes: CreateNodes = [
  'packages/*/**/*.css',
  (cssFiles, options, context) =>
    createNodesFromFiles(
      cssFile => {
        const projectRoot = cssFile.split('/', 2).join('/')
        const command = `stylelint "${projectRoot}/**/*.css" --config tools/stylelint/config.json --formatter unix`
        return {
          projects: { [projectRoot]: { targets: { stylelint: { command } } } },
        }
      },
      cssFiles,
      options,
      context,
    ),
]
