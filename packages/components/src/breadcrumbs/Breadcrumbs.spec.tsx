import { describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import { render } from '../../test-utils'
import * as stories from './Breadcrumbs.stories'
import styles from './Breadcrumbs.module.css'
import { MenuItem } from '../menu'

const { Primary, Disabled, FourItems, FiveItems } = composeStories(stories)

describe('given a Breadcrumbs with a Custom ClassName', async () => {
  it('should preserve its classNames when being passed new ones', async () => {
    const { getByRole } = await render(<Primary className='test' />)

    await expect
      .element(getByRole('list'))
      .toHaveClass(styles.container, 'test')
  })
})

describe('given a Breadcrumbs component', async () => {
  it('should set data-current on the last breadcrumb', async () => {
    const { getByRole } = await render(<Primary />)

    await expect
      .element(getByRole('listitem').last())
      .toHaveAttribute('data-current', 'true')
  })
})

const colorOf = (cssColor: string) => {
  const probe = document.createElement('span')
  probe.style.color = cssColor
  document.body.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

describe('given the current breadcrumb', async () => {
  it('should be shown as regular primary text, since the current page is still useful information', async () => {
    const { getByRole } = await render(<Primary />)

    const current = getByRole('listitem').last().getByRole('link')
    await expect.element(current).toHaveAttribute('aria-current', 'page')

    const style = getComputedStyle(current.element())
    expect(style.color).toBe(colorOf('var(--midas-text-primary)'))
    expect(style.textDecorationLine).toBe('none')
    expect(style.fontWeight).toBe('400')
    expect(style.cursor).toBe('default')
  })
})

describe('given the separators between breadcrumbs', async () => {
  it('should use the secondary text color and small spacing', async () => {
    const { container } = await render(<Primary />)

    const separator = container.querySelector(
      `.${styles.separator}`,
    ) as HTMLElement
    const style = getComputedStyle(separator)
    expect(style.color).toBe(colorOf('var(--midas-text-secondary)'))
    expect(style.paddingInline).toBe('8px')
  })
})

describe('given a disabled Breadcrumbs', async () => {
  it('should show the current page as plain text and the separators in the disabled text color', async () => {
    const { getByRole, container } = await render(<Disabled />)

    const current = getByRole('listitem').last().getByRole('link')
    const style = getComputedStyle(current.element())
    expect(style.color).toBe(colorOf('var(--midas-text-disabled)'))
    expect(style.textDecorationLine).toBe('none')

    const separator = container.querySelector(
      `.${styles.separator}`,
    ) as HTMLElement
    expect(getComputedStyle(separator).color).toBe(
      colorOf('var(--midas-text-disabled)'),
    )
  })
})

describe('given a Breadcrumbs with collapseOverflow and five items', async () => {
  it('should show only the first and last breadcrumbs and an overflow menu trigger', async () => {
    const { getByRole } = await render(<FiveItems />)

    await expect.poll(() => getByRole('listitem').all()).toHaveLength(3)
    await expect.element(getByRole('link', { name: 'Start' })).toBeVisible()
    await expect.element(getByRole('link', { name: 'Ansök' })).toBeVisible()
    await expect
      .element(getByRole('link', { name: 'Arbete' }))
      .not.toBeInTheDocument()
  })

  it('should list the collapsed breadcrumbs in the menu', async () => {
    const { getByRole } = await render(<FiveItems />)

    await getByRole('button', { name: 'More breadcrumbs' }).click()

    await expect.poll(() => getByRole('menuitem').all()).toHaveLength(3)
    await expect
      .element(getByRole('menuitem', { name: 'Arbete' }))
      .toBeVisible()
  })

  it('should keep the last breadcrumb as current', async () => {
    const { getByRole } = await render(<FiveItems />)

    await expect
      .element(getByRole('listitem').last())
      .toHaveAttribute('data-current', 'true')
  })
})

describe('given a Breadcrumbs with collapseOverflow and four items', async () => {
  it('should render every breadcrumb', async () => {
    const { getByRole } = await render(
      <div style={{ width: '1200px' }}>
        <FourItems />
      </div>,
    )

    await expect.poll(() => getByRole('listitem').all()).toHaveLength(4)
    await expect
      .element(getByRole('button', { name: 'More breadcrumbs' }))
      .not.toBeInTheDocument()
  })
})

describe('given a Breadcrumbs with custom overflow menu items', async () => {
  it('should render the collapsed breadcrumbs with renderOverflowItem', async () => {
    const { getByRole } = await render(
      <FiveItems
        renderOverflowItem={item => (
          <MenuItem
            id={item.title}
            href={item.href}
          >
            {item.title}
          </MenuItem>
        )}
      />,
    )

    await expect.poll(() => getByRole('listitem').all()).toHaveLength(3)
    await getByRole('button', { name: 'More breadcrumbs' }).click()

    await expect.poll(() => getByRole('menuitem').all()).toHaveLength(3)
    await expect
      .element(getByRole('menuitem', { name: 'Anställd' }))
      .toBeVisible()
  })
})

describe('given a Breadcrumb with an href', async () => {
  it('should render its children as a link', async () => {
    const { getByRole } = await render(<FiveItems collapseOverflow={false} />)

    await expect
      .element(getByRole('link', { name: 'Arbete' }))
      .toHaveAttribute('href', '#')
  })
})

describe('given a Breadcrumbs with collapseOverflow that does not fit on one line', async () => {
  it('should collapse, and expand again when there is room', async () => {
    const { getByRole, getByTestId } = await render(
      <div
        data-testid='wrapper'
        style={{ width: '200px' }}
      >
        <FourItems />
      </div>,
    )

    await expect.poll(() => getByRole('listitem').all()).toHaveLength(3)
    await expect
      .element(getByRole('button', { name: 'More breadcrumbs' }))
      .toBeVisible()

    getByTestId('wrapper').element().setAttribute('style', 'width: 1200px')

    await expect.poll(() => getByRole('listitem').all()).toHaveLength(4)
    await expect
      .element(getByRole('button', { name: 'More breadcrumbs' }))
      .not.toBeInTheDocument()

    getByTestId('wrapper').element().setAttribute('style', 'width: 200px')

    await expect.poll(() => getByRole('listitem').all()).toHaveLength(3)
  })

  it('should expand again inside a flex row', async () => {
    const { getByRole, getByTestId } = await render(
      <div
        data-testid='wrapper'
        style={{ display: 'flex', width: '200px' }}
      >
        <FourItems />
        <button>Sibling</button>
      </div>,
    )

    await expect.poll(() => getByRole('listitem').all()).toHaveLength(3)

    getByTestId('wrapper')
      .element()
      .setAttribute('style', 'display: flex; width: 1200px')

    await expect.poll(() => getByRole('listitem').all()).toHaveLength(4)
  })

  it('should not collapse without collapseOverflow', async () => {
    const { getByRole } = await render(
      <div style={{ width: '200px' }}>
        <FourItems collapseOverflow={false} />
      </div>,
    )

    await expect.poll(() => getByRole('listitem').all()).toHaveLength(4)
  })
})
