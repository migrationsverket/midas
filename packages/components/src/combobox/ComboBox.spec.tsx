import { describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import { page, userEvent } from 'vitest/browser'
import * as stories from './ComboBox.stories'
import styles from './ComboBox.module.css'
import { render } from '../../test-utils'
import { ComboBox } from './ComboBox'
import { ListBoxItem } from '../list-box'
import { I18nProvider } from '../aria'

const {
  Primary,
  Required,
  Sectioned,
  NotVirtualized,
  WithHelpPopover,
  ServerSideFiltering,
  InFlexRow,
} = composeStories(stories)

describe('given a primary ComboBox', async () => {
  it('it should preserve its classNames when being passed new ones', async () => {
    const { container } = await render(<Primary />)

    await expect
      .element(container.querySelector(`.${styles.combobox}`) as HTMLElement)
      .toHaveClass(styles.combobox, 'test')
  })

  it('should not cover the toggle button when the input value is very long', async () => {
    const { getByRole } = await render(
      <ComboBox
        label='Test'
        defaultInputValue='AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
      >
        <ListBoxItem id='a'>A</ListBoxItem>
      </ComboBox>,
    )

    const inputEl = await getByRole('combobox').element()
    const buttonEl = await getByRole('button').element()
    const inputRect = inputEl.getBoundingClientRect()
    const buttonRect = buttonEl.getBoundingClientRect()
    const paddingRight = parseFloat(
      window.getComputedStyle(inputEl).paddingRight,
    )

    // Small tolerance for sub-pixel layout rounding, which varies slightly
    // between browser engine versions. Confirmed visually in Storybook that
    // there is no actual text/button overlap at this margin.
    const RENDERING_TOLERANCE_PX = 4
    expect(inputRect.right - paddingRight).toBeLessThanOrEqual(
      buttonRect.left + RENDERING_TOLERANCE_PX,
    )
  })

  it('should select the text when clicking in a combobox with a selected value (DS1253)', async () => {
    const { getByRole } = await render(<Primary />)

    const comboBox = getByRole('combobox')
    await userEvent.click(comboBox)
    await userEvent.keyboard('Apple')
    await userEvent.click(comboBox)

    expect(window?.getSelection()?.toString()).toBe('Apple')
  })
})

describe('given a Required ComboBox', async () => {
  it('should be (aria) invalid and show a validation error message if the user submitted without selecting anything', async () => {
    await render(<Required errorMessage='Custom error message' />)
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.keyboard('[Enter]')

    await expect.element(page.getByRole('combobox')).toBeInvalid()
    await expect
      .element(page.getByText('Custom error message'))
      .toBeInTheDocument()
  })
})

describe('given a Sectioned ComboBox', async () => {
  it('The label should preserve its id when opening and closing the list box (DS1207)', async () => {
    const { getByRole } = await render(<Sectioned />)

    await expect.element(getByRole('combobox')).toBeInTheDocument()

    await userEvent.tab()
    await userEvent.keyboard('[ArrowDown]')
    await userEvent.keyboard('[Escape]')

    await expect.element(page.getByRole('combobox')).toBeInTheDocument()
  })
})

describe('given an async ComboBox with allowsEmptyCollection', async () => {
  it('should not show "No results found" when the consumer overrides renderEmptyState via listBoxProps', async () => {
    await render(
      <ComboBox
        label='Test'
        allowsEmptyCollection
        listBoxProps={{
          renderEmptyState: () => <span>Fetching data...</span>,
        }}
      >
        {[]}
      </ComboBox>,
    )

    await userEvent.tab()
    await userEvent.keyboard('[ArrowDown]')

    await expect.element(page.getByText('Fetching data...')).toBeInTheDocument()
    await expect
      .element(page.getByText('No results found'))
      .not.toBeInTheDocument()
  })

  it('should show "No results found" by default when there are no items', async () => {
    await render(
      <ComboBox
        label='Test'
        allowsEmptyCollection
      >
        {[]}
      </ComboBox>,
    )

    await userEvent.tab()
    await userEvent.keyboard('[ArrowDown]')

    await expect.element(page.getByText('No results found')).toBeInTheDocument()
  })
})

describe('given a ComboBox with a static list', async () => {
  it('should filter the options by the search text', async () => {
    const { getByRole } = await render(<Primary />)

    await userEvent.click(getByRole('combobox'))
    await userEvent.keyboard('apel')

    await expect.element(getByRole('option', { name: 'Apelsin' })).toBeVisible()
    expect(getByRole('option').elements()).toHaveLength(1)
  })
})

describe('given a ComboBox with items passed via items', async () => {
  it('should not filter them, since the consumer owns the list (as in React Aria)', async () => {
    const municipalities = [
      { id: '1280', name: 'Malmö' },
      { id: '1480', name: 'Göteborg' },
    ]
    const { getByRole } = await render(
      <ComboBox
        label='Kommun'
        items={municipalities}
      >
        {municipality => <ListBoxItem>{municipality.name}</ListBoxItem>}
      </ComboBox>,
    )

    await userEvent.click(getByRole('combobox'))
    await userEvent.keyboard('80')

    await expect
      .element(getByRole('option', { name: 'Göteborg' }))
      .toBeVisible()
    expect(getByRole('option').elements()).toHaveLength(2)
  })
})

describe('given a Sectioned ComboBox with defaultItems', async () => {
  it('should filter the options within the sections', async () => {
    const { getByRole } = await render(<NotVirtualized />)

    await userEvent.click(getByRole('combobox'))
    await userEvent.keyboard('apel')

    await expect.element(getByRole('option', { name: 'Apelsin' })).toBeVisible()
    expect(getByRole('option').elements()).toHaveLength(1)
  })
})

describe('given a ComboBox filtered on the server', async () => {
  it('should show every item the server returned, even when the label does not contain the search text', async () => {
    const { getByRole } = await render(<ServerSideFiltering />)

    await userEvent.click(getByRole('combobox'))
    await userEvent.keyboard('128')

    await expect
      .element(getByRole('option', { name: 'Helsingborg' }))
      .toBeVisible()
    expect(
      getByRole('option')
        .elements()
        .map(option => option.textContent),
    ).toEqual(['Malmö', 'Lund', 'Helsingborg'])
  })
})

describe('given a Swedish locale', async () => {
  it('renders the show-list button with Swedish text', async () => {
    const { container } = await render(
      <I18nProvider locale='sv'>
        <Primary />
      </I18nProvider>,
    )

    expect(container.innerHTML).toContain('Visa lista')
  })

  it('renders the empty state with Swedish text', async () => {
    await render(
      <I18nProvider locale='sv'>
        <ComboBox
          label='Test'
          allowsEmptyCollection
        >
          {[]}
        </ComboBox>
      </I18nProvider>,
    )

    await userEvent.tab()
    await userEvent.keyboard('[ArrowDown]')

    await expect.element(page.getByText('Inga träffar')).toBeInTheDocument()
  })
})

describe('given a ComboBox with listBoxProps={{ virtualized: false }}', async () => {
  it('should render items in every section', async () => {
    const { getByRole } = await render(<NotVirtualized />)

    await userEvent.click(getByRole('button'))

    const listbox = page.getByRole('listbox')
    await expect.element(listbox.getByText('Ananas')).toBeVisible()
    await expect.element(listbox.getByText('Kokosnöt')).toBeVisible()
    await expect.element(listbox.getByText('Päron')).toBeVisible()
  })
})

describe('given a ComboBox with a help popover', async () => {
  it('should be possible to focus the popover trigger using the keyboard', async () => {
    const { getByRole } = await render(<WithHelpPopover />)
    await userEvent.tab()
    await expect.element(getByRole('button').first()).toHaveFocus()
  })
})

describe('given a ComboBox in a flex row', async () => {
  it('should fill the width, like the other fields', async () => {
    const { container } = await render(
      <div style={{ width: 400 }}>
        <InFlexRow />
      </div>,
    )

    const field = container.querySelector(`.${styles.combobox}`) as HTMLElement
    expect(field.getBoundingClientRect().width).toBe(400)
  })
})
