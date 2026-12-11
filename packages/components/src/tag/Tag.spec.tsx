import { describe, expect, it } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import * as stories from './Tag.stories'
import styles from './Tag.module.css'
import { render } from '../../test-utils'

const { Primary } = composeStories(stories)

describe('given a Primary Tag', async () => {
  it('should preserve its classNames when being passed new ones', async () => {
    const { getByRole } = await render(<Primary />)

    await expect
      .element(getByRole('row'))
      .toHaveClass(styles.tag, Primary.args.className as string)
  })

  describe('type/color', () => {
    it('should render if color=somejibberish', async () => {
      // @ts-expect-error intentionally using this value
      const { getByRole } = await render(<Primary color='somejibberish' />)
      await expect.element(getByRole('row')).toBeVisible()
    })

    it('should be mint when using color=mint', async () => {
      const { getByRole } = await render(<Primary color='mint' />)
      await expect.element(getByRole('row')).toHaveClass(styles.mint)
    })

    it('should be sky when using color=sky', async () => {
      const { getByRole } = await render(<Primary color='sky' />)
      await expect.element(getByRole('row')).toHaveClass(styles.sky)
    })

    it('should be cream when using color=cream', async () => {
      const { getByRole } = await render(<Primary color='cream' />)
      await expect.element(getByRole('row')).toHaveClass(styles.cream)
    })

    it('should be pippin when using color=pippin', async () => {
      const { getByRole } = await render(<Primary color='pippin' />)
      await expect.element(getByRole('row')).toHaveClass(styles.pippin)
    })

    it('should be lagoon when using color=lagoon', async () => {
      const { getByRole } = await render(<Primary color='lagoon' />)
      await expect.element(getByRole('row')).toHaveClass(styles.lagoon)
    })

    it('should be peach when using color=peach', async () => {
      const { getByRole } = await render(<Primary color='peach' />)
      await expect.element(getByRole('row')).toHaveClass(styles.peach)
    })

    it('should be lavender when using color=lavender', async () => {
      const { getByRole } = await render(<Primary color='lavender' />)
      await expect.element(getByRole('row')).toHaveClass(styles.lavender)
    })

    it('should be teal when using color=teal', async () => {
      const { getByRole } = await render(<Primary color='teal' />)
      await expect.element(getByRole('row')).toHaveClass(styles.teal)
    })
  })

  describe('isDismissable', () => {
    it('should be dismissable when using isDismissable=true', async () => {
      const { getByRole } = await render(<Primary isDismissable />)
      await expect.element(getByRole('button')).toBeVisible()
    })
  })
})
