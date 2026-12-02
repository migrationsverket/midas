import { describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import * as stories from './Grid.stories'
import { render } from '../../test-utils'
import styles from './Grid.module.css'

const { Primary } = composeStories(stories)

describe('given a contained Grid', async () => {
  it('should use appropriate styles', async () => {
    const { container } = await render(<Primary isContained />)

    await expect
      .element(container.querySelector(`.${styles.container}`) as HTMLElement)
      .toHaveClass(styles.container, styles.contained)
  })
})

describe('given a Grid without margins', async () => {
  it('should use appropriate styles', async () => {
    const { container } = await render(<Primary removeMargins />)

    await expect
      .element(container.querySelector(`.${styles.container}`) as HTMLElement)
      .toHaveClass(styles.container, styles.removeMargins)
  })
})

describe('given a Grid with its own padding and border', async () => {
  it('should stay within its parent', async () => {
    const { container } = await render(
      <div style={{ width: '300px' }}>
        <Primary style={{ border: '1px solid', padding: '1rem' }} />
      </div>,
    )
    const grid = container.querySelector(`.${styles.container}`) as HTMLElement

    expect(grid.getBoundingClientRect().width).toBe(300)
  })
})
