'use client'

import { forwardRef } from 'react'
import {
  Button as AriaButton,
  ButtonProps as AriaButtonProps,
  composeRenderProps,
  useContextProps,
} from 'react-aria-components'
import { ButtonContext } from '../aria'
import { LucideIcon } from 'lucide-react'
import clsx from '../utils/clsx'
import { Size } from '../common/types'
import { Spinner } from '../spinner'
import styles from './Button.module.css'

/**
 * Button to perform various actions.
 *
 * @interface ButtonProps
 *
 * @see {@link https://designsystem.migrationsverket.se/components/button}
 */
export interface ButtonProps extends AriaButtonProps {
  /**
   * Primary button is used as a positive action in a flow. Always use one primary button and never a seconday button on it's own. When using just an icon you must pass an aria-label
   *
   * @default 'primary'
   * */
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'icon'
  /**
   * Adds width: 100%; for the button to span entire width of parent
   *
   * @default false
   */
  fullwidth?: boolean
  /** Component size (large: height 48px, medium: height 40px)
   *  @default 'large'
   **/
  size?: Size
  /** Add an icon from lucide-react
   *
   * @see {@link https://lucide.dev/icons/|Lucide}
   */
  icon?: LucideIcon
  /**
   * Adjust icon size
   *  @default 20
   * */
  iconSize?: number
  /**
   * Display the icon on the left or right side of the button text
   * @default 'left'
   */
  iconPlacement?: 'left' | 'right'
  /**
   * Makes the button look unavailable while it stays an ordinary button that
   * can be focused and pressed. Use it when an action is blocked by something
   * else in the app and pressing the button should explain why, for example
   * in a `Popover` with `DialogTrigger`. Point `aria-describedby` to the
   * explanation if it's on the page, so screen readers hear it too.
   * To block the action completely, use `isDisabled` instead
   *
   * @default false
   */
  isUnavailable?: boolean
}

/**
 * @deprecated since v17.0.0 please use `ButtonProps` instead
 */
export type MidasButton = ButtonProps

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => {
    const [mergedProps, mergedRef] = useContextProps(props, ref, ButtonContext)
    const {
      className,
      fullwidth,
      icon: IconComponent,
      iconPlacement,
      iconSize,
      isPending,
      isUnavailable,
      size = 'large',
      variant = 'primary',
      ...rest
    } = mergedProps

    return (
      // Already merged above, clear it so AriaButton doesn't merge it again
      // and call handlers from the context twice
      <ButtonContext.Provider value={null}>
        <AriaButton
          className={clsx(
            styles.button,
            variant === 'primary' && styles.primary,
            variant === 'secondary' && styles.secondary,
            variant === 'tertiary' && styles.tertiary,
            variant === 'danger' && styles.danger,
            variant === 'icon' && styles.iconBtn,
            fullwidth && styles.fullwidth,
            size === 'medium' && styles.medium,
            iconPlacement === 'right' && styles.iconRight,
            className,
          )}
          // Styling only: no aria-disabled, since pressing it does something
          data-unavailable={isUnavailable || undefined}
          ref={mergedRef}
          {...rest}
        >
          {composeRenderProps(mergedProps.children, children => (
            <>
              {IconComponent && !isPending && (
                <IconComponent
                  aria-hidden
                  size={iconSize ?? 20}
                />
              )}
              {isPending && <Spinner small />}
              {children}
            </>
          ))}
        </AriaButton>
      </ButtonContext.Provider>
    )
  },
)

Button.displayName = 'Button'
