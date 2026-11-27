// Copies the Vite build (dist/) into the repo root, which is what GitHub Pages
// serves from the main branch. Old hashed bundles in /assets are removed first.
import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const dist = join(root, 'dist')
if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html not found — run `npm run build` first.')
  process.exit(1)
}

const rootAssets = join(root, 'assets')
if (existsSync(rootAssets)) {
  for (const f of readdirSync(rootAssets)) {
    if (/^(index|app)-.*\.(js|css)$/.test(f)) rmSync(join(rootAssets, f))
  }
}

cpSync(dist, root, { recursive: true })
console.log('Published dist/ to repo root.')
