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
