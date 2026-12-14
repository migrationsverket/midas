import { describe, expect, it } from 'vitest'
import { LucideProvider, User } from 'lucide-react'
import { render } from '../../test-utils'
import { Button } from '../button'
import { ColorSchemeSwitch } from '../color-scheme-switch'
import { Link } from '../link'
import { Spinner } from '../spinner'

// lucide-react is a peer dependency, so Midas renders its icons with the
// app's copy and the app's LucideProvider reaches them. Midas sets the size
// of every icon itself, so a provider can't change the layout of a component

const svgs = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('svg.lucide'))

describe('given Midas components inside a LucideProvider', () => {
  it('applies the stroke width and class name to the icons', async () => {
    const { container } = await render(
      <LucideProvider
        strokeWidth={1.5}
        className='app-icon'
      >
        <Button icon={User}>Profil</Button>
        <ColorSchemeSwitch />
      </LucideProvider>,
    )

    const icons = svgs(container)
    expect(icons.length).toBeGreaterThanOrEqual(4)
    for (const icon of icons) {
      expect(icon.getAttribute('stroke-width')).toBe('1.5')
      expect(icon.classList).toContain('app-icon')
    }
  })

  it('keeps the sizes Midas sets', async () => {
    const { container } = await render(
      <LucideProvider size={48}>
        <Button icon={User}>Profil</Button>
        <Link
          href='https://example.com'
          target='_blank'
        >
          Extern länk
        </Link>
        <ColorSchemeSwitch />
      </LucideProvider>,
    )

    const sizes = svgs(container).map(icon => icon.getAttribute('width'))
    expect(sizes).toEqual(['20', '16', '24', '24', '24'])
  })

  it('keeps props Midas sets explicitly over the provider', async () => {
    const { container } = await render(
      <LucideProvider strokeWidth={1}>
        <Spinner />
      </LucideProvider>,
    )

    // The large Spinner draws its ring with an absolute stroke width of 8
    const [icon] = svgs(container)
    expect(icon.getAttribute('stroke-width')).not.toBe('1')
  })
})
