import { describe, expect, test } from 'vitest'

import { bandAt, createRandom, crowdFlag, fillShape } from './dots'

describe('bandAt', () => {
  test('gives yellow half the flag and blue and red a quarter each', () => {
    expect([0, 0.49, 0.5, 0.74, 0.75, 1].map(bandAt)).toEqual(['yellow', 'yellow', 'blue', 'blue', 'red', 'red'])
  })
})

describe('crowdFlag', () => {
  test('draws one dot per person', () => {
    for (const people of [1, 15, 102, 151]) expect(crowdFlag(people).dots).toHaveLength(people)
  })

  test('grows sideways, so a longer flag means a larger crowd', () => {
    expect(crowdFlag(15)).toMatchObject({ columns: 4, rows: 4 })
    expect(crowdFlag(151)).toMatchObject({ columns: 38, rows: 4 })
  })

  test('stacks two yellow rows, one blue and one red', () => {
    expect(crowdFlag(4).dots.map(dot => dot.band)).toEqual(['yellow', 'yellow', 'blue', 'red'])
  })
})

describe('fillShape', () => {
  const inCircle = (x: number, y: number) => Math.hypot(x - 100, y - 100) <= 100

  test('places exactly the requested number of dots, all inside the shape', () => {
    const { points } = fillShape(inCircle, 200, 200, 2525, createRandom(2027))
    expect(points).toHaveLength(2525)
    expect(points.every(({ x, y }) => inCircle(x, y))).toBe(true)
  })

  test('keeps its dots at least one step apart', () => {
    const { points, step } = fillShape(inCircle, 200, 200, 300, createRandom(1))
    const nearest = Math.min(
      ...points.flatMap((a, index) => points.slice(index + 1).map(b => Math.hypot(a.x - b.x, a.y - b.y)))
    )
    expect(nearest).toBeGreaterThan(step * 0.99)
  })

  test('repeats the same layout for the same seed', () => {
    const layout = () => fillShape(inCircle, 200, 200, 500, createRandom(7)).points
    expect(layout()).toEqual(layout())
  })
})
