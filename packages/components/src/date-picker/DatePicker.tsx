'use client'

import * as React from 'react'
import {
  DatePicker as AriaDatePicker,
  type DatePickerProps as AriaDatePickerProps,
  type DateValue,
  type ValidationResult,
} from 'react-aria-components'
import { clsx } from 'clsx'
import { DatePickerInputField } from './DatePickerInputField'
import { DatePickerPopover } from './DatePickerPopover'
import { Calendar } from '../calendar'
import { DateInput, DateSegment } from '../date-field'
import { FieldError } from '../field-error'
import { InfoPopoverProps, Label } from '../label'
import { Text } from '../text'
import styles from './DatePicker.module.css'
import { Size } from '../common/types'
import { LabelWrapper } from '../label/LabelWrapper'

export interface DatePickerProps<
  T extends DateValue,
> extends AriaDatePickerProps<T> {
  description?: string
  errorMessage?: string | ((validation: ValidationResult) => string)
  /**
   * The position of the error message
   * @default 'top'
   */
  errorPosition?: 'top' | 'bottom'
  label?: string
  /** Component size (large: height 48px, medium: height 40px)
   *  @default 'large'
   * */
  size?: Size
  /** An assistive text that helps the user understand the field better. Will be hidden in a popover with an info icon button. */
  popover?: InfoPopoverProps
  /** Show a clear button to remove the selected date
   * @default false
   */
  isClearable?: boolean
}

export const DatePicker = React.forwardRef(
  <T extends DateValue>(
    {
      className,
      description,
      errorMessage,
      errorPosition = 'top',
      label,
      popover,
      isClearable = false,
      isReadOnly,
      isDisabled,
      size,
      ...rest
    }: DatePickerProps<T>,
    ref: React.ForwardedRef<HTMLDivElement>,
  ) => {
    return (
      <AriaDatePicker
        className={clsx(styles.datePicker, className)}
        isReadOnly={isReadOnly}
        isDisabled={isDisabled}
        ref={ref}
        {...rest}
      >
        <LabelWrapper popover={popover}>
          {label && <Label>{label}</Label>}
        </LabelWrapper>
        {description && <Text slot='description'>{description}</Text>}
        {errorPosition === 'top' && <FieldError>{errorMessage}</FieldError>}
        <DatePickerInputField
          isClearable={isClearable}
          isReadOnly={isReadOnly}
          isDisabled={isDisabled}
          size={size}
          {...rest}
        >
          <DateInput>{segment => <DateSegment segment={segment} />}</DateInput>
        </DatePickerInputField>
        {errorPosition === 'bottom' && <FieldError>{errorMessage}</FieldError>}
        <DatePickerPopover>
          {/* Always six weeks, the most a month can span. Otherwise the popover
           * changes height with the month and React Aria repositions it,
           * flipping it between top and bottom near the edge of the screen. */}
          <Calendar weeksInMonth={6} />
        </DatePickerPopover>
      </AriaDatePicker>
    )
  },
) as <T extends DateValue>(
  props: DatePickerProps<T> & { ref?: React.Ref<HTMLDivElement> },
) => React.ReactElement | null
