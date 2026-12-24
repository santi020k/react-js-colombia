// Writes src/data/shapes.json: the outlines of "20" and "27" in the page's display face, so the
// hero can place its dots without waiting for a font. Run it after changing the year or the face.
import { writeFile } from 'node:fs/promises'

import { outline } from './type.mjs'

const shape = text => {
  const { height, path, width } = outline(text)
  return { height, path, width }
}
const shapes = { twenty: shape('20'), twentySeven: shape('27') }
await writeFile(new URL('../src/data/shapes.json', import.meta.url), `${JSON.stringify(shapes, null, 2)}\n`)
