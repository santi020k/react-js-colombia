import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import * as fontkit from 'fontkit'

const require = createRequire(import.meta.url)
const archivo = fontkit.create(
  await readFile(require.resolve('@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2'))
)

/** Draw a line of Archivo as an outline that starts at 0, 0, so no renderer needs the font. */
export const outline = (text, { size = 1000, wdth = 125, wght = 900 } = {}) => {
  const face = archivo.getVariation({ wdth, wght })
  const run = face.layout(text)
  const scale = size / face.unitsPerEm
  const { maxX, maxY, minX, minY } = run.bbox
  let x = -minX
  const path = run.glyphs
    .map((glyph, index) => {
      const shape = glyph.path
        .scale(1, -1)
        .translate(x + run.positions[index].xOffset, maxY)
        .scale(scale)
      x += run.positions[index].xAdvance
      return shape.toSVG()
    })
    .join('')
    .replace(/-?\d+\.\d+/gu, value => String(Number(Number(value).toFixed(size < 500 ? 1 : 0))))
  return {
    ascent: maxY * scale,
    height: Math.round((maxY - minY) * scale),
    path,
    width: Math.round((maxX - minX) * scale)
  }
}
