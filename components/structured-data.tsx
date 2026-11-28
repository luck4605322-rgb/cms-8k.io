import { creditPacks } from '@/lib/i18n'
import { en } from '@/lib/i18n/en'

import { SALES_EMAIL, SITE_URL } from '@/lib/site-config'

export function StructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Strong 8k',
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
        slogan: 'Every line, perfectly meshed.',
        areaServed: ['EU', 'Worldwide'],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: SALES_EMAIL,
          availableLanguage: ['en', 'de', 'fr', 'es', 'it'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Strong 8k',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['en', 'de', 'fr', 'es', 'it'],
      },
      {
        '@type': 'Product',
        name: 'Strong 8k Credit Packs',
        description: en.pricing.subtitle,
        brand: { '@id': `${SITE_URL}/#organization` },
        offers: creditPacks.map((pack, i) => ({
          '@type': 'Offer',
          name: `${en.pricing.tiers[i].name} — ${pack.credits} credits`,
          price: pack.price,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: en.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      // JSON-LD must be injected as raw text; content is static and escaped below
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  )
}
