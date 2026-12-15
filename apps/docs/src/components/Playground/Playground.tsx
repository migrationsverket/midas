import {
  createElement,
  useState,
  type ComponentProps,
  type ElementType,
  type ReactElement,
  type ReactNode,
} from 'react'
import * as components from '@midas-ds/components'
import {
  Checkbox,
  ListBoxItem,
  Radio,
  RadioGroup,
  Select,
  TextField,
} from '@midas-ds/components'
import type { ApiDoc } from '@midas-ds/docgen'
import CodeBlock from '@theme/CodeBlock'
import {
  childToCode,
  CodeScope,
  CodeSlot,
  elementToCode,
  enumChoices,
  getControls,
  getPlaygroundProps,
  importsToCode,
  type Control,
  type ControlConfig,
  type ControlsConfig,
  type ImportsConfig,
  type PropName,
  registerModule,
  usesRadios,
} from './playgroundUtils'
import styles from './Playground.module.css'

registerModule('@midas-ds/components', components)

type Values = Record<string, unknown>

export interface PlaygroundProps<C extends ElementType> {
  /** The component to render */
  component: C
  /** The generated API docs for the component */
  api: ApiDoc
  /**
   * The props to show controls for, in order. `{}` reads the control from the
   * API docs. A name that isn't a prop throws, which fails the docs build.
   */
  controls: ControlsConfig<ComponentProps<C>>
  /** Starting values, also for props without a control. Named options are given by name. */
  initialProps?: { [K in PropName<ComponentProps<C>>]?: unknown }
  /** Static content, e.g. the items of a ComboBox */
  children?: ReactNode
  /**
   * Puts the component in context, e.g. a Tooltip in its TooltipTrigger. The
   * wrapper is part of the generated code too.
   */
  wrap?: (element: ReactElement) => ReactElement
  /**
   * Components in `wrap` or `children` from other libraries than midas and
   * lucide, by module, so the code can name and import them. One that is
   * missing throws, which fails the docs build.
   */
  imports?: ImportsConfig
  /** Lets the component take the full width, instead of centering it */
  fill?: boolean
  /**
   * A class for the preview only, e.g. to make the items of a layout
   * component visible. It isn't part of the generated code.
   */
  previewClassName?: string
}

const UNSET = '__unset__'

interface ControlRowProps {
  control: Control
  value: unknown
  onChange: (value: unknown) => void
  isDisabled: boolean
}

const ControlRow = ({
  control,
  value,
  onChange,
  isDisabled,
}: ControlRowProps) => {
  switch (control.kind) {
    case 'boolean':
      return (
        <Checkbox
          isDisabled={isDisabled}
          isSelected={Boolean(value)}
          onChange={onChange}
        >
          {control.label}
        </Checkbox>
      )
    case 'enum': {
      const choices = enumChoices(control).map(choice => choice ?? UNSET)
      const selected =
        (value as string) ?? (choices.includes(UNSET) ? UNSET : null)
      const select = (key: unknown) => onChange(key === UNSET ? undefined : key)
      const choiceLabel = (choice: string) =>
        choice === UNSET ? (control.unsetLabel ?? 'Standard') : choice

      return usesRadios(control) ? (
        <RadioGroup
          className={styles.radios}
          isDisabled={isDisabled}
          label={control.label}
          orientation='horizontal'
          value={selected}
          onChange={select}
        >
          {choices.map(choice => (
            <Radio
              key={choice}
              value={choice}
            >
              {choiceLabel(choice)}
            </Radio>
          ))}
        </RadioGroup>
      ) : (
        <Select
          isDisabled={isDisabled}
          label={control.label}
          size='medium'
          value={selected}
          onChange={select}
        >
          {choices.map(choice => (
            <ListBoxItem
              key={choice}
              id={choice}
            >
              {choiceLabel(choice)}
            </ListBoxItem>
          ))}
        </Select>
      )
    }
    case 'toggle':
      return (
        <Checkbox
          isDisabled={isDisabled}
          isSelected={value !== undefined}
          onChange={isSelected =>
            onChange(isSelected ? control.option : undefined)
          }
        >
          {control.label}
        </Checkbox>
      )
    case 'text':
      return (
        <TextField
          isDisabled={isDisabled}
          label={control.label}
          size='medium'
          value={(value as string) ?? ''}
          // An empty field leaves the prop out, in the preview and the code
          onChange={text => onChange(text === '' ? undefined : text)}
        />
      )
  }
}

/**
 * A live example with controls for a chosen set of props. The controls come
 * from the generated API docs and the code is generated from the current
 * values, so it can't drift from what's rendered.
 */
export const Playground = <C extends ElementType>({
  component,
  api,
  controls: config,
  initialProps = {},
  children,
  wrap,
  imports: importsConfig,
  fill = false,
  previewClassName,
}: PlaygroundProps<C>) => {
  // The types only check the call site, getControls checks the names at runtime
  const controls = getControls(
    api,
    config as Partial<Record<string, ControlConfig>>,
    initialProps,
  )

  const defaults = Object.fromEntries(
    controls.map(({ name, defaultValue }) => [name, defaultValue]),
  )
  // A required prop without a default starts at its first option
  const required = Object.fromEntries(
    controls.flatMap(control =>
      control.kind === 'enum' && control.required && !control.defaultValue
        ? [[control.name, control.options[0]]]
        : [],
    ),
  )
  const [values, setValues] = useState<Values>({
    ...defaults,
    ...required,
    ...initialProps,
  })

  const { props, codeProps, imports, disabledControls } = getPlaygroundProps(
    controls,
    values,
  )
  const content = (values.children as ReactNode) ?? children
  const element = createElement(component, props, content)
  const scope = new CodeScope(importsConfig)
  const elementCode = elementToCode(
    scope.use(component),
    codeProps,
    content,
    defaults,
    '',
    scope,
  )
  const jsx = wrap
    ? childToCode(
        wrap(createElement(CodeSlot, { code: elementCode })),
        '',
        scope,
      )
    : elementCode
  for (const [module, names] of Object.entries(imports)) {
    names.forEach(name => scope.addImport(module, name))
  }
  const code = [importsToCode(scope.imports), jsx].filter(Boolean).join('\n\n')

  return (
    <div className={styles.container}>
      <div className={styles.playground}>
        <div
          className={[styles.preview, !fill && styles.center, previewClassName]
            .filter(Boolean)
            .join(' ')}
        >
          {wrap ? wrap(element) : element}
        </div>
        <div className={styles.controls}>
          {controls.map(control => (
            <ControlRow
              key={control.name}
              control={control}
              isDisabled={disabledControls.includes(control.name)}
              value={values[control.name]}
              onChange={value =>
                setValues(current => ({ ...current, [control.name]: value }))
              }
            />
          ))}
        </div>
        <div className={styles.code}>
          <CodeBlock language='tsx'>{code}</CodeBlock>
        </div>
      </div>
    </div>
  )
}
