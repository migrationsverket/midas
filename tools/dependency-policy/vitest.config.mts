import { defineProject } from 'vitest/config'

export default defineProject({
  test: {
    name: 'dependency-policy',
    environment: 'node',
  },
})
