import { defaultClientConditions } from 'vite'
import dts from 'unplugin-dts/vite'
import type { UserConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { noBundledDependencies } from '@midas-ds/dependency-policy/externals'

export default {
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/packages/theme',
  resolve: {
    // Resolves the workspace packages to their sources, see their exports
    conditions: ['@midas-ds/source', ...defaultClientConditions],
  },
  plugins: [
    dts({
      // The published types: no declaration maps, which would point at
      // sources that aren't published, and not a project references build
      compilerOptions: { composite: false, declarationMap: false },
      entryRoot: 'src',
      tsconfigPath: 'tsconfig.lib.json',
      include: ['src'],
    }),
    viteStaticCopy({
      targets: [
        { src: '*.md', dest: '.' },
        { src: 'package.json', dest: '.' },
        // lightningcss doesn't recognize Tailwind v4's `@theme` at-rule and
        // can't minify it — copy as-is instead of bundling through build.lib.
        {
          src: 'src/lib/style-dictionary-dist/tailwind-theme.css',
          dest: '.',
          rename: { stripBase: true },
        },
      ],
    }),
    noBundledDependencies(),
  ],
  // Configuration for building your library.
  // See: https://vitejs.dev/guide/build.html#library-mode
  build: {
    outDir: '../../dist/packages/theme',
    cssCodeSplit: true,
    emptyOutDir: true,
    lib: {
      entry: [
        'src/lib/index.ts',
        'src/lib/fonts.css',
        'src/lib/color-scheme.css',
        'src/lib/style-dictionary-dist/variables.css',
      ],
      // Change this to the formats you want to support.
      // Don't forget to update your package.json as well.
      formats: ['es'],
    },
  },
} satisfies UserConfig
