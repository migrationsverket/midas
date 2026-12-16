import {
  ListBoxItem as AriaListBoxItem,
  composeRenderProps,
  type ListBoxItemProps,
} from 'react-aria-components'
import clsx from '../utils/clsx'
import { getTextValue } from '../utils/getTextValue'
import styles from './ListBox.module.css'

export type { ListBoxItemProps }

/**
 * An option in a ListBox, Select or ComboBox.
 *
 * Use `<Text slot='label'>` and `<Text slot='description'>` as children to
 * add a description below the label. The label's text is used as the
 * `textValue` unless one is passed.
 */
export const ListBoxItem = <T extends object>({
  children,
  className,
  textValue,
  ...rest
}: ListBoxItemProps<T>) => (
  <AriaListBoxItem
    className={clsx(styles.listBoxItem, className)}
    textValue={textValue || getTextValue(children)}
    {...rest}
  >
    {composeRenderProps(children, children => (
      <div className={styles.textContent}>{children}</div>
    ))}
  </AriaListBoxItem>
)

ListBoxItem.displayName = 'ListBoxItem'
