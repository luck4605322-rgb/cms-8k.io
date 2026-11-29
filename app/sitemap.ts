import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'
import { defaultLocale } from '@/lib/i18n/routing'
import { SITE_URL } from '@/lib/site-config'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(locales.map((l) => [l.code, `${SITE_URL}/${l.code}/`])),
    'x-default': `${SITE_URL}/${defaultLocale}/`,
  }

  return locales.map((l) => ({
    url: `${SITE_URL}/${l.code}/`,
    changeFrequency: 'weekly',
    priority: l.code === 'en' ? 1 : 0.9,
    alternates: { languages },
  }))
}
