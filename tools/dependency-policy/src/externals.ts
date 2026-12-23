import { isAbsolute, relative } from 'node:path'
import type { Plugin } from 'vite'
import type { Manifest } from './policy'

/**
 * Builds a Rolldown `external` function from a package's manifest: everything
 * in dependencies and peerDependencies, including subpaths such as
 * `react/jsx-runtime` or `react-stately/useControlledState`, is left as an
 * import for the consumer's bundler to resolve, and everything else is
 * bundled.
 *
 * Deriving it from package.json means a dependency can't be declared without
 * being externalized, or the other way around. A listed name that's missing
 * here would bundle a private copy of, say, react-aria into the package.
 */
export function externalsFrom(manifest: Manifest) {
  const names = [
    ...Object.keys(manifest.dependencies ?? {}),
    ...Object.keys(manifest.peerDependencies ?? {}),
  ]

  return (id: string) =>
    names.some(name => id === name || id.startsWith(`${name}/`))
}

/**
 * Fails the build if the package would bundle code from outside itself, such
 * as an undeclared dependency or another project's source
 */
export function noBundledDependencies(): Plugin {
  return {
    name: 'midas:no-bundled-dependencies',
    moduleParsed({ id, importedIds, dynamicallyImportedIds }) {
      const { root } = this.environment.config
      const bundled = [...importedIds, ...dynamicallyImportedIds].find(
        imported => isAbsolute(imported) && !imported.startsWith(`${root}/`),
      )

      if (bundled) {
        this.error(
          `${relative(root, id)} would bundle ${relative(root, bundled)}. Declare its package in package.json so it stays an import`,
        )
      }
    },
  }
}
