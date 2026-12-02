import { describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import { I18nProvider } from '@midas-ds/components'
import * as stories from './Pagination.stories'
import { render } from 'vitest-browser-react'

const { Primary } = composeStories(stories)

describe('given a table with 0 rows', async () => {
  it('both back and forward buttons should be disabled', async () => {
    const { getByLabelText } = await render(<Primary rows={0} />)
    await expect.element(getByLabelText('Next page')).toBeDisabled()
    await expect.element(getByLabelText('Previous page')).toBeDisabled()
  })
})

describe('given a table with 1 row', async () => {
  it('should have only one page', async () => {
    const { getByText } = await render(<Primary rows={1} />)
    await expect.element(getByText('1 - 1 of 1 row')).toBeInTheDocument()
  })
})

describe('given a table with 10 rows', async () => {
  it('should have only one page', async () => {
    const { getByText } = await render(<Primary rows={10} />)
    await expect.element(getByText('1 - 10 of 10 rows')).toBeInTheDocument()
    await expect.element(getByText('of 1 page')).toBeInTheDocument()
  })
})

describe('given a table with 11 rows', async () => {
  it('should have two pages', async () => {
    const { getByText } = await render(<Primary rows={11} />)
    await expect.element(getByText('1 - 10 of 11 rows')).toBeInTheDocument()
    await expect.element(getByText('of 2 pages')).toBeInTheDocument()
  })
})

describe('given a Swedish locale', async () => {
  it('renders the pagination controls with Swedish text', async () => {
    const { getByText, getByLabelText, container } = await render(
      <I18nProvider locale='sv'>
        <Primary rows={11} />
      </I18nProvider>,
    )

    await expect.element(getByLabelText('Nästa sida')).toBeInTheDocument()
    await expect.element(getByLabelText('Föregående sida')).toBeInTheDocument()
    await expect.element(getByText('1 - 10 av 11 rader')).toBeInTheDocument()
    await expect.element(getByText('av 2 sidor')).toBeInTheDocument()
    expect(container.innerHTML).toContain('Rader per sida:')
    expect(container.innerHTML).toContain('Välj sida')
  })
})

describe('given the pagination stylesheet loads before the component stylesheets', async () => {
  // Consuming apps don't guarantee that @midas-ds/table-styles' CSS lands
  // after @midas-ds/components' CSS (CSS chunking, lazy routes, duplicate
  // package copies…). Pagination's overrides must not depend on it.
  const movePaginationStylesFirst = () => {
    const sheet = Array.from(
      document.head.querySelectorAll<HTMLStyleElement>('style'),
    ).find(style =>
      style.dataset['viteDevId']?.endsWith('Pagination.module.css'),
    )
    if (!sheet) throw new Error('Pagination stylesheet not found')
    document.head.prepend(sheet)
  }

  it('lays out the selects in a row', async () => {
    const { getByText } = await render(<Primary rows={11} />)
    movePaginationStylesFirst()

    const label = getByText('Rows per page:').element()
    const select = label.closest('label')?.parentElement as HTMLElement
    expect(getComputedStyle(select).flexDirection).toBe('row')
  })

  it('keeps the separators and the compact font size', async () => {
    const { getByLabelText } = await render(<Primary rows={11} />)
    movePaginationStylesFirst()

    const nextPage = getByLabelText('Next page').element()
    // Button's own border is 1px too, but transparent
    expect(getComputedStyle(nextPage).borderLeftColor).not.toBe(
      'rgba(0, 0, 0, 0)',
    )
    // --midas-typography-font-size-20
    expect(getComputedStyle(nextPage).fontSize).toBe('14px')
  })
})
