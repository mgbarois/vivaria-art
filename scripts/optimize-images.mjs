import sharp from 'sharp'
import { mkdir, stat, rename, readdir, unlink } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { observations } from '../src/data/fieldNotes.ts'
import { products } from '../src/data/links.ts'

const root = 'storefront/optimized'
const updated = (await stat(new URL(import.meta.url))).mtimeMs
const photos = new Set(products.flatMap(p => p.images.map(image => image.src)))
photos.add('/products/sticker-3.jpg')
const jobs = new Map()
for (const src of photos) {
  if (src.startsWith('/products/')) jobs.set(src, [480, 960])
}
for (const note of observations) {
  if (note.width > 420) jobs.set(note.src, [420])
}
const expected = new Set()
async function optimize([src, sizes]) {
  const source = 'storefront' + src
  const modified = Math.max(updated, (await stat(source)).mtimeMs)
  for (const width of sizes) {
    const file = join(root, src + '.' + width + '.webp')
    expected.add(file)
    const previous = await stat(file).catch(() => null)
    if (previous && previous.mtimeMs >= modified) continue
    await mkdir(dirname(file), { recursive: true })
    const image = sharp(source).rotate().resize({ width, withoutEnlargement: true })
    // Only the already-sanitized, watermarked Field Notes have public metadata.
    if (src.startsWith('/protected/')) image.keepExif()
    await image.webp({ quality: 83 }).toFile(file + '.tmp')
    await rename(file + '.tmp', file)
  }
}

const queue = jobs.entries()
await Promise.all(Array.from({ length: 3 }, async () => {
  for (const job of queue) await optimize(job)
}))
// Remove only obsolete generated sizes, never source images.
for (const file of await readdir(root, { recursive: true })) {
  const path = join(root, file)
  if (/\.\d+\.webp$/.test(file) && !expected.has(path)) await unlink(path)
}
