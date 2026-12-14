import { describe, expect, it, vi } from 'vitest'
import { User } from 'lucide-react'
import { page, userEvent } from 'vitest/browser'
import { composeStories } from '@storybook/react-vite'
import * as stories from './Button.stories'
import { render } from '../../test-utils'
import { Button } from './Button'
import { ButtonContext } from '../aria'

const {
  Primary,
  Secondary,
  Unavailable,
  UnavailableWithPopover,
  UnavailableUntilReady,
} = composeStories(stories)

describe('given a basic Button', async () => {
  it('should have focus when clicked', async () => {
    const { getByRole } = await render(<Primary />)

    const button = getByRole('button')
    await button.click()
    await expect.element(button).toBeEnabled()
    await expect.element(button).toHaveFocus()
  })
})

describe('given a disabled primary Button', async () => {
  it('should be disabled', async () => {
    const { getByRole } = await render(<Primary isDisabled />)

    await expect.element(getByRole('button')).toBeDisabled()
  })
})

describe('given a disabled secondary Button', async () => {
  it('should be disabled', async () => {
    const { getByRole } = await render(<Secondary isDisabled />)

    await expect.element(getByRole('button')).toBeDisabled()
  })
})

describe('given a Button inside a ButtonContext provider', async () => {
  it('should receive props from the context', async () => {
    const { getByRole } = await render(
      <ButtonContext.Provider value={{ isPending: true }}>
        <Button>Save</Button>
      </ButtonContext.Provider>,
    )

    await expect
      .element(getByRole('button').getByRole('status'))
      .toBeInTheDocument()
  })

  it('should call onPress from context once', async () => {
    const onPress = vi.fn()
    const { getByRole } = await render(
      <ButtonContext.Provider value={{ onPress }}>
        <Button>Knapp</Button>
      </ButtonContext.Provider>,
    )
    await userEvent.click(getByRole('button'))
    expect(onPress).toHaveBeenCalledTimes(1)
  })
})

describe('given a Button with an icon in a container too narrow for it', async () => {
  it.each([
    ['from the icon prop', <Button icon={User}>Min profil</Button>],
    [
      'passed as a child',
      <Button>
        <User size={20} />
        Min profil
      </Button>,
    ],
  ])('keeps the icon, %s, at its size', async (_, button) => {
    const { container } = await render(
      <div style={{ display: 'flex', width: 80 }}>{button}</div>,
    )
    const icon = container.querySelector('svg')?.getBoundingClientRect()

    expect({ width: icon?.width, height: icon?.height }).toEqual({
      width: 20,
      height: 20,
    })
  })
})

/** Resolves a theme variable the way the browser does, for comparing colors */
const resolveColor = (variable: string) => {
  const probe = document.createElement('span')
  probe.style.color = `var(${variable})`
  document.body.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
  return color
}

describe('given an unavailable Button', async () => {
  it('should stay enabled and focusable, without aria-disabled', async () => {
    const { getByRole } = await render(<Unavailable />)

    const button = getByRole('button')
    await expect.element(button).toBeEnabled()
    await expect.element(button).not.toHaveAttribute('aria-disabled')
    await expect.element(button).toHaveAttribute('data-unavailable')

    await userEvent.tab()
    await expect.element(button).toHaveFocus()
  })

  it('should call onPress', async () => {
    const onPress = vi.fn()
    const { getByRole } = await render(<Unavailable onPress={onPress} />)

    await getByRole('button').click()
    expect(onPress).toHaveBeenCalledOnce()
  })

  it('should use the unavailable text color', async () => {
    const { getByRole } = await render(<Unavailable />)

    await expect
      .element(getByRole('button'))
      .toHaveStyle({ color: resolveColor('--midas-text-unavailable') })
  })

  it('should look disabled when it is also disabled', async () => {
    const { getByRole } = await render(<Unavailable isDisabled />)

    await expect
      .element(getByRole('button'))
      .toHaveStyle({ color: resolveColor('--midas-text-disabled') })
  })

  it('should open the explanation and describe the button with it', async () => {
    const { getByRole } = await render(<UnavailableWithPopover />)

    const button = getByRole('button', { name: 'Flytta ärende' })
    await expect
      .element(button)
      .toHaveAccessibleDescription(
        'Ärendet kan inte flyttas förrän alla handlingar är registrerade',
      )

    await userEvent.click(button)
    // The popover renders in a portal, outside the render container
    await expect
      .element(page.getByRole('dialog').getByText(/Registrera de handlingar/))
      .toBeVisible()
  })
})

describe('given a Button that is unavailable until the user is ready', async () => {
  it('should explain why while unavailable, and act once available', async () => {
    const { getByRole, getByText } = await render(<UnavailableUntilReady />)

    const button = getByRole('button', { name: 'Flytta ärende' })
    await userEvent.click(button)
    await expect
      .element(page.getByRole('dialog', { name: 'Flytta ärende' }))
      .toBeVisible()
    await expect.element(getByRole('status')).toHaveTextContent('')

    await userEvent.keyboard('{Escape}')
    await expect
      .element(page.getByRole('dialog', { name: 'Flytta ärende' }))
      .not.toBeInTheDocument()

    await userEvent.click(getByText('Alla handlingar är registrerade'))
    await expect.element(button).not.toHaveAttribute('data-unavailable')
    await expect.element(button).not.toHaveAttribute('aria-describedby')

    await userEvent.click(button)
    await expect
      .element(getByRole('status'))
      .toHaveTextContent('Ärendet är flyttat')
    await expect
      .element(page.getByText(/Registrera de handlingar som saknas/))
      .not.toBeInTheDocument()
  })
})
