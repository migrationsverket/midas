import { playwright } from '@vitest/browser-playwright'
import { webdriverio } from '@vitest/browser-webdriverio'
import { devices } from 'playwright'
import type { BrowserInstanceOption } from 'vitest/node'

export { browserCommands } from './commands.ts'

interface Profile {
  browser: 'chromium' | 'firefox' | 'webkit'
  /** A Playwright device descriptor, for touch, user agent and viewport */
  device?: keyof typeof devices
  /**
   * Overrides the package's test timeout. The packages time tests for
   * Chromium, and the other profiles run about twice as slow on CI runners
   */
  testTimeout?: number
}

const slowTestTimeout = 5000

/** Playwright's builds of each engine, see the README */
const profiles = {
  chromium: { browser: 'chromium' },
  firefox: { browser: 'firefox', testTimeout: slowTestTimeout },
  webkit: { browser: 'webkit', testTimeout: slowTestTimeout },
  'mobile-safari': {
    browser: 'webkit',
    device: 'iPhone 15',
    testTimeout: slowTestTimeout,
  },
  'mobile-chrome': {
    browser: 'chromium',
    device: 'Pixel 7',
    testTimeout: slowTestTimeout,
  },
} satisfies Record<string, Profile>

const realBrowsers = ['chrome', 'firefox', 'edge'] as const

/**
 * Turns on prefers-reduced-motion in the branded browsers, like
 * `reducedMotion` does for the Playwright profiles below. Unlike Playwright,
 * WebDriver clicks without waiting for the element to take the click, so
 * with motion on it clicked into panels and overlays that were still
 * animating in, e.g. an accordion panel still opening.
 */
const reducedMotionCapabilities = {
  chrome: {
    'goog:chromeOptions': { args: ['--force-prefers-reduced-motion'] },
  },
  edge: { 'ms:edgeOptions': { args: ['--force-prefers-reduced-motion'] } },
  firefox: {
    'moz:firefoxOptions': { prefs: { 'ui.prefersReducedMotion': 1 } },
  },
} satisfies Record<(typeof realBrowsers)[number], object>

/**
 * A branded browser in a given version, run through WebdriverIO, which
 * downloads it: `<browser>@<version>`, e.g. `chrome@141`, `chrome@stable`,
 * `firefox@stable` or `firefox@stable_157.0.2`. For Edge only the driver is
 * downloaded, so the version must be the installed one, e.g. `edge@stable` or
 * `edge@154.0.4258.62`
 */
const parseRealProfile = (name: string) => {
  const [browser, version, ...rest] = name.split('@')
  if (!version || rest.length > 0) return undefined
  if (!realBrowsers.includes(browser as (typeof realBrowsers)[number])) {
    return undefined
  }
  return { browser: browser as (typeof realBrowsers)[number], version }
}

const isProfile = (name: string) =>
  name in profiles || parseRealProfile(name) !== undefined

/**
 * The profiles to run, from `MIDAS_BROWSERS`: a comma separated list of
 * profile names, or `all` for the Playwright profiles. Defaults to Chromium.
 */
export const selectedProfiles = (
  value = process.env.MIDAS_BROWSERS,
): string[] => {
  if (!value?.trim()) return ['chromium']
  if (value.trim() === 'all') return Object.keys(profiles)

  const names = value.split(',').map(name => name.trim())
  const unknown = names.filter(name => !isProfile(name))
  if (unknown.length > 0) {
    throw new Error(
      `Unknown MIDAS_BROWSERS profile: ${unknown.join(', ')}. Use any of ${Object.keys(profiles).join(', ')}, all, or <${realBrowsers.join('|')}>@<version>.`,
    )
  }
  return names
}

/**
 * WebdriverIO capabilities for the `<browser>@<version>` profiles in
 * `MIDAS_BROWSERS`, for downloading them up front, see `install.ts`
 */
export const realBrowserCapabilities = (profileNames = selectedProfiles()) =>
  profileNames.flatMap(name => {
    const real = parseRealProfile(name)
    return real
      ? [{ browserName: real.browser, browserVersion: real.version }]
      : []
  })

