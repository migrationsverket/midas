import { describe, it, expect } from 'vitest'
import styles from './Switch.module.css'
import { render } from '../../test-utils'
import { composeStories } from '@storybook/react-vite'
import * as stories from './Switch.stories'
import { fireEvent } from '@testing-library/react'
import { page } from 'vitest/browser'

const {
  Primary,
  Large,
  Checked,
  UnChecked,
  DisabledChecked,
  DisabledUnchecked,
} = composeStories(stories)

describe('given a primary Switch', async () => {
  it('should render with class medium as default', async () => {
    const { container } = await render(<Primary />)

    await expect
      .element(container.querySelector(`.${styles.track}`) as HTMLElement)
      .toHaveClass(styles.medium)
  })
})

describe('given a Switch with size large', async () => {
  it('should render with class large', async () => {
    const { container } = await render(<Large />)

    await expect
      .element(container.querySelector(`.${styles.track}`) as HTMLElement)
      .toHaveClass(styles.large)
  })
})

describe('given a primary Switch found by role', async () => {
  it('should be checked on click with Testing Library', async () => {
    const { getByRole } = await render(<Primary />)

    const SwitchContainer = getByRole('switch')

    fireEvent.click(SwitchContainer.element())
    expect(SwitchContainer).toBeChecked()
  })

  it('should be checked when clicked in a real browser', async () => {
    const { getByRole } = await render(<Primary />)
    const SwitchContainer = getByRole('switch')

    await SwitchContainer.click({ force: true })
    await expect.element(SwitchContainer).toBeChecked()
  })
})

describe('given a Checked Switch', async () => {
  it('should render with data-attribute selected when found by role', async () => {
    const { getByRole } = await render(<Checked />)
    const SwitchContainer = getByRole('switch')

    await expect.element(SwitchContainer).toBeChecked()
  })
})

describe('given a UnChecked Switch', async () => {
  it('should render unchecked', async () => {
    const { container } = await render(<UnChecked />)

    await expect
      .element(
        container.querySelector(`.${styles.SwitchButton}`) as HTMLElement,
      )
      .not.toHaveAttribute('data-selected')
  })
})

describe('given a Unchecked Switch found by role', async () => {
  it('should not render with data-attribute selected', async () => {
    const { getByRole } = await render(<UnChecked />)
    const SwitchContainer = getByRole('switch')

    await expect.element(SwitchContainer).not.toBeChecked()
  })
})

describe('given a Primary Switch with a test id', () => {
  it('should put the test id on the label', async () => {
    const { getByTestId } = await render(
      <Primary data-testid='switch'>Accept</Primary>,
    )

    expect(getByTestId('switch').element().tagName).toBe('LABEL')
  })

  it('should be checked when its test id is clicked', async () => {
    const { getByTestId, getByRole } = await render(
      <Primary data-testid='switch'>Accept</Primary>,
    )

    await getByTestId('switch').click()

    await expect.element(getByRole('switch')).toBeChecked()
  })
})

describe('given a Primary Switch', async () => {
  it('should set data-hovered on the wrapper when hovered', async () => {
    const { container } = await render(<Primary />)
    const wrapper = page.elementLocator(
      container.querySelector(`.${styles.SwitchButton}`) as Element,
    )
    await wrapper.hover()
    await expect.element(wrapper).toHaveAttribute('data-hovered')
  })
})

describe('given a DisabledChecked Switch', async () => {
  it('should be rendered as disabled', async () => {
    const { container } = await render(<DisabledChecked />)

    await expect
      .element(
        container.querySelector(`.${styles.SwitchButton}`) as HTMLElement,
      )
      .toHaveAttribute('data-disabled')

    await expect
      .element(
        container.querySelector(`.${styles.SwitchButton}`) as HTMLElement,
      )
      .toHaveAttribute('data-selected')
  })
})

describe('given a DisabledUnchecked Switch', async () => {
  it('should be disabled', async () => {
    const { container } = await render(<DisabledUnchecked />)
    await expect
      .element(
        container.querySelector(`.${styles.SwitchButton}`) as HTMLElement,
      )
      .toHaveAttribute('data-disabled')
  })
})
