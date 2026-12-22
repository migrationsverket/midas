import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { createRequire } from 'node:module'
import { build } from 'vite'
import { describe, expect, it } from 'vitest'
import { checkManifest, checkPeersAreInstalled, type Manifest } from './policy'
import { externalsFrom, noBundledDependencies } from './externals'

const workspaceRoot = join(import.meta.dirname, '../../..')
const require = createRequire(join(workspaceRoot, 'package.json'))

const publishedManifests = readdirSync(join(workspaceRoot, 'packages'))
  .map(dir => join(workspaceRoot, 'packages', dir, 'package.json'))
  .filter(existsSync)
  .map(path => JSON.parse(readFileSync(path, 'utf-8')) as Manifest)
  .filter(manifest => !manifest.private)

const installedVersion = (name: string) => {
  try {
    return (require(`${name}/package.json`) as { version: string }).version
  } catch {
    return undefined
  }
}

describe('checkManifest', () => {
  const manifest = (overrides: Partial<Manifest>): Manifest => ({
    name: '@midas-ds/example',
    ...overrides,
  })

  it('accepts singletons as peers and utilities as ranged dependencies', () => {
    expect(
      checkManifest(
        manifest({
          dependencies: { clsx: '^2.1.1', '@midas-ds/theme': '^3.17.9' },
          peerDependencies: {
            react: '^18.3.1 || ^19.0.0',
            'react-aria-components': '^1.23.0',
            'react-aria': '^3.54.0',
            'lucide-react': '^1.1.0',
          },
        }),
      ),
    ).toEqual([])
  })

  it.each(['react-aria-components', 'lucide-react', '@midas-ds/components'])(
    'rejects %s as a dependency',
    dependency => {
      expect(
        checkManifest(manifest({ dependencies: { [dependency]: '^1.0.0' } })),
      ).toEqual([expect.stringContaining(`${dependency} must be a peer`)])
    },
  )

  it.each(['1.21.1', '=1.21.1'])('rejects the exact pin %s', range => {
    expect(
      checkManifest(
        manifest({ peerDependencies: { 'react-aria-components': range } }),
      ),
    ).toEqual([expect.stringContaining('is pinned to one version')])
  })

  it('accepts a union of majors', () => {
    expect(
      checkManifest(
        manifest({
          peerDependencies: { '@tanstack/react-table': '^8.21.3 || ^9.0.0' },
        }),
      ),
    ).toEqual([])
  })

  it('rejects a peer on react-aria without react-aria-components', () => {
    expect(
      checkManifest(
        manifest({ peerDependencies: { 'react-aria': '^3.54.0' } }),
      ),
    ).toEqual([expect.stringContaining('decides its version')])
  })
})

describe('checkPeersAreInstalled', () => {
  const manifest: Manifest = {
    name: '@midas-ds/example',
    peerDependencies: { 'lucide-react': '^1.1.0' },
  }

  it('accepts an installed version inside the range', () => {
    expect(
      checkPeersAreInstalled(manifest, { 'lucide-react': '1.88.0' }),
    ).toEqual([])
  })

  it('rejects an installed version outside the range', () => {
    expect(
      checkPeersAreInstalled(manifest, { 'lucide-react': '0.563.0' }),
    ).toEqual([expect.stringContaining('outside the peer range')])
  })
})

describe('externalsFrom', () => {
  const isExternal = externalsFrom({
    name: '@midas-ds/example',
    dependencies: { clsx: '^2.1.1' },
    peerDependencies: { react: '^19.0.0', 'react-stately': '^3.52.0' },
  })

  it.each([
    'react',
    'react/jsx-runtime',
    'clsx',
    'react-stately',
    'react-stately/useControlledState',
  ])('externalizes %s', id => {
    expect(isExternal(id)).toBe(true)
  })

  it.each(['react-dom', 'react-aria', 'react-statelyx', './Button', '/abs/x'])(
    'bundles %s',
    id => {
      expect(isExternal(id)).toBe(false)
    },
  )
})

describe('noBundledDependencies', () => {
  // policy.ts imports semver
  const buildPolicy = (dependencies: Manifest['dependencies']) =>
    build({
      configFile: false,
      root: import.meta.dirname,
      logLevel: 'silent',
      plugins: [noBundledDependencies()],
      build: {
        write: false,
        lib: { entry: 'policy.ts', formats: ['es'] },
        rolldownOptions: {
          external: externalsFrom({ name: '@midas-ds/example', dependencies }),
        },
      },
    })

  it('accepts a declared dependency', async () => {
    await expect(buildPolicy({ semver: '^7.0.0' })).resolves.toBeDefined()
  })

  it('rejects an undeclared dependency', async () => {
    await expect(buildPolicy({})).rejects.toThrow(
      /policy\.ts would bundle .*semver/,
    )
  })
})

describe('published packages', () => {
  it('finds the published packages', () => {
    expect(publishedManifests.map(m => m.name)).toContain(
      '@midas-ds/components',
    )
  })

  it.each(publishedManifests.map(m => [m.name, m] as const))(
    '%s follows the dependency policy',
    (_, manifest) => {
      expect(checkManifest(manifest)).toEqual([])
    },
  )

  it.each(publishedManifests.map(m => [m.name, m] as const))(
    '%s peer ranges include the versions the workspace tests against',
    (_, manifest) => {
      const installed = Object.fromEntries(
        Object.keys(manifest.peerDependencies ?? {}).map(name => [
          name,
          installedVersion(name),
        ]),
      )
      expect(checkPeersAreInstalled(manifest, installed)).toEqual([])
    },
  )
})
