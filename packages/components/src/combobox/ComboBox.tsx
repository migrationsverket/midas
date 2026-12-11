'use client'
import styles from './ComboBox.module.css'
import { type ReactNode, type PointerEventHandler, useRef } from 'react'
import type {
  ComboBoxProps as AriaComboBoxProps,
  ValidationResult,
} from 'react-aria-components'
import { Button, Group, ComboBox as AriaComboBox } from 'react-aria-components'
import { ChevronDown } from 'lucide-react'
import clsx from '../utils/clsx'
import { InfoPopoverProps, Label } from '../label'
import { Text } from '../text'
import { FieldError } from '../field-error'
import { Size } from '../common/types'
import { ListBox, ListBoxPopover, ListBoxProps } from '../list-box'
import { LabelWrapper } from '../label/LabelWrapper'
import { useLocalizedStringFormatter } from '../utils/intl'
import messages from './intl/translations.json'
import { ListBoxEmptyState } from '../list-box/list-box-empty-state/ListBoxEmptyState'
import { ComboBoxTags } from './ComboBoxTags'
import { ComboBoxInput } from './ComboBoxInput'
import type { SelectionMode } from '../common/types'

export interface ComboBoxProps<
  T extends object,
  M extends SelectionMode = 'single',
> extends Omit<AriaComboBoxProps<T, M>, 'children'> {
  label?: string
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  /** The options in the list, when the consumer controls them, for example
   * after filtering on a server. They are not filtered by the search text. Use
   * `defaultItems` for a static list that should be filtered */
  items?: Iterable<T>
  children: ReactNode | ((item: T) => ReactNode)
  placeholder?: string
  /**
   * The position of the error message
   * @default 'top'
   */
  errorPosition?: 'top' | 'bottom'
  /** Component size (large: height 48px, medium: height 40px)
   *  @default 'large'
   * */
  size?: Size
  popover?: InfoPopoverProps
  listBoxProps?: ListBoxProps<T>
}

export function ComboBox<T extends object, M extends SelectionMode = 'single'>({
  label,
  description,
  errorMessage,
  children,
  items,
  className,
  errorPosition = 'top',
  size = 'large',
  popover,
  listBoxProps,
  ...props
}: ComboBoxProps<T, M>) {
  const inputRef = useRef<HTMLInputElement>(null)
  const strings = useLocalizedStringFormatter(messages)

  const handleFieldPointerUp: PointerEventHandler<HTMLDivElement> = event => {
    const target = event.target as HTMLElement

    if (target.closest('[role="grid"]') || target.closest('button')) {
      return
    }

    inputRef.current?.focus()
    inputRef.current?.select()
  }

  return (
    <AriaComboBox
      className={clsx(styles.combobox, className)}
      items={items}
      {...props}
      data-readonly={props.isReadOnly || undefined}
    >
      <LabelWrapper popover={popover}>
        {label && <Label>{label}</Label>}
      </LabelWrapper>
      {description && <Text slot='description'>{description}</Text>}
      {errorPosition === 'top' && (
        <FieldError data-testid='fieldError'>{errorMessage}</FieldError>
      )}
      <Group
        className={clsx(styles.wrap, { [styles.medium]: size === 'medium' })}
        isReadOnly={props.isReadOnly}
        onPointerUp={handleFieldPointerUp}
      >
        <div
          className={clsx(styles.fieldContent, {
            [styles.medium]: size === 'medium',
            [styles.disabled]: props.isDisabled,
            [styles.multi]: props.selectionMode === 'multiple',
          })}
        >
          <ComboBoxTags
            selectionMode={props.selectionMode}
            isDisabled={props.isDisabled}
            isReadOnly={props.isReadOnly}
            inputRef={inputRef}
          />
          <ComboBoxInput
            className={clsx(styles.inputField, {
              [styles.medium]: size === 'medium',
              [styles.multi]: props.selectionMode === 'multiple',
            })}
            data-readonly={props.isReadOnly || undefined}
            ref={inputRef}
          />
        </div>
        <Button
          className={clsx(styles.button, {
            [styles.medium]: size === 'medium',
          })}
          aria-label={strings.format('showList')}
        >
          <div
            className={styles.icon}
            aria-hidden='true'
          >
            <ChevronDown
              size={20}
              aria-hidden
            />
          </div>
        </Button>
      </Group>
      {errorPosition === 'bottom' && (
        <FieldError data-testid='fieldError'>{errorMessage}</FieldError>
      )}
      <ListBoxPopover offset={4}>
        <ListBox
          renderEmptyState={() => (
            <ListBoxEmptyState>
              {strings.format('noResultsFound')}
            </ListBoxEmptyState>
          )}
          {...listBoxProps}
        >
          {children}
        </ListBox>
      </ListBoxPopover>
    </AriaComboBox>
  )
}
