import { describe, expect, it } from 'vitest'
import { Text } from '../text'
import { getTextValue } from './getTextValue'

describe('getTextValue', () => {
  it('returns string children as-is', () => {
    expect(getTextValue('Kiwi')).toBe('Kiwi')
  })

  it('returns the text of the label slot', () => {
    expect(
      getTextValue([
        <Text
          key='label'
          slot='label'
        >
          Kiwi {2}
        </Text>,
        <Text
          key='description'
          slot='description'
        >
          Grön
        </Text>,
      ]),
    ).toBe('Kiwi 2')
  })

  it('finds the label slot inside a fragment', () => {
    const hasDescription = true

    expect(
      getTextValue(
        hasDescription ? (
          <>
            <Text slot='label'>Kiwi</Text>
            <Text slot='description'>Grön</Text>
          </>
        ) : (
          'Kiwi'
        ),
      ),
    ).toBe('Kiwi')
  })

  it('returns undefined when the label is not plain text', () => {
    expect(
      getTextValue([
        <Text
          key='label'
          slot='label'
        >
          <b>Kiwi</b>
        </Text>,
      ]),
    ).toBeUndefined()
    expect(getTextValue(() => 'Kiwi')).toBeUndefined()
  })
})
