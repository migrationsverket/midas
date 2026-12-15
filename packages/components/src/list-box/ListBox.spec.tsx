import { describe, expect, it } from 'vitest'
import { server, userEvent } from 'vitest/browser'
import { composeStories } from '@storybook/react-vite'
import * as stories from './ListBox.stories'
import { render } from '../../test-utils'
import { I18nProvider } from '../aria'
import { ListBox } from './ListBox'
import { ListBoxLoadMoreItem } from './ListBoxLoadMoreItem'

const { SelectionModeSingle, NotVirtualized, TextSlots } =
  composeStories(stories)

describe('given a ListBoxItem in a ListBox with selectionMode="single"', async () => {
  it('should change cursor on hover', async () => {
    const { getByRole } = await render(<SelectionModeSingle />)
    const firstOption = getByRole('option').first()
    await firstOption.hover()
    await expect.element(firstOption).toHaveStyle({ cursor: 'pointer' })
  })

  // Firefox's WebDriver dispatches a click's events in one task, so React
  // never renders the pressed state between pointerdown and pointerup
  it.skipIf(server.provider === 'webdriverio' && server.browser === 'firefox')(
    'should set data-pressed on the item while being pressed',
    async () => {
      const { getByRole } = await render(<SelectionModeSingle />)
      const firstOption = getByRole('option').first()
      const el = firstOption.element()

      let pressedAtSomePoint = false
      const observer = new MutationObserver(() => {
        if (el.hasAttribute('data-pressed')) pressedAtSomePoint = true
      })
      observer.observe(el, {
        attributes: true,
        attributeFilter: ['data-pressed'],
      })

      await firstOption.click()
      observer.disconnect()

      expect(pressedAtSomePoint).toBe(true)
    },
  )
})

describe('given a ListBox with virtualized (default)', async () => {
  it('should render items through the Virtualizer', async () => {
    const { container } = await render(<SelectionModeSingle />)
    expect(
      container.querySelector('[style*="contain: size layout style"]'),
    ).toBeTruthy()
  })
})

describe('given a Swedish locale', async () => {
  it('renders the load-more item with Swedish text', async () => {
    const { container } = await render(
      <I18nProvider locale='sv'>
        <ListBox
          aria-label='fruit'
          virtualized={false}
        >
          <ListBoxLoadMoreItem isLoading />
        </ListBox>
      </I18nProvider>,
    )

    expect(container.innerHTML).toContain('Laddar...')
  })
})

describe('given a ListBox with virtualized={false}', async () => {
  it('should render all items in a section without the Virtualizer', async () => {
    const { container, getByText } = await render(<NotVirtualized />)

    await expect.element(getByText('Item 1')).toBeInTheDocument()
    await expect.element(getByText('Item 2')).toBeInTheDocument()
    expect(
      container.querySelector('[style*="contain: size layout style"]'),
    ).toBeFalsy()
  })
})

describe('given a ListBox with label and description text slots', async () => {
  it('should label and describe the options by the slots', async () => {
    const { getByRole } = await render(<TextSlots />)
    const apple = getByRole('option', { name: 'Äpple' })

    await expect.element(apple).toHaveAccessibleDescription('Sött och krispigt')
  })

  it('should use the label as the textValue, for typeahead', async () => {
    const { getByRole } = await render(<TextSlots />)

    await userEvent.tab()
    await userEvent.keyboard('c')

    await expect
      .element(getByRole('option', { name: 'Citron' }))
      .toHaveAttribute('data-focused')
  })

  it('should style the description smaller than the label', async () => {
    const { getByText } = await render(<TextSlots />)
    const label = getComputedStyle(getByText('Äpple').element())
    const description = getComputedStyle(
      getByText('Sött och krispigt').element(),
    )

    expect(parseFloat(description.fontSize)).toBeLessThan(
      parseFloat(label.fontSize),
    )
    expect(description.marginBottom).toBe('0px')
  })

  it('should show a disabled label in the disabled color', async () => {
    const { getByText, getByRole } = await render(<TextSlots />)

    expect(getComputedStyle(getByText('Durian').element()).color).toBe(
      getComputedStyle(getByRole('option', { name: 'Durian' }).element()).color,
    )
  })
})
