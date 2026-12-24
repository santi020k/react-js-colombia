import { defineAuditConfig } from '@santi020k/og/audit/config'
import { standardAuditRules } from '@santi020k/og/audit/rules'

import manifest from './public/og/manifest.json' with { type: 'json' }

export default defineAuditConfig({
  directory: 'dist',
  manifest,
  siteUrl: 'https://react.santi020k.com',
  ...standardAuditRules({ alternates: { requireXDefault: true }, sitemap: { reportOrphans: true } })
})
