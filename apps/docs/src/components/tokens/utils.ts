import { TransformedToken } from 'style-dictionary/types'

export const getCSSVariableName = ({ path }: Pick<TransformedToken, 'path'>) =>
  `--midas-${path
    .map(subPath => subPath.split(/(?=[A-Z])/).join('-'))
    .join('-')
    .toLowerCase()}`
