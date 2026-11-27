import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, renameSync } from 'node:fs'
import { resolve } from 'node:path'

// The repo root also holds the *built* site (GitHub Pages serves main's root),
// so the source entry lives in app.html. This plugin serves app.html for "/"
// in dev and renames it to index.html in the build output.
const BASE = '/My_portfolio/'

const appEntry = () => ({
  name: 'app-entry',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url === BASE || req.url === BASE + 'index.html') req.url = BASE + 'app.html'
      next()
    })
  },
  writeBundle(opts) {
    const out = opts.dir || resolve('dist')
    const from = resolve(out, 'app.html')
    if (existsSync(from)) renameSync(from, resolve(out, 'index.html'))
  },
})

export default defineConfig({
  plugins: [react(), appEntry()],
  base: BASE,
  build: {
    rollupOptions: { input: 'app.html' },
  },
})
