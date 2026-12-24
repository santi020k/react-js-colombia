import { fileURLToPath } from 'node:url'
import { defineConfig } from '@santi020k/og'
import sharp from 'sharp'

import shapes from '../src/data/shapes.json' with { type: 'json' }
import { outline } from './type.mjs'

const cards = [
  {
    file: 'home.png',
    pathname: '/',
    alt: 'Puntos amarillos, azules y rojos que forman 2027 sobre «La próxima comunidad todavía no tiene nombre»',
    lines: ['La próxima comunidad', 'todavía no tiene nombre.']
  },
  {
    file: 'home-en.png',
    pathname: '/en/',
    alt: 'Yellow, blue and red dots forming 2027 above “The next community doesn’t have a name yet”',
    lines: ['The next community', 'doesn’t have a name yet.']
  }
]

/** The hero as a poster: the dotted year, the line under it and the community's name. */
const poster = (lines, { height, width }) => {
  const { twenty, twentySeven } = shapes
  const year = { height: twenty.height, width: twenty.width + 70 + twentySeven.width }
  const scale = 880 / year.width
  const left = (width - year.width * scale) / 2
  const text = lines.map((line, index) => {
    const type = outline(line, { size: 58, wght: 850 })
    return `<path d="${type.path}" transform="translate(${(width - type.width) / 2} ${412 + index * 68 - type.ascent})"/>`
  })
  const name = outline('ReactJS Colombia', { size: 24, wght: 750 })
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <pattern id="dots" width="26" height="45" patternUnits="userSpaceOnUse">
        <g fill="#fff"><circle cx="13" cy="11.25" r="8.8"/><circle cx="0" cy="33.75" r="8.8"/><circle cx="26" cy="33.75" r="8.8"/></g>
      </pattern>
      <mask id="year"><path d="${twenty.path}" fill="url(#dots)"/><g transform="translate(${twenty.width + 70} 0)"><path d="${twentySeven.path}" fill="url(#dots)"/></g></mask>
    </defs>
    <rect width="${width}" height="${height}" fill="#0b0f14"/>
    <g transform="translate(${left} 84) scale(${scale})"><g mask="url(#year)">
      <rect width="${year.width}" height="${year.height / 2}" fill="#ffde2e"/>
      <rect y="${year.height / 2}" width="${year.width}" height="${year.height / 4}" fill="#1f7bea"/>
      <rect y="${year.height * 0.75}" width="${year.width}" height="${year.height / 4}" fill="#ee3a57"/>
    </g></g>
    <g fill="#f4f6fb">${text.join('')}</g>
    <path d="${name.path}" fill="#98a2b5" transform="translate(${(width - name.width) / 2} 552)"/>
  </svg>`
}

export default defineConfig({
  root: fileURLToPath(new URL('../', import.meta.url)),
  cache: {
    manifest: '.og/cache.json',
    sources: ['scripts/generate-og-images.mjs', 'scripts/type.mjs', 'src/data/shapes.json']
  },
  outputDirectory: 'public/og',
  routeManifest: { cacheBust: true, file: 'public/og/manifest.json', publicPath: '/og/' },
  cards: cards.map(({ alt, file, lines, pathname }) => ({
    data: { lines },
    output: file,
    route: { alt, pathname, schemaTypes: ['Organization'] }
  })),
  renderer: ({ lines }, size) =>
    sharp(Buffer.from(poster(lines, size)))
      .png({ compressionLevel: 9 })
      .toBuffer()
})
