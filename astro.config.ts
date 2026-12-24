import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'

import { siteConfig } from './src/site.config'

export default defineConfig({
  site: siteConfig.url,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: false } },
  integrations: [sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } } })],
  // The Content-Security-Policy in public/_headers allows no inline scripts, so none are inlined.
  vite: { build: { assetsInlineLimit: 0 } }
})
