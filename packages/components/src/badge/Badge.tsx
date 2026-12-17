import * as React from 'react'
import styles from './Badge.module.css'
import clsx from '../utils/clsx'
import { FeedbackStatus } from '../common/types'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** A short label, e.g. the number of unread messages. Without it, the badge is a dot */
  children?: React.ReactNode
  /**
   * Status color of a standalone badge. Has no effect inside a `BadgeContainer`, where the badge is always a notification.
   * Without it, a standalone badge is neutral.
   */
  color?: FeedbackStatus
}

export const Badge = ({ children, className, color, ...rest }: BadgeProps) => {
  const hasChildren = React.Children.count(children) > 0

  return (
    <span
      data-badge
      className={clsx(
        styles.badge,
        hasChildren && styles.hasChildren,
        color && styles[color],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  )
}
