/** Shared geometry for the dots: the flag's bands, the crowd flags and the shapes of the hero. */

export interface Point {
  x: number
  y: number
}

export type Band = 'yellow' | 'blue' | 'red'
export const bands = ['yellow', 'blue', 'red'] as const satisfies readonly Band[]

/** The Colombian flag gives half its height to yellow and a quarter each to blue and red. */
export const bandAt = (share: number): Band => {
  if (share < 0.5) return 'yellow'
  return share < 0.75 ? 'blue' : 'red'
}

const crowdRows = 4

export interface CrowdFlag {
  columns: number
  rows: number
  dots: readonly { column: number; row: number; band: Band }[]
}

/** One dot per person, filled column by column, so the flag's length shows the size of the crowd. */
export const crowdFlag = (people: number): CrowdFlag => ({
  columns: Math.ceil(people / crowdRows),
  rows: crowdRows,
  dots: Array.from({ length: people }, (_, index) => {
    const row = index % crowdRows
    return { column: Math.floor(index / crowdRows), row, band: bandAt(row / crowdRows) }
  })
})

/** A small seeded generator, so the dots land in the same places on every visit. */
export const createRandom = (seed: number) => {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) % 0x100000000
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value)
    return ((value ^ (value >>> 14)) >>> 0) / 0x100000000
  }
}

type Inside = (x: number, y: number) => boolean

const latticePoints = (inside: Inside, width: number, height: number, step: number) => {
  const points: Point[] = []
  const rowStep = step * 0.866
  for (let row = 0; row * rowStep < height; row += 1) {
    const offset = row % 2 ? step / 2 : 0
    for (let x = step / 2 + offset; x < width; x += step) {
      const y = row * rowStep + rowStep / 2
      if (inside(x, y)) points.push({ x, y })
    }
  }
  return points
}

/** Fill a shape with exactly `count` evenly spaced points. */
export const fillShape = (inside: Inside, width: number, height: number, count: number, random: () => number) => {
  let low = 0.5
  let high = Math.max(width, height)
  let points: Point[] = []
  // The widest spacing that still leaves room for everyone.
  for (let attempt = 0; attempt < 14; attempt += 1) {
    const step = (low + high) / 2
    const candidate = latticePoints(inside, width, height, step)
    if (candidate.length >= count) {
      points = candidate
      low = step
    } else {
      high = step
    }
  }
  while (points.length > count) points.splice(Math.floor(random() * points.length), 1)
  return { points, step: low }
}
