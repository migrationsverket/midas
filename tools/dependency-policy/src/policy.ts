import semver from 'semver'

/**
 * Packages a consumer's app must have exactly one copy of.
 *
 * They hold module-level state or React context: react-aria's focus scopes,
 * overlays, I18nProvider and RouterProvider, lucide-react's LucideProvider,
 * Midas' own toast queue. Two copies on a page don't share that state, so
 * components from different copies silently stop working together. They're
 * also part of our public types (`icon?: LucideIcon`, `Key`, `DateValue`).
 *
 * A published @midas-ds/* package lists these as peerDependencies, never as
 * dependencies, so the consumer's app owns the single copy and every package
 * on the page resolves to it.
 */
export const SINGLETONS = [
  'react',
  'react-dom',
  'react-aria-components',
  'react-aria',
  'react-stately',
  'lucide-react',
  '@midas-ds/components',
  '@tanstack/react-table',
] as const

export interface Manifest {
  name: string
  private?: boolean
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
}

const isSingleton = (name: string) =>
  (SINGLETONS as readonly string[]).includes(name)

/**
 * A range that only one version satisfies (`1.2.3`, `=1.2.3`). Package
 * managers can't share a pinned dependency with the app or with another
 * package that pins a different version, so it gets installed twice
 */
const isPinned = (range: string) => {
  const parsed = semver.validRange(range)
  return parsed !== null && semver.valid(parsed.replace(/^=/, '')) !== null
}

/**
 * Returns what's wrong with a published package's dependency declarations,
 * or an empty list
 */
export function checkManifest(manifest: Manifest): string[] {
  const problems: string[] = []
  const { name } = manifest
  const dependencies = manifest.dependencies ?? {}
  const peerDependencies = manifest.peerDependencies ?? {}

  for (const dependency of Object.keys(dependencies)) {
    if (isSingleton(dependency)) {
      problems.push(
        `${name}: ${dependency} must be a peerDependency, not a dependency, so the app owns the only copy`,
      )
    }
  }

  for (const [dependency, range] of Object.entries({
    ...dependencies,
    ...peerDependencies,
  })) {
    if (semver.validRange(range) === null) {
      problems.push(`${name}: ${dependency}@${range} is not a semver range`)
    } else if (isPinned(range)) {
      problems.push(
        `${name}: ${dependency}@${range} is pinned to one version, use a range (e.g. ^${range.replace(/^=/, '')}) so it can be deduplicated`,
      )
    }
  }

  // react-aria-components pins react-aria and react-stately exactly. If a
  // package needed one of them without react-aria-components, a version
  // different from the one react-aria-components brings could be installed
  for (const dependency of ['react-aria', 'react-stately']) {
    if (
      dependency in peerDependencies &&
      !('react-aria-components' in peerDependencies)
    ) {
      problems.push(
        `${name}: peers on ${dependency} but not react-aria-components, which decides its version`,
      )
    }
  }

  return problems
}

/**
 * Checks that the versions the workspace develops and tests against satisfy
 * the published peer ranges, so a range never promises a version we haven't
 * run
 */
export function checkPeersAreInstalled(
  manifest: Manifest,
  installed: Record<string, string | undefined>,
): string[] {
  const problems: string[] = []
  for (const [dependency, range] of Object.entries(
    manifest.peerDependencies ?? {},
  )) {
    const version = installed[dependency]
    if (version === undefined) continue
    if (!semver.satisfies(version, range)) {
      problems.push(
        `${manifest.name}: the workspace has ${dependency}@${version}, outside the peer range ${range}`,
      )
    }
  }
  return problems
}
