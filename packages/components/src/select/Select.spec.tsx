import { describe, expect, it, vi, afterEach } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import * as stories from './Select.stories'
import { options } from '@midas-ds/test-utils'
import { page, userEvent } from 'vitest/browser'
import { render } from '../../test-utils'
import { I18nProvider } from '../aria'
import { Select } from './Select'
import { ListBoxItem } from '../list-box'
import { TextField } from '../textfield'
import { Text } from '../text'
import styles from './Select.module.css'

const {
  Primary,
  DefaultValue,
  AllKeysSelected,
  WithTags,
  SelectAllEnabled,
  SelectAllEnabledWithSections,
  SelectAllEnabledWithPreselectedDisabledItem,
  DynamicSections,
  NotVirtualized,
  RequiredSingleSelect,
  RequiredMultipleSelectAll,
  RequiredMultipleWithTags,
  RequiredMultipleWithClearAll,
  DS872,
  WithHelpPopover,
  TextSlots,
} = composeStories(stories)

const handleSubmit = vi.fn()

describe('given a primary Select', async () => {
  it('should be possible to select an item using the keyboard', async () => {
    const { getByTestId, getByText } = await render(<Primary />)

    await userEvent.tab()
    await userEvent.keyboard('[Space]')
    await userEvent.keyboard('[Space]')

    const selectedValue = options[0].name as string

    await expect
      .element(
        getByTestId('hidden-select-container').getByText(selectedValue, {
          exact: true,
        }),
      )
      .toBeInTheDocument()

    await expect.element(getByText(selectedValue).first()).toBeVisible()
  })

  it('should set data-hovered on the trigger when hovered', async () => {
    const { getByRole } = await render(<Primary />)
    const trigger = getByRole('button').first()
    await trigger.hover()
    await expect.element(trigger).toHaveAttribute('data-hovered')
  })
})

describe('given a Select with a default value', async () => {
  it('should display and reflect the pre-selected value', async () => {
    const { getByTestId } = await render(<DefaultValue />)

    const value = ['Ananas', 'Kiwi']

    value.forEach(async name => {
      await expect
        .element(
          getByTestId('hidden-select-container').getByText(name, {
            exact: true,
          }),
        )
        .toBeInTheDocument()
    })

    await expect.element(page.getByText('2 selected')).toBeVisible()
  })
})

describe('given a Select with all keys selected as default', async () => {
  it('should display and reflect the pre-selected values', async () => {
    const { getByTestId } = await render(<AllKeysSelected />)

    const visibleValue = page.getByText('38 selected')

    options.forEach(async ({ name }) => {
      await expect
        .element(
          getByTestId('hidden-select-container').getByText(name, {
            exact: true,
          }),
        )
        .toBeInTheDocument()
    })

    await expect.element(visibleValue).toBeVisible()
  })

  it('should set data-hovered on the clear button when hovered', async () => {
    const { getByRole } = await render(<AllKeysSelected />)
    const clearButton = getByRole('button').nth(1)
    await clearButton.hover()
    await expect.element(clearButton).toHaveAttribute('data-hovered')
  })
})

describe('given a Select with showTags', async () => {
  it('should display and reflect the pre-selected values', async () => {
    const { getByTestId } = await render(<WithTags />)

    const visibleValue = page.getByText('2 selected')
    const value = ['Ananas', 'Kiwi']

    value.forEach(async name => {
      await expect
        .element(
          getByTestId('hidden-select-container').getByText(name, {
            exact: true,
          }),
        )
        .toBeInTheDocument()
    })

    await expect.element(visibleValue).toBeVisible()
    await expect
      .element(
        getByTestId('hidden-select-container').getByText('Ananas', {
          exact: true,
        }),
      )
      .toBeVisible()
    await expect.element(page.getByRole('grid').getByText('Kiwi')).toBeVisible()
  })
})

