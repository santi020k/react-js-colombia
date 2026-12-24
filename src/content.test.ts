import { describe, expect, test } from 'vitest'

import { copy, formatDay, formatNumber, homePath, topicsFor } from './content'

/** The path of every text in a dictionary, so two languages can be compared. */
const textPaths = (value: unknown, path = ''): string[] => {
  if (typeof value !== 'object' || value === null) return [path]
  return Object.entries(value).flatMap(([key, child]) => textPaths(child, `${path}/${key}`))
}

describe('copy', () => {
  test('has the same texts in Spanish and English', () => {
    expect(textPaths(copy.en)).toEqual(textPaths(copy.es))
  })

  test('has the same topics in Spanish and English', () => {
    const ids = (locale: 'en' | 'es') => topicsFor(locale).map(topic => topic.id)
    expect(ids('en')).toEqual(ids('es'))
  })
})

describe('formats', () => {
  test('writes numbers and days as each language does', () => {
    expect([formatNumber(2525, 'es'), formatNumber(2525, 'en')]).toEqual(['2.525', '2,525'])
    expect([formatDay('2025-11-18', 'es'), formatDay('2025-11-18', 'en')]).toEqual(['18 de noviembre', 'November 18'])
  })

  test('keeps Spanish at the root', () => {
    expect([homePath('es'), homePath('en')]).toEqual(['/', '/en/'])
  })
})
