import * as React from 'react'
import clsx from '../utils/clsx'
import { FeedbackStatus } from '../common/types'
import styles from './StatusBadge.module.css'

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The status as text, e.g. "Done". The color only adds emphasis, so the text must make sense on its own */
  children: React.ReactNode
  /** Status color. Without it, the badge is neutral */
  type?: FeedbackStatus
}

export const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ children, className, type, ...rest }, ref) => (
    <span
      ref={ref}
      className={clsx(styles.statusBadge, type && styles[type], className)}
      {...rest}
    >
      {children}
    </span>
  ),
)
