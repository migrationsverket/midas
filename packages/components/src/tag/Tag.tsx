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
  /**
   * The remove button is shown when the TagGroup has an `onRemove`, as in
   * React Aria, so this prop no longer does anything.
   * @deprecated since v18.1.0 Add `onRemove` to the `TagGroup` instead.
   */
  isDismissable?: boolean
}

export const Tag = ({
  className,
  color,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isDismissable,
  ...props
}: TagProps) => {
  return (
    <AriaTag
      className={clsx(styles.tag, color && styles[color], className)}
      {...props}
      textValue={
        props.textValue ||
        (typeof props.children === 'string' ? props.children : undefined)
      }
    >
      {composeRenderProps(props.children, (children, { allowsRemoving }) => (
        <>
          <div className={styles.tagText}>{children}</div>
          {allowsRemoving && (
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
