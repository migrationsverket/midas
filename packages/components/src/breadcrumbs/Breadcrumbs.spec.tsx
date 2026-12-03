import { describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import { render } from '../../test-utils'
import * as stories from './Breadcrumbs.stories'
import styles from './Breadcrumbs.module.css'

const { Primary, Disabled } = composeStories(stories)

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
