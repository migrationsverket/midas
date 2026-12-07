import type { UserConfig } from 'vite'
import dts from 'unplugin-dts/vite'
import { libInjectCss } from 'vite-plugin-lib-inject-css'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { externalsFrom } from '../../tools/dependency-policy/src/externals'
import manifest from './package.json' with { type: 'json' }

export default {
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/packages/table-styles',
  resolve: {
    tsconfigPaths: true,
    alias: {
      '@midas-ds/components/default.css': '../components/src/default.css',
    },
  },
  plugins: [
    libInjectCss(),
    dts({
      entryRoot: 'src',
      tsconfigPath: 'tsconfig.lib.json',
      // Stories and tests aren't part of the published types
      exclude: ['**/*.stories.tsx', '**/*.spec.ts', '**/*.spec.tsx'],
      pathsToAliases: false,
    }),
    viteStaticCopy({
      targets: [
        { src: '*.md', dest: '.' },
        { src: 'package.json', dest: '.' },
      ],
    }),
  ],
  build: {
    outDir: '../../dist/packages/table-styles',
    emptyOutDir: true,
    cssCodeSplit: true,
    lib: {
      entry: ['src/index.ts', 'src/lib/tanstack-table.css'],
      formats: ['es'],
    },
    rolldownOptions: {
      external: externalsFrom(manifest),
    },
  },
} satisfies UserConfig
