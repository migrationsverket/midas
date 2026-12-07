'use client'

import { Moon, Sun } from 'lucide-react'
import { ContrastFilled } from '../icons'
import { VisuallyHidden } from 'react-aria'
import { Key, SelectionIndicator } from 'react-aria-components'
import { ToggleButton, ToggleButtonGroup } from '../toggle-button'
import styles from './ColorSchemeSwitch.module.css'
import { useLocalizedStringFormatter } from '../utils/intl'
import messages from './intl/translations.json'
import { useColorScheme } from './useColorScheme'

export type ColorScheme = 'light' | 'dark' | 'light dark'

export interface ColorSchemeSwitchProps {
  /** The CSS selector for the element to apply the color scheme to.
   * @default ':root'
   */
  selector?: string
  /** The default color scheme. Use `'light dark'` to follow the system setting.
   * @default 'light dark'
   */
  defaultScheme?: ColorScheme
  /** The controlled color scheme. When provided, the component becomes controlled — pair with `onSchemeChange` to update it. */
  scheme?: ColorScheme
  /** Called when the user selects a new color scheme. Use this to persist the selection, e.g. to `localStorage`. */
  onSchemeChange?: (scheme: ColorScheme) => void
  className?: string
}

export const ColorSchemeSwitch = ({
  selector = ':root',
  defaultScheme = 'light dark',
  scheme,
  onSchemeChange,
  className,
}: ColorSchemeSwitchProps) => {
  const { resolved, onChange } = useColorScheme({
    selector,
    defaultScheme,
    scheme,
    onSchemeChange,
  })

  const strings = useLocalizedStringFormatter(messages)

  const handleSelectionChange = (keys: Set<Key>) => {
    onChange(Array.from(keys)[0] as ColorScheme)
  }

  return (
    <ToggleButtonGroup
      selectionMode='single'
      selectedKeys={new Set<Key>([resolved])}
      onSelectionChange={handleSelectionChange}
      disallowEmptySelection
      aria-label={strings.format('colorScheme')}
      className={className}
    >
      <ToggleButton
        id='light'
        className={styles.button}
      >
        <Sun size={24} />
        <VisuallyHidden>{strings.format('lightMode')}</VisuallyHidden>
        <SelectionIndicator className={styles.selectionIndicator} />
      </ToggleButton>
      <ToggleButton
        id='dark'
        className={styles.button}
      >
        <Moon size={24} />
        <VisuallyHidden>{strings.format('darkMode')}</VisuallyHidden>
        <SelectionIndicator className={styles.selectionIndicator} />
      </ToggleButton>
      <ToggleButton
        id='light dark'
        className={styles.button}
      >
        <ContrastFilled size={24} />
        <VisuallyHidden>{strings.format('system')}</VisuallyHidden>
        <SelectionIndicator className={styles.selectionIndicator} />
      </ToggleButton>
    </ToggleButtonGroup>
  )
}
