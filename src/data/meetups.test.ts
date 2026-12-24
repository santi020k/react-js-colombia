import { describe, expect, test } from 'vitest'

import { topicsFor } from '../content'

import { leadOrganizers, meetups, meetupsByYear, meetupUrl, organizers, speakers, supporters } from './meetups'

const byDateDescending = (a: string, b: string) => b.localeCompare(a)

describe('the featured talks', () => {
  test('lists every meetup once, newest first', () => {
    expect(new Set(meetups.map(meetup => meetup.id)).size).toBe(meetups.length)
    const dates = meetups.map(meetup => meetup.date)
    expect(dates).toEqual(dates.toSorted(byDateDescending))
  })

  test('uses real calendar dates', () => {
    for (const { date } of meetups) expect(new Date(`${date}T00:00:00Z`).toISOString()).toBe(`${date}T00:00:00.000Z`)
  })

  test('leaves out the two events that never took place', () => {
    const dates = meetups.map(meetup => meetup.date)
    expect(dates).not.toContain('2018-01-17')
    expect(dates).not.toContain('2019-10-16')
  })

  test('gives every meetup a talk and a crowd', () => {
    for (const { signups, talks } of meetups) {
      expect(talks.length).toBeGreaterThan(0)
      expect(signups).toBeGreaterThan(0)
    }
  })

  test('groups the same meetups by year', () => {
    const years = meetupsByYear()
    expect(years.flatMap(({ items }) => items)).toEqual(meetups)
    for (const { items, year } of years) {
      expect(items.every(meetup => meetup.date.startsWith(String(year)))).toBe(true)
    }
  })

  test('links to the public event pages', () => {
    expect(meetupUrl('311748062')).toBe('https://www.meetup.com/react-js-medellin/events/311748062/')
  })
})

describe('the people', () => {
  test('are named once in each list', () => {
    for (const names of [organizers, speakers, supporters]) expect(new Set(names).size).toBe(names.length)
  })

  test('lists the main organizers only in their own section', () => {
    const leads: readonly string[] = leadOrganizers.map(({ name }) => name)
    expect(leads).toEqual(['Andres Duque', 'Santiago Molina'])
    expect(organizers.filter(name => leads.includes(name))).toEqual([])
  })

  test('include everyone who gave a talk', () => {
    const named = meetups.flatMap(({ talks }) => talks.flatMap(talk => talk.speakers ?? []))
    expect(new Set(speakers)).toEqual(new Set(named))
  })
})

describe('the topics', () => {
  test('point to a meetup of the year they show', () => {
    for (const { id, year } of topicsFor('es')) {
      const meetup = meetups.find(candidate => candidate.id === id)
      expect(meetup?.date.slice(0, 4)).toBe(String(year))
    }
  })
})