const toInstance = (
  profileName: string,
  variant: Partial<BrowserInstanceOption>,
  /** Add the profile to the name, when running several profiles */
  suffix: boolean,
): BrowserInstanceOption => {
  // Vitest needs a unique name per instance, and two profiles can share an
  // engine. A single profile keeps the variant's name as is
  const name = !suffix
    ? variant.name
    : variant.name
      ? `${variant.name} (${profileName})`
      : profileName

  const real = parseRealProfile(profileName)
  if (real) {
    return {
      testTimeout: slowTestTimeout,
      // On CI runners, Chrome and Edge now and then miss a hover from
      // WebDriver, failing a different test each run
      retry: 2,
      ...variant,
      browser: real.browser,
      name,
      provider: webdriverio({
        capabilities: {
          ...reducedMotionCapabilities[real.browser],
          browserVersion: real.version,
          // WebdriverIO 10 removed switchFrame for WebDriver BiDi sessions,
          // and Vitest's provider uses it to enter the test iframe
          'wdio:enforceWebDriverClassic': true,
        },
      }),
    }
  }

  const profile: Profile = profiles[profileName as keyof typeof profiles]
  const instance: BrowserInstanceOption = {
    ...(profile.testTimeout && { testTimeout: profile.testTimeout }),
    ...variant,
    browser: profile.browser,
    name,
  }

  // Reduced motion turns off the components' enter and exit animations.
  // Overlays stay mounted until their exit animation ends, and animating the
  // backdrop blur is slow without a GPU, so with motion on, closing overlays
  // and clicking near them timed out on CI, mostly in mobile WebKit
  const reducedMotion = 'reduce'

  if (!profile.device) {
    return {
      ...instance,
      provider: playwright({ contextOptions: { reducedMotion } }),
    }
  }

  // The device's viewport sizes the test iframe, unless the variant sets one.
  // The rest (touch, user agent, scale) goes to the page context
  const { viewport, ...contextOptions } = devices[profile.device]
  return {
    ...instance,
    viewport: variant.viewport ?? viewport,
    provider: playwright({
      contextOptions: { ...contextOptions, reducedMotion },
    }),
  }
}

/**
 * The browser provider for the profiles in `MIDAS_BROWSERS`: Playwright, or
 * WebdriverIO for the `<browser>@<version>` profiles. Vitest runs a project's
 * instances with one kind of provider, so the two can't be mixed in one run.
 */
export const browserProvider = (profileNames = selectedProfiles()) => {
  const realCount = profileNames.filter(name => parseRealProfile(name)).length
  if (realCount === 0) return playwright()
  if (realCount === profileNames.length) return webdriverio()
  throw new Error(
    `MIDAS_BROWSERS can't mix Playwright profiles with <browser>@<version> profiles: ${profileNames.join(', ')}`,
  )
}

/**
 * Vitest's trace view for the profiles in `MIDAS_BROWSERS`: off for the
 * `<browser>@<version>` profiles, else Vitest's default. Recording a step
 * reads its locator's selector, which WebdriverIO's provider throws on when
 * no element matches, so every `not.toBeInTheDocument()` failed
 * (vitest-community/vitest-webdriverio#13)
 */
export const browserTraceView = (profileNames = selectedProfiles()) =>
  profileNames.some(name => parseRealProfile(name))
    ? ('off' as const)
    : undefined

/**
 * Vitest browser instances for the profiles in `MIDAS_BROWSERS`, one per
 * profile and variant. Pass variants to run every profile in several setups,
 * e.g. a desktop and a mobile viewport.
 *
 * @example
 * browser: {
 *   provider: browserProvider(),
 *   instances: browserInstances([
 *     { name: 'desktop', viewport: { width: 1024, height: 768 } },
 *     { name: 'mobile', viewport: { width: 320, height: 568 } },
 *   ]),
 * }
 */
export const browserInstances = (
  variants: Partial<BrowserInstanceOption>[] = [{}],
  profileNames = selectedProfiles(),
): BrowserInstanceOption[] =>
  profileNames.flatMap(profileName =>
    variants.map(variant =>
      toInstance(profileName, variant, profileNames.length > 1),
    ),
  )
