import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'
import { shared, withoutMidas } from '../shared'

export default defineConfig({
  root: import.meta.dirname,
  define: {
    'import.meta.env.VITE_WITHOUT_MIDAS': JSON.stringify(withoutMidas),
  },
  plugins: [
    react(),
    federation({
      name: 'host',
      remotes: {
        cases: {
          type: 'module',
          name: 'cases',
          entry: 'http://localhost:5001/remoteEntry.js',
        },
        reports: {
          type: 'module',
          name: 'reports',
          entry: 'http://localhost:5002/remoteEntry.js',
        },
      },
      shared,
      dts: false,
    }),
  ],
  build: { target: 'esnext' },
  preview: { port: 5000, strictPort: true },
})
