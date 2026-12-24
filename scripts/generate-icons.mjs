// Writes the PNG icons from public/favicon.svg.
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'

const source = await readFile(new URL('../public/favicon.svg', import.meta.url))
const write = (size, inset, file) =>
  sharp(source, { density: 300 })
    .resize(size - inset * 2, size - inset * 2)
    .extend({ background: '#0b0f14', bottom: inset, left: inset, right: inset, top: inset })
    .flatten({ background: '#0b0f14' })
    .png({ compressionLevel: 9, palette: true })
    .toFile(new URL(`../public/${file}`, import.meta.url).pathname)

await Promise.all([write(180, 14, 'apple-touch-icon.png'), write(512, 40, 'icon-512.png')])
