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

export const Tag = ({
  className,
  color,
  isDismissable,
  ...props
}: TagProps) => {
  return (
    <AriaTag
      className={clsx(
        styles.tag,
        isDismissable && styles.dismissable,
        {
          [styles.sky]: color === 'sky',
          [styles.blue]: color === 'blue',
          [styles.mint]: color === 'mint',
          [styles.green]: color === 'green',
          [styles.cream]: color === 'cream',
          [styles.yellow]: color === 'yellow',
          [styles.teal]: color === 'teal',
          [styles.lagoon]: color === 'lagoon',
          [styles.lagoonblue]: color === 'lagoonblue',
          [styles.lavender]: color === 'lavender',
          [styles.purple]: color === 'purple',
          [styles.peach]: color === 'peach',
          [styles.orange]: color === 'orange',
          [styles.pippin]: color === 'pippin',
          [styles.red]: color === 'red',
        },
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