describe('given a Select with select all enabled', async () => {
  it('should be possible to select all items', async () => {
    const { getByTestId } = await render(<SelectAllEnabled />)

    await userEvent.tab()
    await userEvent.keyboard('[Space]')
    await userEvent.tab({ shift: true })
    await userEvent.keyboard('[Space]')
    await userEvent.keyboard('[Escape]')

    const visibleValue = page.getByText(`${options.length} selected`)

    options.forEach(
      async ({ name }) =>
        await expect
          .element(
            getByTestId('hidden-select-container').getByText(name, {
              exact: true,
            }),
          )
          .toBeInTheDocument(),
    )

    await expect.element(visibleValue).toBeVisible()
  })

  it('should not style the select all checkbox as a card on a small screen', async () => {
    const { getByRole, getByText } = await render(<SelectAllEnabled />)
    await getByRole('button').first().click()
    const selectAll = getByText('Select all').element() as HTMLElement

    expect(getComputedStyle(selectAll).borderTopStyle).toBe('none')
  })

  it('should set data-hovered on the select all checkbox when hovered', async () => {
    const { getByRole, getByText } = await render(<SelectAllEnabled />)
    await getByRole('button').first().click()
    const selectAllLabel = getByText('Select all')
    await selectAllLabel.hover()
    await expect.element(selectAllLabel).toHaveAttribute('data-hovered')
  })

  it('should only select real, selectable items — not section headers or disabled items', async () => {
    const { getByRole, getByText } = await render(
      <SelectAllEnabledWithSections />,
    )
    await getByRole('button').first().click()
    await getByText('Select all').click()
    await userEvent.keyboard('[Escape]')

    // Apple, Cabbage, Broccoli — Banana is disabled and the two ListBoxSection
    // nodes aren't selectable items, so none of those should count.
    await expect.element(page.getByText('3 selected')).toBeVisible()
  })

  it('should preserve a pre-selected disabled item through select-all and clear-all', async () => {
    const { getByRole, getByText } = await render(
      <SelectAllEnabledWithPreselectedDisabledItem />,
    )
    await getByRole('button').first().click()

    // Banana starts pre-selected and disabled — select-all should add the
    // three enabled items without dropping it.
    await getByText('Select all').click()
    await userEvent.keyboard('[Escape]')
    await expect.element(page.getByText('4 selected')).toBeVisible()

    // Clear-all can't touch Banana either — it has no way to have been
    // deselected by the user, so it should still be selected afterwards.
    await getByRole('button').first().click()
    await getByText('Select all').click()
    await userEvent.keyboard('[Escape]')
    await expect.element(page.getByText('Banana').first()).toBeVisible()
  })
})

describe('given a sectioned Select ', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(vi.fn())

  afterEach(async () => {
    vi.resetAllMocks()
  })

  it('It should not warn about missing aria labels when toggling the select open state', async () => {
    await render(<DynamicSections />)

    await userEvent.tab()
    await userEvent.keyboard('[Space]')
    await userEvent.keyboard('[Space]')

    expect(warn).toHaveBeenCalledTimes(0)
  })
})

describe('given a Select with listBoxProps={{ virtualized: false }}', async () => {
  it('should render items in every section', async () => {
    const { getByRole } = await render(<NotVirtualized />)

    await userEvent.tab()
    await userEvent.keyboard('[Space]')

    const listbox = page.getByRole('listbox')
    await expect.element(listbox.getByText('Apple')).toBeVisible()
    await expect.element(listbox.getByText('Banana')).toBeVisible()
    await expect.element(listbox.getByText('Cabbage')).toBeVisible()
    await expect.element(listbox.getByText('Broccoli')).toBeVisible()

    expect(getByRole('listbox').element().innerHTML).not.toContain(
      'contain: size layout style',
    )
  })
})

describe('given a required multiple Select with selectAll', async () => {
  it('should clear invalid state when selectAll is clicked after a failed form submission', async () => {
    const { getByRole } = await render(<RequiredMultipleSelectAll />)

    // Submit with empty selection to trigger required validation
    await userEvent.click(getByRole('button', { name: 'submit' }))

    // Trigger should now be invalid
    await expect
      .element(getByRole('button', { name: /Label$/ }))
      .toHaveAttribute('data-invalid')

    // Open the dropdown and click Select all
    await userEvent.click(getByRole('button', { name: /Label$/ }))
    await userEvent.click(
      page.getByRole('dialog', { name: 'Label' }).getByText('Select all'),
    )
    await userEvent.keyboard('[Escape]')

    // Trigger should no longer be invalid
    await expect
      .element(getByRole('button', { name: /Label$/ }))
      .not.toHaveAttribute('data-invalid')
  })
})

describe('given a required single Select ', async () => {
  afterEach(() => {
    vi.resetAllMocks()
  })

  it('should give a validation error if the user submitted without selecting an option', async () => {
    await render(<RequiredSingleSelect />)

    await userEvent.tab()
    await userEvent.tab()
    await userEvent.keyboard('[Enter]')

    expect(handleSubmit).not.toHaveBeenCalled()
  })
})

describe('given a DS872 ', async () => {
  it('should be possible to select an item with an ID greater than 9', async () => {
    const { getByTestId } = await render(<DS872 />)

    await userEvent.tab()
    await userEvent.keyboard('[Space]')
    await userEvent.keyboard('[Space]')

    await expect
      .element(
        getByTestId('hidden-select-container').getByText('tolv', {
          exact: true,
        }),
      )
      .toBeInTheDocument()
  })
})

describe('given a required multiple Select with tags (DS-1817)', async () => {
  it('should show invalid state when all tags are removed via dismiss buttons', async () => {
    const { getByRole } = await render(<RequiredMultipleWithTags />)

    const tagGrid = page.getByRole('grid')
    await expect.element(tagGrid).toBeVisible()

    const count = (await tagGrid.getByRole('button').elements()).length

    for (let i = 0; i < count; i++) {
      await userEvent.click(tagGrid.getByRole('button').first())
    }

    await expect
      .element(getByRole('button', { name: /Label$/ }))
      .toHaveAttribute('data-invalid')
  })

  it('should show invalid state when all items are cleared via the clear-all button', async () => {
    const { getByRole } = await render(<RequiredMultipleWithClearAll />)

    await userEvent.click(getByRole('button', { name: 'Clear all' }))

    await expect
      .element(getByRole('button', { name: /Label$/ }))
      .toHaveAttribute('data-invalid')
  })
})

