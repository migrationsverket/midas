import { beforeEach, describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import { page, userEvent } from 'vitest/browser'
import * as stories from './DateRangePicker.stories'
import styles from './DatePicker.module.css'
import { render } from '../../test-utils'
import { parseDate } from '@internationalized/date'
import { I18nProvider } from '../aria'
import { DateRangePicker } from './DateRangePicker'

const { WithClearButton, InFlexRow } = composeStories(stories)

describe('given a clearable DateRangePicker ', async () => {
  beforeEach(async () => {
    await render(<WithClearButton />)
  })
  it('should be clearable using the mouse', async () => {
    await page.getByRole('button').first().click()

    const monthSelector = page
      .getByRole('group')
      .getByRole('spinbutton')
      .first()

    await expect.element(monthSelector).toHaveFocus()
    await expect.element(monthSelector).toHaveTextContent('mm')
  })

  it('should be clearable using the keyboard', async () => {
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.tab()
    await userEvent.keyboard('[Enter]')

    const monthSelector = page
      .getByRole('group')
      .getByRole('spinbutton')
      .first()

    await expect.element(monthSelector).toHaveFocus()
    await expect.element(monthSelector).toHaveTextContent('mm')
  })
})

describe('given a DateRangePicker in a flex row', async () => {
  it('should fill the width, like the other fields', async () => {
    const { container } = await render(
      <div style={{ width: 400 }}>
        <InFlexRow />
      </div>,
    )

    const field = container.querySelector(
      `.${styles.datePicker}`,
    ) as HTMLElement
    expect(field.getBoundingClientRect().width).toBe(400)
  })
})

describe('given a DateRangePicker in a month spanning four weeks', async () => {
  it('shows six weeks in the calendar', async () => {
    await render(
      <I18nProvider locale='en-US'>
        <DateRangePicker
          label='Dates'
          defaultValue={{
            start: parseDate('2026-02-10'),
            end: parseDate('2026-02-12'),
          }}
        />
      </I18nProvider>,
    )

    await page.getByRole('button', { name: /^Open calendar/ }).click()
    const grid = page.getByRole('grid')
    await expect.element(grid).toBeVisible()
    expect(grid.element().querySelectorAll('tbody tr')).toHaveLength(6)
  })
})
