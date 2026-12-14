'use client'

import {
  SearchField as AriaSearchField,
  SearchFieldProps as AriaSearchFieldProps,
  Input as AriaInput,
  FormContext,
  useSlottedContext,
} from 'react-aria-components'
import { Search, X } from 'lucide-react'
import TextFieldStyles from '../textfield/TextField.module.css'
import { Button } from '../button'
import styles from './SearchField.module.css'
import clsx from '../utils/clsx'
import { Size } from '../common/types'
import { FieldError } from '../field-error'
import { Text } from '../text'
import { InfoPopoverProps, Label } from '../label'
import { LabelWrapper } from '../label/LabelWrapper'

export interface SearchFieldProps extends Omit<
  AriaSearchFieldProps,
  'children'
> {
  /** Placeholder text */
  placeholder: string
  /** Specify label displayed above the SearchField */
  label?: string
  /** Specify description displayed below the label */
  description?: string
  popover?: InfoPopoverProps
  /**
   * A custom error message if using the isInvalid prop.
   */
  errorMessage?: string
  /**
   * The position of the error message
   * @default 'top'
   */
  errorPosition?: 'top' | 'bottom'
  /** Component size (large: height 48px, medium: height 40px)
   *  @default 'large'
   * */
  size?: Size
}

/** What a `validate` function returns for an invalid value */
type ValidationError = string | string[]

function isValidationError(
  error: ValidationError | true | null | undefined,
): error is ValidationError {
  return !!(error as ValidationError)?.length
}

export const SearchField = ({
  errorPosition = 'top',
  size = 'large',
  className,
  errorMessage,
  placeholder,
  label,
  description,
  popover,
  validationBehavior,
  inputMode = 'search',
  ...props
}: SearchFieldProps) => {
  const formProps = useSlottedContext(FormContext)
  const resolvedValidationBehavior =
    validationBehavior ?? formProps?.validationBehavior ?? 'aria'

  const handleSubmit = (value: string) => {
    if (!value || props.isInvalid) return
    if (props.validate && isValidationError(props.validate(value))) return
    props.onSubmit?.(value)
  }

  return (
    <AriaSearchField
      {...props}
      inputMode={inputMode}
      onSubmit={handleSubmit}
      aria-label={label ? props['aria-label'] : (props['aria-label'] ?? placeholder)}
      className={clsx(styles.container, className)}
      validationBehavior={resolvedValidationBehavior}
    >
      {({ state }) => (
        <>
          <LabelWrapper popover={popover}>
            {label && <Label>{label}</Label>}
          </LabelWrapper>
          {description && <Text slot='description'>{description}</Text>}
          {errorPosition === 'top' && (
            <FieldError>
              {({ validationErrors }) =>
                errorMessage ?? validationErrors.join(' ')
              }
            </FieldError>
          )}
          <div className={styles.inner}>
            <div
              className={clsx(styles.inputContainer, {
                [styles.medium]: size === 'medium',
              })}
            >
              <Search
                size={20}
                className={styles.icon}
              />
              <AriaInput
                placeholder={placeholder}
                className={clsx(TextFieldStyles.input, styles.input, {
                  [styles.medium]: size === 'medium',
                })}
                onKeyDown={!props.onSubmit ? e => {
                  // React Aria calls preventDefault on Enter inside SearchField,
                  // blocking native form submission. When no onSubmit is provided
                  // the component should behave like a plain input — restore the
                  // expected behaviour by submitting the parent form directly.
                  if (e.key === 'Enter' && state.value && !props.isInvalid) {
                    ;(e.currentTarget as HTMLInputElement).form?.requestSubmit()
                  }
                } : undefined}
              />
              {state.value.length > 0 && (
                <Button
                  variant='icon'
                  size={size}
                  className={clsx(styles.clear, {
                    [styles.medium]: size === 'medium',
                  })}
                >
                  <X
                    size={20}
                    aria-hidden
                  />
                </Button>
              )}
            </div>
          </div>
          {errorPosition === 'bottom' && (
            <FieldError>
              {({ validationErrors }) =>
                errorMessage ?? validationErrors.join(' ')
              }
            </FieldError>
          )}
        </>
      )}
    </AriaSearchField>
  )
}
