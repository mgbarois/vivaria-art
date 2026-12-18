import sharp from 'sharp'
import { mkdir, readdir, stat, rename } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { observations } from '../src/data/fieldNotes.ts'

const root = 'storefront'
const output = join(root, 'protected')
const logo = join(root, 'branding', 'logo.png')
const artist = 'Madeleine Barois'
const rights = '© Madeleine Barois — Vivaria Art & Designs. All rights reserved.'
const inputs = [logo, fileURLToPath(import.meta.url)]
const updated = Math.max(...await Promise.all(inputs.map(async path => (await stat(path)).mtimeMs)))
const sourceFiles = new Map()
const originals = join(root, 'photography')
if (existsSync(originals)) {
  for (const name of await readdir(originals)) {
    if (/\.(jpe?g|webp|png|avif)$/i.test(name))
      sourceFiles.set(name.replace(/\.[^.]+$/, ''), join(originals, name))
  }
}

async function protect(source, relative, limit) {
  const destination = join(output, relative)
  if (!source || !existsSync(source)) {
    if (existsSync(destination)) return
    throw new Error('Missing local source for ' + relative)
  }
  if (existsSync(destination) && (await stat(destination)).mtimeMs >=
    Math.max(updated, (await stat(source)).mtimeMs)) return

  // Start with decoded pixels only. Never copy camera EXIF, GPS or XMP.
  const { data, info } = await sharp(source).rotate()
    .resize(limit, limit, { fit: 'inside', withoutEnlargement: true })
    .raw().toBuffer({ resolveWithObject: true })
  const { width, height, channels } = info
  const w = Math.round(Math.min(width * .21, height * .32))
  const left = width - w - Math.round(width * .08)
  const { data: pixels, info: mark } = await sharp(logo).resize(w).ensureAlpha()
    .raw().toBuffer({ resolveWithObject: true })
  const top = height - mark.height - Math.round(height * .09)
  let brightness = 0
  for (let y = top; y < top + mark.height; y++) {
    for (let x = left; x < left + w; x++) {
      const i = (y * width + x) * channels
      brightness += (data[i] + 2 * data[i+1] + data[i+2]) / 4
    }
  }
  const ink = brightness / (w * mark.height) > 160 ? [17,47,41] : [255,255,255]
  for (let i = 0; i < pixels.length; i += 4) {
    pixels.set(ink, i)
    pixels[i+3] = Math.round(pixels[i+3] * .42)
  }
  await mkdir(dirname(destination), { recursive: true })
  await sharp(data, { raw: { width, height, channels } })
    .composite([{ input: pixels, raw: { width: w, height: mark.height, channels: 4 }, left, top }])
    .withExif({ IFD0: { Artist: artist, Copyright: rights } })
    .webp({ quality: 80 }).toFile(destination + '.tmp')
  await rename(destination + '.tmp', destination)
}

for (const {src} of observations) {
  const stem = basename(src, '.webp')
  const source = sourceFiles.get(stem) ?? join(root, 'field-notes', stem + '-large.webp')
  await protect(source, 'field-notes/' + stem + '.webp', 720)
  await protect(source, 'field-notes/' + stem + '-large.webp', 1200)
}
const portfolio = join(root, 'portfolio')
if (existsSync(portfolio)) {
  for (const name of await readdir(portfolio)) {
    if (/\.(jpe?g|png|webp)$/i.test(name))
      await protect(join(portfolio, name), 'portfolio/' + name + '.webp', 1200)
  }
}
await protect(join(root, 'luna.png'), 'luna.webp', 1200)
