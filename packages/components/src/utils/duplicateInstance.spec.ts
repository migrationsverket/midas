import { describe, expect, it } from 'vitest'
import {
  useAsyncList as racUseAsyncList,
  useLocale as racUseLocale,
} from 'react-aria-components'
import { useLocale } from 'react-aria'
import { useAsyncList } from 'react-stately'
import {
  duplicateInstanceWarning,
  findSplitAdobeCopies,
  registerInstance,
  splitAdobeCopiesWarning,
  type MidasInstance,
} from './duplicateInstance'

const instance = (version: string): MidasInstance => ({ version, token: {} })

describe('registerInstance', () => {
  it('registers the first copy without reporting anything', () => {
    const registry = {}

    expect(registerInstance(registry, instance('17.38.0'))).toBeUndefined()
  })

  it('reports nothing when the same copy registers again', () => {
    const registry = {}
    const only = instance('17.38.0')
    registerInstance(registry, only)

    expect(registerInstance(registry, only)).toBeUndefined()
  })

  it('reports the first copy when a second copy registers', () => {
    const registry = {}
    const first = instance('17.38.0')
    registerInstance(registry, first)

    expect(registerInstance(registry, instance('17.20.0'))).toBe(first)
  })

  it('reports a second copy of the same version', () => {
    const registry = {}
    const first = instance('17.38.0')
    registerInstance(registry, first)

    expect(registerInstance(registry, instance('17.38.0'))).toBe(first)
  })
})

describe('duplicateInstanceWarning', () => {
  it('names both versions and links to the guide', () => {
    const message = duplicateInstanceWarning('17.38.0', '17.20.0')

    expect(message).toContain('(17.38.0 and 17.20.0)')
    expect(message).toContain('/dev/micro-frontends/')
  })
})

describe('findSplitAdobeCopies', () => {
  const shared = {
    racUseLocale: useLocale,
    ariaUseLocale: useLocale,
    racUseAsyncList: useAsyncList,
    statelyUseAsyncList: useAsyncList,
  }

  it('reports nothing when react-aria-components and Midas share one copy', () => {
    expect(findSplitAdobeCopies(shared)).toEqual([])
  })

  it('reports a second copy of react-aria', () => {
    expect(
      findSplitAdobeCopies({ ...shared, ariaUseLocale: () => undefined }),
    ).toEqual(['react-aria'])
  })

  it('reports a second copy of react-stately', () => {
    expect(
      findSplitAdobeCopies({ ...shared, statelyUseAsyncList: () => undefined }),
    ).toEqual(['react-stately'])
  })

  // The check relies on react-aria-components re-exporting these functions
  // from react-aria and react-stately rather than wrapping them. If a React
  // Aria release changes that, this fails before consumers see false warnings
  it('finds one copy of each in this workspace', () => {
    expect(
      findSplitAdobeCopies({
        racUseLocale,
        ariaUseLocale: useLocale,
        racUseAsyncList,
        statelyUseAsyncList: useAsyncList,
      }),
    ).toEqual([])
  })
})

describe('splitAdobeCopiesWarning', () => {
  it('names the packages and how to find the copies', () => {
    const message = splitAdobeCopiesWarning(['react-aria', 'react-stately'])

    expect(message).toContain(
      'different copies of react-aria and react-stately',
    )
    expect(message).toContain('npm ls react-aria react-stately')
    expect(message).toContain('/get-started/install/#beroenden')
  })
})
