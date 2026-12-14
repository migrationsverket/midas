import { describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import { composeStories } from '@storybook/react-vite'
import * as stories from './Tag.stories'
import styles from './Tag.module.css'
import { render } from '../../test-utils'

const { Primary, Dismissable } = composeStories(stories)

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

  describe('removing', () => {
    it('should show a remove button when the TagGroup has onRemove', async () => {
      const { getByRole } = await render(<Dismissable />)
      await expect
        .element(getByRole('button', { name: /Beslut/ }))
        .toBeVisible()
    })

    it('should not show a remove button that does nothing, even with the deprecated isDismissable', async () => {
      const { getByRole } = await render(<Primary isDismissable />)
      await expect.element(getByRole('row')).toBeVisible()
      expect(getByRole('button').elements()).toHaveLength(0)
    })

    it('should remove the tag when its button is pressed and the TagGroup has onRemove', async () => {
      const { getByRole } = await render(<Dismissable />)

      await userEvent.click(getByRole('button', { name: /Beslut/ }))

      await expect
        .element(getByRole('row', { name: 'Beslut' }))
        .not.toBeInTheDocument()
      expect(getByRole('row').elements()).toHaveLength(2)
    })

    it('should remove the focused tag with Backspace', async () => {
      const { getByRole } = await render(<Dismissable />)

      await userEvent.click(getByRole('row', { name: 'Utredning' }))
      await userEvent.keyboard('[Backspace]')

      await expect
        .element(getByRole('row', { name: 'Utredning' }))
        .not.toBeInTheDocument()
    })
  })
})
