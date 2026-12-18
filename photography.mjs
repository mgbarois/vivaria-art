import { cpSync, readdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { relative } from 'node:path'

const privatePaths = new Set(['photography', 'portfolio', 'field-notes', 'luna.png'])

/** @type {import('vite').Plugin} */
export const copyStorefront = {
  name: 'copy-storefront',
  apply: 'build',
  writeBundle({ dir }) {
    // Use APFS copy-on-write for the large product photos on macOS.
    const photos = process.platform === 'darwin'
      ? readdirSync('storefront').filter(name => /\.jpe?g$/i.test(name))
      : []
    cpSync('storefront', dir, {
      recursive: true,
      filter: path => !photos.includes(relative('storefront', path)) &&
        !privatePaths.has(relative('storefront', path)) &&
        !path.endsWith('.DS_Store') && !path.endsWith('.tmp') &&
        !relative('storefront', path).replaceAll('\\', '/').startsWith('protected/portfolio/IMG_'),
    })
    if (photos.length) execFileSync('/bin/cp', ['-c', ...photos.map(name => 'storefront/' + name), dir])
  },
}
