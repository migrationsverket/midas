import {
  Tag as AriaTag,
  TagProps as AriaTagProps,
  composeRenderProps,
} from 'react-aria-components'
import { X } from 'lucide-react'
import { Button } from '../button'
import clsx from '../utils/clsx'
import styles from './Tag.module.css'

export interface TagProps extends AriaTagProps {
  /**
   * Sets the background and border color of the tag
   *
   * `blue`, `green`, `yellow`, `lagoonblue`, `purple`, `orange` and `red` are
   * deprecated since v17.42.0 and removed in v18. Use `sky`, `mint`, `cream`,
   * `lagoon`, `lavender`, `peach` and `pippin` instead.
   */
  color?:
    | 'sky'
    | 'mint'
    | 'cream'
    | 'teal'
    | 'lagoon'
    | 'lavender'
    | 'peach'
    | 'pippin'
    | 'blue'
    | 'green'
    | 'lagoonblue'
    | 'orange'
    | 'purple'
    | 'red'
    | 'yellow'
  /**
   * Add a button for dismissing the tab
   */
  isDismissable?: boolean
}

const deprecatedColors: Partial<
  Record<NonNullable<TagProps['color']>, string>
> = {
  blue: 'sky',
  green: 'mint',
  yellow: 'cream',
  lagoonblue: 'lagoon',
  purple: 'lavender',
  orange: 'peach',
  red: 'pippin',
}

const warnedColors = new Set<string>()

export const Tag = ({
  className,
  color,
  isDismissable,
  ...props
}: TagProps) => {
  const replacementColor = color && deprecatedColors[color]
  if (
    replacementColor &&
    process.env.NODE_ENV === 'development' &&
    !warnedColors.has(color)
  ) {
    warnedColors.add(color)
    console.warn(
      `Tag color '${color}' is deprecated since v17.42.0 and removed in v18, use '${replacementColor}' instead.`,
    )
  }

  return (
    <AriaTag
      className={clsx(
        styles.tag,
        isDismissable && styles.dismissable,
        color && styles[color],
        className,
      )}
      {...props}
      textValue={
        props.textValue ||
        (typeof props.children === 'string' ? props.children : undefined)
      }
    >
      {composeRenderProps(props.children, children => (
        <>
          <div className={styles.tagText}>{children}</div>
          {isDismissable && (
            <Button
              variant='icon'
              size='medium'
              className={styles.button}
              slot='remove'
            >
              <X size={20} />
            </Button>
          )}
        </>
      ))}
    </AriaTag>
  )
}
