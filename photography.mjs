import { constants, cpSync } from 'node:fs'
import { relative } from 'node:path'

const privatePaths = new Set(['products', 'photography', 'portfolio', 'field-notes', 'luna.png'])

/** @type {import('vite').Plugin} */
export const copyStorefront = {
  name: 'copy-storefront',
  apply: 'build',
  writeBundle({ dir }) {
    cpSync('storefront', dir, {
      recursive: true,
      // Clone nested photos when supported, otherwise use a normal copy.
      mode: constants.COPYFILE_FICLONE,
      filter: path => !privatePaths.has(relative('storefront', path)) &&
        !path.endsWith('.DS_Store') && !path.endsWith('.tmp') &&
        !relative('storefront', path).replaceAll('\\', '/').startsWith('protected/portfolio/IMG_'),
    })
  },
}
