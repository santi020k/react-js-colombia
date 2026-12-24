import { readFileSync } from 'node:fs'

import { expect, test } from 'vitest'

const headers = readFileSync(new URL('../../public/_headers', import.meta.url), 'utf8')
const policy = /Content-Security-Policy: (?<policy>.+)/u.exec(headers)?.groups?.['policy'] ?? ''
const directives = policy.split(';').map(directive => directive.trim())

test('the only outside script is the one Cloudflare adds to count visits', () => {
  expect(directives).toContain("script-src 'self' https://static.cloudflareinsights.com")
})

test('visits are reported to the site itself, so no other connection is allowed', () => {
  expect(directives).toContain("default-src 'self'")
  expect(directives.filter(directive => directive.startsWith('connect-src'))).toEqual([])
})
