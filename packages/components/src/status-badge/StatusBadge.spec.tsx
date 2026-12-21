import * as React from 'react'
import { describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import { page } from 'vitest/browser'
import { render } from '../../test-utils'
import * as stories from './StatusBadge.stories'
import { StatusBadge } from './StatusBadge'
import styles from './StatusBadge.module.css'

const { Primary } = composeStories(stories)

describe('given a StatusBadge', async () => {
  it('should show its status as text', async () => {
    await render(<Primary />)

    await expect.element(page.getByText('In progress')).toBeVisible()
  })

  it('should preserve its classNames when being passed new ones', async () => {
    await render(<Primary className='test' />)

    const badge = page.getByText('In progress')
    await expect.element(badge).toHaveClass('test')
    await expect.element(badge).toHaveClass(styles.statusBadge)
  })
})

describe('given a StatusBadge with a type', async () => {
  it('should look different from a neutral one', async () => {
    await render(
      <>
        <StatusBadge>Neutral</StatusBadge>
        <StatusBadge type='success'>Done</StatusBadge>
      </>,
    )

    const neutral = getComputedStyle(page.getByText('Neutral').element())
    const success = getComputedStyle(page.getByText('Done').element())

    expect(success.borderColor).not.toBe(neutral.borderColor)
  })
})

describe('given a StatusBadge with a ref', async () => {
  it('should forward the ref to the span', async () => {
    const ref = React.createRef<HTMLSpanElement>()
    await render(<StatusBadge ref={ref}>Done</StatusBadge>)

    expect(ref.current).toBe(page.getByText('Done').element())
  })
})
