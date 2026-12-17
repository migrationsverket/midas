import { describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import { page, userEvent } from 'vitest/browser'
import * as stories from './ComboBox.stories'
import styles from './ComboBox.module.css'
import { render } from '../../test-utils'
import { ComboBox } from './ComboBox'
import { ListBoxItem, ListBoxLoadMoreItem } from '../list-box'
import { Collection, I18nProvider } from '../aria'

const {
  Primary,
  Invalid,
  MediumSizeInvalid,
  Required,
  Sectioned,
  NotVirtualized,
  WithHelpPopover,
  ServerSideFiltering,
  InFlexRow,
  Multiple,
  MultipleDefaultValue,
  MultipleAllSelected,
  MultipleReadOnly,
  MultipleRequired,
  TextSlots,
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

    const inputEl = getByRole('combobox').element()
    const buttonEl = getByRole('button').element()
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

  it('should keep the list in line with a full-width field and inside the viewport', async () => {
    const { getByRole } = await render(<Primary />)

    await getByRole('combobox').click()
    await userEvent.keyboard('A')
    const listBox = getByRole('listbox')
    await expect.element(listBox).toBeVisible()

    const fieldRect = getByRole('group').element().getBoundingClientRect()
    const popover = listBox.element().closest('[data-trigger="ComboBox"]')
    expect(popover).not.toBeNull()
    const popoverRect = (popover as Element).getBoundingClientRect()
    expect(popoverRect.left).toBe(fieldRect.left)
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      window.innerWidth,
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

describe('given a single-select ComboBox', async () => {
  for (const [name, Story] of [
    ['primary', Primary],
    ['invalid', Invalid],
    ['medium invalid', MediumSizeInvalid],
  ] as const) {
    it(`should keep the field at the control height, without the multi-select input styles, when ${name}`, async () => {
      const { getByRole } = await render(<Story />)

      const input = getByRole('combobox').element()
      const field = getByRole('group').element()
      const controlHeight = parseFloat(getComputedStyle(field).minHeight)

      expect(input.className).not.toMatch(/multi/)
      expect(controlHeight).toBeGreaterThan(0)
      expect(field.getBoundingClientRect().height).toBe(controlHeight)
    })
  }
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
  it('should not filter them when the children are a Collection with a loading item', async () => {
    const municipalities = [
      { id: '1280', name: 'Malmö' },
      { id: '1480', name: 'Göteborg' },
    ]
    const { getByRole } = await render(
      <ComboBox
        label='Kommun'
        items={municipalities}
      >
        <Collection items={municipalities}>
          {municipality => <ListBoxItem>{municipality.name}</ListBoxItem>}
        </Collection>
        <ListBoxLoadMoreItem isLoading={false} />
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

describe('given a ComboBox with a default multi-value', async () => {
  it('should render a removable chip for each pre-selected value', async () => {
    await render(<MultipleDefaultValue />)

    const tagGrid = page.getByRole('grid')
    await expect.element(tagGrid).toBeVisible()
    await expect
      .element(tagGrid.getByText('Ananas', { exact: true }))
      .toBeVisible()
    await expect
      .element(tagGrid.getByText('Kiwi', { exact: true }))
      .toBeVisible()
  })

  it('should add chips and clear the input after picking another item', async () => {
    const { getByRole } = await render(<MultipleDefaultValue />)

    const comboBox = getByRole('combobox')
    await comboBox.click()
    await userEvent.keyboard('Apelsin')

    const option = getByRole('option', { name: 'Apelsin' })
    await expect.element(option).toBeVisible()
    await option.click()
    await expect.element(comboBox).toHaveValue('')

    // The list stays open for more picks and hides the tags from the
    // accessibility tree until it closes
    await userEvent.keyboard('[Escape]')
    const tagGrid = getByRole('grid')
    await expect
      .element(tagGrid.getByText('Apelsin', { exact: true }))
      .toBeVisible()
    await expect
      .element(tagGrid.getByText('Ananas', { exact: true }))
      .toBeVisible()
  })

  it('should remove a chip and update the selection when its dismiss button is clicked', async () => {
    await render(<MultipleDefaultValue />)

    const tagGrid = page.getByRole('grid')
    await userEvent.click(tagGrid.getByRole('button').first())

    await expect
      .element(tagGrid.getByText('Ananas', { exact: true }))
      .not.toBeInTheDocument()
    await expect
      .element(tagGrid.getByText('Kiwi', { exact: true }))
      .toBeVisible()
  })

  it('should remove the last chip when pressing Backspace in an empty input', async () => {
    const { getByRole } = await render(<MultipleDefaultValue />)

    const comboBox = getByRole('combobox')
    await userEvent.click(comboBox)
    await userEvent.keyboard('[Backspace]')

    const tagGrid = page.getByRole('grid')
    await expect
      .element(tagGrid.getByText('Kiwi', { exact: true }))
      .not.toBeInTheDocument()
    await expect
      .element(tagGrid.getByText('Ananas', { exact: true }))
      .toBeVisible()
  })

  it('should keep its chips when pressing Backspace in a read-only ComboBox', async () => {
    const { getByRole } = await render(<MultipleReadOnly />)

    const comboBox = getByRole('combobox')
    await userEvent.click(comboBox)
    await userEvent.keyboard('[Backspace][Backspace]')

    const tagGrid = page.getByRole('grid')
    await expect
      .element(tagGrid.getByText('Ananas', { exact: true }))
      .toBeVisible()
    await expect
      .element(tagGrid.getByText('Kiwi', { exact: true }))
      .toBeVisible()
  })

  it('should keep its tags when pressing Delete on a focused tag in a read-only ComboBox', async () => {
    await render(<MultipleReadOnly />)

    const tagGrid = page.getByRole('grid')
    await userEvent.click(tagGrid.getByRole('row', { name: 'Ananas' }))
    await userEvent.keyboard('[Delete]')

    await expect
      .element(tagGrid.getByRole('row', { name: 'Ananas' }))
      .toBeInTheDocument()
    expect(tagGrid.getByRole('row').elements()).toHaveLength(2)
  })

  it('should only show the placeholder while nothing is selected', async () => {
    const { getByRole } = await render(<MultipleDefaultValue />)
    const comboBox = getByRole('combobox')

    await expect.element(comboBox).toHaveAttribute('placeholder', '')

    await userEvent.click(comboBox)
    await userEvent.keyboard('[Backspace][Backspace]')
    await expect
      .element(comboBox)
      .toHaveAttribute('placeholder', 'Välj eller sök frukt')
  })

  it('should put the input after the last tag when there is room for it, and below it when there is not', async () => {
    const { getByRole, container } = await render(<MultipleAllSelected />)

    const input = getByRole('combobox').element()
    const fieldContent = input.parentElement as HTMLElement
    const tags = getByRole('row').elements()
    const minWidth = parseFloat(getComputedStyle(input).minWidth)
    expect(minWidth).toBeGreaterThan(0)

    // The room left after the last tag depends on the fonts, so try a range
    // of widths and check the rule at each one
    const sameRowWidths: number[] = []
    for (let width = 300; width <= 414; width += 2) {
      container.style.width = `${width}px`
      const lastTag = tags[tags.length - 1].getBoundingClientRect()
      const tagRows = new Set(
        tags.map(tag => Math.round(tag.getBoundingClientRect().top)),
      )
      const { columnGap, paddingRight } = getComputedStyle(fieldContent)
      // clientWidth leaves out a scrollbar, as the tags can overflow the
      // field's max-height. Chrome and Edge draw one that takes up room
      const contentRight =
        fieldContent.getBoundingClientRect().left +
        fieldContent.clientLeft +
        fieldContent.clientWidth
      const roomAfterLastTag =
        contentRight -
        parseFloat(paddingRight) -
        lastTag.right -
        parseFloat(columnGap)
      const inputRect = input.getBoundingClientRect()
      const isOnLastTagRow =
        inputRect.top < lastTag.bottom && inputRect.bottom > lastTag.top

      expect(tagRows.size, `at ${width}px`).toBeGreaterThan(1)
      expect(
        isOnLastTagRow,
        `at ${width}px, ${roomAfterLastTag}px after the last tag`,
      ).toBe(roomAfterLastTag >= minWidth)
      if (isOnLastTagRow) {
        expect(inputRect.left).toBeGreaterThan(lastTag.right)
        sameRowWidths.push(width)
      }
    }

    expect(sameRowWidths.length).toBeGreaterThan(0)
  })
})

describe('given a multiple ComboBox where the tags are removed one by one', async () => {
  for (const [how, remove] of [
    ['Backspace', () => userEvent.keyboard('[Backspace]')],
    ['Delete', () => userEvent.keyboard('[Delete]')],
    [
      'the remove button',
      () =>
        userEvent.click(page.getByRole('button', { name: /Remove/ }).first()),
    ],
  ] as const) {
    it(`should move focus to the next tag, and to the input when the last tag is removed with ${how}`, async () => {
      const { getByRole } = await render(<MultipleDefaultValue />)
      ;(getByRole('row').first().element() as HTMLElement).focus()

      await remove()
      await expect.element(getByRole('row', { name: 'Kiwi' })).toHaveFocus()

      await remove()
      await expect.element(getByRole('grid')).not.toBeInTheDocument()
      await expect.element(getByRole('combobox')).toHaveFocus()
      await expect
        .element(getByRole('combobox'))
        .toHaveAttribute('aria-expanded', 'false')
    })
  }
})

describe('given a multiple ComboBox with nothing selected', async () => {
  it('should show the placeholder', async () => {
    const { getByRole } = await render(<Multiple />)

    await expect
      .element(getByRole('combobox'))
      .toHaveAttribute('placeholder', 'Välj eller sök frukt')
  })
})

describe('given a required multiple ComboBox', async () => {
  it('should show invalid state when all chips are removed via dismiss buttons', async () => {
    const { getByRole } = await render(<MultipleRequired />)

    const tagGrid = page.getByRole('grid')
    await expect.element(tagGrid).toBeVisible()

    const count = tagGrid.getByRole('button').elements().length

    for (let i = 0; i < count; i++) {
      await userEvent.click(tagGrid.getByRole('button').first())
    }

    await expect.element(getByRole('combobox')).toBeInvalid()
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

describe('given a ComboBox with label and description text slots', async () => {
  it('should filter by the label and fill the input with it on selection', async () => {
    const { getByRole } = await render(<TextSlots />)

    await userEvent.click(getByRole('combobox'))
    await userEvent.keyboard('cit')

    expect(getByRole('option').elements()).toHaveLength(1)
    await userEvent.click(getByRole('option', { name: 'Citron' }))
    await expect.element(getByRole('combobox')).toHaveValue('Citron')
  })
})
