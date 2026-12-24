import { fileURLToPath } from 'node:url'
import { auditBuiltSite } from '@santi020k/site/verify'

const { checkedRoutes, findings, ok } = await auditBuiltSite({
  distDir: fileURLToPath(new URL('../dist', import.meta.url)),
  requiredRoutes: ['/', '/en/', '/404.html'],
  siteUrl: 'https://react.santi020k.com'
})
for (const { code, message, route } of findings) console.error(`[${code}] ${route}: ${message}`)
if (!ok) process.exit(1)
console.log(`Checked ${checkedRoutes} built pages without findings.`)