describe('given a Swedish locale', async () => {
  it('renders the clear-all button and selected count with Swedish text', async () => {
    const { container } = await render(
      <I18nProvider locale='sv'>
        <AllKeysSelected />
      </I18nProvider>,
    )

    expect(container.innerHTML).toContain('Rensa alla')
    expect(container.innerHTML).toContain('valda')
  })

  it('renders the select-all checkbox with Swedish text', async () => {
    const { getByRole, container } = await render(
      <I18nProvider locale='sv'>
        <SelectAllEnabled />
      </I18nProvider>,
    )

    await getByRole('button').first().click()

    expect(container.innerHTML).toContain('Välj alla')
  })

  it('renders the selected-tags group with Swedish text', async () => {
    const { container } = await render(
      <I18nProvider locale='sv'>
        <WithTags />
      </I18nProvider>,
    )

    expect(container.innerHTML).toContain('Valda objekt')
  })
})

describe('given a Select with a help popover', async () => {
  it('should be possible to open the popover', async () => {
    const { getByRole, getByText } = await render(<WithHelpPopover />)

    await getByRole('button').first().click()

    await expect
      .element(
        getByText(
          'An assistive text that helps the user understand the field better.',
        ),
      )
      .toBeVisible()
  })
})

describe('given a short selected value in a narrow Select', async () => {
  it('should show the whole value when it fits next to the chevron', async () => {
    const { getByRole } = await render(
      <div style={{ width: 130 }}>
        <Select
          label='Label'
          defaultValue='apelsin'
        >
          <ListBoxItem id='apelsin'>Apelsin</ListBoxItem>
        </Select>
      </div>,
    )

    const value = getByRole('button')
      .first()
      .getByText('Apelsin')
      .element() as HTMLElement
    expect(value.scrollWidth).toBeLessThanOrEqual(value.clientWidth)
  })
})

describe('given a long selected value in a narrow Select', async () => {
  it('should cut off the value and keep the chevron inside the trigger', async () => {
    const { getByRole } = await render(
      <div style={{ width: 200 }}>
        <Select
          label='Label'
          defaultValue='long'
        >
          <ListBoxItem id='long'>
            Ett mycket långt alternativ som inte får plats i fältet
          </ListBoxItem>
        </Select>
      </div>,
    )

    const trigger = getByRole('button').first().element() as HTMLElement
    const value = getByRole('button')
      .first()
      .getByText(/Ett mycket långt/)
      .element() as HTMLElement
    const chevron = trigger.querySelector('svg') as SVGElement
    expect(value.scrollWidth).toBeGreaterThan(value.clientWidth)
    expect(chevron.getBoundingClientRect().right).toBeLessThanOrEqual(
      trigger.getBoundingClientRect().right,
    )
  })
})

describe('given a Select next to a TextField in rows that size to their content', async () => {
  it('should be as wide as the TextField, like the other fields', async () => {
    const { getByTestId } = await render(
      <div style={{ width: 400 }}>
        <div
          style={{ display: 'flex' }}
          data-testid='select-row'
        >
          <Select
            label='Select'
            defaultValue='mango'
          >
            <ListBoxItem id='mango'>Mango</ListBoxItem>
          </Select>
        </div>
        <div
          style={{ display: 'flex' }}
          data-testid='textfield-row'
        >
          <TextField label='TextField' />
        </div>
      </div>,
    )

    const select = getByTestId('select-row')
      .element()
      .querySelector(`.${styles.select}`) as HTMLElement
    const textField = getByTestId('textfield-row').element()
      .firstElementChild as HTMLElement
    expect(select.getBoundingClientRect().width).toBe(
      textField.getBoundingClientRect().width,
    )
  })
})

describe('given a Select with label and description text slots', async () => {
  it('should only show the label of the selected option in the trigger', async () => {
    const { getByRole } = await render(<TextSlots />)

    await userEvent.click(getByRole('button'))
    await userEvent.click(getByRole('option', { name: 'Citron' }))

    await expect.element(getByRole('button')).toHaveTextContent('Citron')
    await expect
      .element(getByRole('button'))
      .not.toHaveTextContent('Surt och saftigt')
  })
})

describe('given a multiple Select with the text slots in a fragment', async () => {
  it('should show the label in the tag', async () => {
    const { getByRole } = await render(
      <Select
        label='Frukt'
        selectionMode='multiple'
        showTags
        defaultValue={['apple']}
      >
        <ListBoxItem id='apple'>
          <>
            <Text slot='label'>Äpple</Text>
            <Text slot='description'>Sött och krispigt</Text>
          </>
        </ListBoxItem>
      </Select>,
    )

    await expect.element(getByRole('row', { name: 'Äpple' })).toBeVisible()
  })
})
