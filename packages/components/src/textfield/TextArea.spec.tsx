import { describe, expect, it, beforeEach, vi, afterEach } from 'vitest'
import { composeStories } from '@storybook/react-vite'
import { page, userEvent } from 'vitest/browser'
import * as stories from './TextArea.stories'
import styles from './TextField.module.css'
import { render } from '../../test-utils'

const { Primary, Required, CustomValidation, MaxLength, ShowCounter, Rows } =
  composeStories(stories)

const stringOfLength = (length: number) => new Array(length + 1).join('x')
const handleBlur = vi.fn()
const handleFocus = vi.fn()

describe('given a Primary TextArea', async () => {
  beforeEach(async () => {
    await render(
      <Primary
        className='test-class'
        onBlur={handleBlur}
        onFocus={handleFocus}
      />,
    )
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  it('should call event handlers once', async () => {
    await userEvent.tab()
    await userEvent.tab()

    expect(handleFocus).toHaveBeenCalledOnce()
    expect(handleBlur).toHaveBeenCalledOnce()
  })

  it('should preserve its classNames when being passed new ones', async () => {
    await expect
      .element(page.getByRole('textbox'))
      .toHaveClass(styles.textArea, 'test-class')
  })

  it('should only be resizable vertically, or grow with the text on touch screens', async () => {
    const touch = window.matchMedia('(pointer: coarse)').matches
    await expect
      .element(page.getByRole('textbox'))
      .toHaveStyle({ resize: touch ? 'none' : 'vertical' })
  })
})

describe('given a required TextArea', async () => {
  it('should give a validation error if the user entered no text', async () => {
    const { getByText } = await render(<Required />)

    await userEvent.tab()
    await userEvent.tab()
    await userEvent.keyboard('[Enter]')

    await expect
      .element(getByText(Required.args.errorMessage as string))
      .toBeInTheDocument()
  })
})

describe('given a TextArea with custom validation', async () => {
  it('should give a validation error if the user entered an unpermitted text', async () => {
    const { getByText } = await render(<CustomValidation />)

    await userEvent.tab()
    await userEvent.keyboard('abc')
    await userEvent.tab()
    await userEvent.keyboard('[Enter]')

    await expect
      .element(getByText('Only numbers are allowed'))
      .toBeInTheDocument()
  })
})

describe('given a TextArea with maxLength defined', async () => {
  it('should not be possible to exceed the maxLength property', async () => {
    const { getByRole } = await render(<MaxLength />)
    const maxLength = MaxLength.args.maxLength as number
    const randomString = stringOfLength(maxLength + 1)

    await userEvent.tab()
    await userEvent.keyboard(randomString)

    expect(
      (getByRole('textbox').element() as HTMLTextAreaElement).value.length,
    ).toBe(maxLength)
  })
})

describe('given a TextArea with showCounter', async () => {
  it('should show the correct count for its initial value', async () => {
    const { getByText } = await render(<ShowCounter />)

    await expect
      .element(getByText('I love apples'.length.toString()))
      .toBeInTheDocument()
  })

  describe('using defaultValue', async () => {
    it('should show the correct count for its initial value', async () => {
      const { getByText } = await render(
        <ShowCounter
          value={undefined}
          defaultValue='HEJ'
        />,
      )

      await expect
        .element(getByText('HEJ'.length.toString()))
        .toBeInTheDocument()
    })
  })
})

describe('given a TextArea with rows', () => {
  it('should pass rows on as the minimum height for touch screens', async () => {
    const { getByRole } = await render(<Rows />)

    expect(
      getByRole('textbox')
        .element()
        .style.getPropertyValue('--midas-textarea-rows'),
    ).toBe('5')
  })
})

// The touch styles need field-sizing, so these only run with a coarse pointer
// in a browser that supports it, like the mobile-chrome profile
const growsOnTouch =
  window.matchMedia('(pointer: coarse)').matches &&
  CSS.supports('field-sizing', 'content')

describe('given a TextArea on a touch screen', () => {
  const height = (element: Element) => element.getBoundingClientRect().height
  const lines = (count: number) => new Array(count).fill('rad').join('\n')

  it.runIf(growsOnTouch)(
    'should grow past many rows with the text',
    async () => {
      const { getByRole } = await render(<Rows rows={15} />)
      const textbox = getByRole('textbox')
      const before = height(textbox.element())

      await textbox.fill(lines(30))

      await expect.poll(() => height(textbox.element())).toBeGreaterThan(before)
    },
  )

  it.runIf(growsOnTouch)(
    'should keep a height set by the consumer',
    async () => {
      const style = document.createElement('style')
      style.textContent = '.consumer-height { height: 30rem }'
      document.head.append(style)
      const rem = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      )

      const { getByRole } = await render(
        <Primary className='consumer-height' />,
      )

      expect(height(getByRole('textbox').element())).toBe(30 * rem)
      style.remove()
    },
  )
})
