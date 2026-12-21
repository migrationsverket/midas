import { describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import { page, userEvent } from 'vitest/browser'
import * as stories from './DatePicker.stories'
import styles from './DatePicker.module.css'
import { render } from '../../test-utils'
import { I18nProvider } from '../aria'
import { parseDate } from '@internationalized/date'
import { DatePicker } from './DatePicker'

const {
  Required,
  CustomValiation,
  ControlledState,
  WithHelpPopover,
  WithClearButton,
  InFlexRow,
} = composeStories(stories)

describe('given a required DatePicker', async () => {
  it('should show an error message if submitted empty', async () => {
    const { getByText } = await render(<Required />)

    await page.getByRole('button', { name: 'Submit' }).click()

    await expect
      .element(getByText(Required.args.errorMessage as string))
      .toBeInTheDocument()
  })
})

describe('given a DatePicker with Custom Validation', async () => {
  /**
   * This test is made to create an invalid DatePicker
   * the current year is not allowed the "user" selects todays date and submits the form
   */
  it('should show a custom error message if invalid', async () => {
    const { getByText } = await render(<CustomValiation />)

    await page.getByRole('button', { name: /^Open calendar/ }).click()
    await expect.element(page.getByRole('grid')).toBeVisible()
    await userEvent.keyboard('[Enter]')
    await page.getByRole('button', { name: 'Submit' }).click()

    await expect
      .element(getByText('Var god välj ett annat år'))
      .toBeInTheDocument()
  })
})

describe('given a Contolled DatePicker', async () => {
  it('the calendar should not be contained by the datepicker div', async () => {
    await render(<ControlledState />)

    await page.getByRole('button', { name: /^Open calendar/ }).click()
    await expect.element(page.getByRole('application')).toBeVisible()
  })
})

describe('given a Swedish locale', async () => {
  it('renders the open-calendar and clear buttons with Swedish text', async () => {
    const { container } = await render(
      <I18nProvider locale='sv'>
        <WithClearButton />
      </I18nProvider>,
    )

    expect(container.innerHTML).toContain('Öppna kalender')
    expect(container.innerHTML).toContain('Rensa datum')
  })
})

describe('given a DatePicker with help popover', async () => {
  it('should open only the help popover when clicked', async () => {
    const { getByRole } = await render(<WithHelpPopover />)

    await getByRole('button').first().click()
    await expect.element(page.getByRole('application')).not.toBeInTheDocument()
  })
})

describe('given a DatePicker in a flex row', async () => {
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

const openAndPageThroughMonths = async (spaceAbove: string) => {
  await render(
    <I18nProvider locale='en-US'>
      <div style={{ height: '100vh', overflow: 'auto' }}>
        <div style={{ height: spaceAbove }} />
        <DatePicker
          label='Date'
          defaultValue={parseDate('2026-02-10')}
        />
        <div style={{ height: '100vh' }} />
      </div>
    </I18nProvider>,
  )

  await page.getByRole('button', { name: /^Open calendar/ }).click()
  await expect.element(page.getByRole('grid')).toBeVisible()
  const calendar = page.getByRole('application').element()
  const popover = calendar.closest('[data-placement]') as HTMLElement
  const field = page.getByRole('group').element()

  const snapshot = () => ({
    placement: popover.dataset.placement,
    popover: popover.getBoundingClientRect().toJSON(),
    calendar: calendar.getBoundingClientRect(),
    field: field.getBoundingClientRect(),
  })

  const months = [snapshot()]
  // In en-US, February 2026 spans 4 weeks, March 5 and May 6
  for (const month of ['March 2026', 'April 2026', 'May 2026']) {
    await userEvent.keyboard('[PageDown]')
    await expect
      .element(page.getByRole('heading', { name: month }))
      .toBeVisible()
    months.push(snapshot())
  }
  return months
}

describe('given a DatePicker with room below for five weeks but not six', async () => {
  it('keeps the popover in place when changing month', async () => {
    const [first, ...rest] = await openAndPageThroughMonths(
      'calc(100vh - 420px)',
    )

    for (const month of rest) {
      expect(month.placement).toBe(first.placement)
      expect(month.popover).toEqual(first.popover)
    }
  })
})

describe('given a DatePicker that opens below', async () => {
  it('fits the calendar to the month, right below the field', async () => {
    const months = await openAndPageThroughMonths('100px')

    expect(months[0].placement).toBe('bottom')
    expect(months[0].calendar.height).toBeLessThan(months[3].calendar.height)
    for (const month of months) {
      expect(month.placement).toBe('bottom')
      expect(month.calendar.top - month.field.bottom).toBe(
        months[0].calendar.top - months[0].field.bottom,
      )
    }
  })
})

describe('given a DatePicker that opens above', async () => {
  it('fits the calendar to the month, right above the field', async () => {
    const months = await openAndPageThroughMonths('calc(100vh - 150px)')

    expect(months[0].placement).toBe('top')
    expect(months[0].calendar.height).toBeLessThan(months[3].calendar.height)
    for (const month of months) {
      expect(month.placement).toBe('top')
      expect(month.field.top - month.calendar.bottom).toBe(
        months[0].field.top - months[0].calendar.bottom,
      )
    }
  })
})
