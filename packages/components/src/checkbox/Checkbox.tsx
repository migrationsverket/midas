import { forwardRef } from 'react'
import {
  type CheckboxFieldProps as AriaCheckboxFieldProps,
  type ValidationResult,
} from 'react-aria-components'
import { Minus, Check } from 'lucide-react'
import { variables } from '@midas-ds/theme'
import { FieldError } from '../field-error'
import { Text } from '../text'
import styles from './Checkbox.module.css'
import { CheckboxField } from './CheckboxField'
import { CheckboxButton } from './CheckboxButton'
import { splitDataAttributes } from '../utils/splitDataAttributes'
import clsx from '../utils/clsx'

export interface CheckboxProps extends AriaCheckboxFieldProps {
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  /**
   * The position of the error message
   * @default 'top'
   */
  errorPosition?: 'top' | 'bottom'
  /**
   * On small screens (479px and below) a contained checkbox is drawn as a card
   * with a border and the full width, and the whole card is clickable. When
   * not set, checkboxes in a `CheckboxGroup` are contained and a standalone
   * checkbox is not.
   *
   * Future flag: a standalone checkbox becomes contained by default in a
   * future major. Set `isContained={false}` where there's no room for a card,
   * such as in tables and lists
   */
  isContained?: boolean
}

export const Checkbox = forwardRef<HTMLLabelElement, CheckboxProps>(
  (
    {
      className,
      description,
      errorMessage,
      errorPosition = 'top',
      isContained,
      children,
      ...fieldProps
    },
    ref,
  ) => {
    // On the label, not the field wrapper, so clicking the test id checks it
    const [dataAttributes, props] = splitDataAttributes(fieldProps)
    return (
      <CheckboxField {...props}>
        {description && <Text slot='description'>{description}</Text>}
        {errorPosition === 'top' && <FieldError>{errorMessage}</FieldError>}
        <CheckboxButton
          {...dataAttributes}
          ref={ref}
          className={clsx(
            isContained === true && styles.contained,
            isContained === false && styles.uncontained,
            className,
          )}
        >
          {({ isIndeterminate }) => (
            <>
              <div className={styles.indicator}>
                {isIndeterminate ? (
                  <Minus
                    size={14}
                    color={variables.iconOnColor}
                  />
                ) : (
                  <Check
                    size={14}
                    color={variables.iconOnColor}
                  />
                )}
              </div>
              {children}
            </>
          )}
        </CheckboxButton>
        {errorPosition === 'bottom' && <FieldError>{errorMessage}</FieldError>}
      </CheckboxField>
    )
  },
)

Checkbox.displayName = 'Checkbox'
