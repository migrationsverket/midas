import {
  useAsyncList as racUseAsyncList,
  useLocale as racUseLocale,
} from 'react-aria-components'
import { useLocale } from 'react-aria'
import { useAsyncList } from 'react-stately'
import { VERSION } from '../version'

/**
 * Warns, in development, when more than one copy of @midas-ds/components is
 * running on the same page.
 *
 * Each copy has its own module-scope state, and so does each copy of
 * react-aria that comes with it: toasts added in one copy don't show up in
 * another copy's toast region, an I18nProvider or RouterProvider from one copy
 * doesn't reach the other's components, and overlays from one copy break
 * focus containment in the other's modals. Nothing errors, so without this
 * warning the cause is hard to find. It typically happens with Module
 * Federation or other micro-frontend setups that don't share Midas as a
 * singleton, or when a package manager installs two versions.
 */

export interface MidasInstance {
  version: string
  token: object
}

type Registry = Record<symbol, MidasInstance | undefined>

// Symbol.for is shared by every module copy on the page, so every copy of
// Midas finds the same registry slot
const REGISTRY_KEY = Symbol.for('@midas-ds/components/instance')

/**
 * Registers `instance` in `registry`, unless another copy got there first.
 * Returns that other copy, or undefined if `instance` is the only one
 */
export const registerInstance = (
  registry: Registry,
  instance: MidasInstance,
): MidasInstance | undefined => {
  const existing = registry[REGISTRY_KEY]
  if (!existing) {
    registry[REGISTRY_KEY] = instance
    return undefined
  }
  return existing.token === instance.token ? undefined : existing
}

export const duplicateInstanceWarning = (first: string, second: string) =>
  `Several copies of @midas-ds/components are running on this page (${first} and ${second}). ` +
  'Each copy has its own toasts, providers and overlay handling, so components from different copies ' +
  "don't work together. Make sure only one copy is loaded, e.g. share @midas-ds/components, " +
  'react-aria-components, react-aria, react-stately and lucide-react as singletons in Module Federation. ' +
  'See: https://designsystem.migrationsverket.se/dev/micro-frontends/'

// Unique to this copy of the module
const thisInstance: MidasInstance = { version: VERSION, token: {} }

/**
 * The functions react-aria-components re-exports from react-aria and
 * react-stately, next to the ones Midas imports from those packages directly.
 * They're the same function when both resolve to the same copy.
 */
export interface AdobeExports {
  racUseLocale: unknown
  ariaUseLocale: unknown
  racUseAsyncList: unknown
  statelyUseAsyncList: unknown
}

/**
 * Returns the packages Midas resolves to a different copy than
 * react-aria-components does.
 *
 * react-aria-components pins react-aria and react-stately to exact versions.
 * When an app lists react-aria-components, but lists react-aria or
 * react-stately at another version or not at all, the package manager can
 * install a second copy for Midas. Components then miss the app's
 * I18nProvider and RouterProvider, and overlays break focus handling
 */
export const findSplitAdobeCopies = (exports: AdobeExports) => {
  const split: string[] = []
  if (exports.racUseLocale !== exports.ariaUseLocale) split.push('react-aria')
  if (exports.racUseAsyncList !== exports.statelyUseAsyncList) {
    split.push('react-stately')
  }
  return split
}

export const splitAdobeCopiesWarning = (packages: string[]) =>
  `@midas-ds/components and react-aria-components use different copies of ${packages.join(' and ')}. ` +
  'Providers such as I18nProvider and RouterProvider, and focus handling in overlays, only work within one copy. ' +
  'Install react-aria-components, react-aria and react-stately from the same release ' +
  '(the versions react-aria-components depends on), or leave out react-aria and react-stately ' +
  `and let the package manager install them. Run \`npm ls ${packages.join(' ')}\` to find the copies. ` +
  'See: https://designsystem.migrationsverket.se/get-started/install/#beroenden'

let checked = false

export const checkForDuplicateInstance = () => {
  if (checked || process.env.NODE_ENV !== 'development') return
  checked = true

  const other = registerInstance(globalThis as Registry, thisInstance)
  if (other) {
    console.warn(duplicateInstanceWarning(other.version, VERSION))
  }

  const split = findSplitAdobeCopies({
    racUseLocale,
    ariaUseLocale: useLocale,
    racUseAsyncList,
    statelyUseAsyncList: useAsyncList,
  })
  if (split.length > 0) {
    console.warn(splitAdobeCopiesWarning(split))
  }
}
