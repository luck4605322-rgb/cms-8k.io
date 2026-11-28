import { creditPacks } from '@/lib/i18n'
import { en } from '@/lib/i18n/en'

import { SALES_EMAIL, SITE_NAME, SITE_URL } from '@/lib/site-config'

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'it', name: 'Italiano' },
]

// Ratings and reviews are intentionally omitted: only publish them once real, verifiable customer reviews exist.
export function StructuredData() {
  const orgId = `${SITE_URL}/#organization`
  const logoUrl = `${SITE_URL}/icon.png`

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: 1024,
          height: 1024,
        },
        image: logoUrl,
        areaServed: ['EU', 'Worldwide'],
        knowsLanguage: LANGUAGES.map((l) => l.code),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: SALES_EMAIL,
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '00:00',
            closes: '23:59',
          },
          availableLanguage: LANGUAGES.map((l) => ({
            '@type': 'Language',
            name: l.name,
            alternateName: l.code,
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { '@id': orgId },
        inLanguage: LANGUAGES.map((l) => l.code),
      },
      {
        '@type': 'Product',
        '@id': `${SITE_URL}/#credit-packs`,
        name: `${SITE_NAME} Credit Packs`,
        description: `${en.pricing.subtitle} Prices in USD, excluding VAT.`,
        image: logoUrl,
        url: `${SITE_URL}/#credits`,
        brand: { '@type': 'Brand', name: SITE_NAME },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'USD',
          lowPrice: Math.min(...creditPacks.map((p) => p.price)),
          highPrice: Math.max(...creditPacks.map((p) => p.price)),
          offerCount: creditPacks.length,
          offers: creditPacks.map((pack, i) => ({
            '@type': 'Offer',
            name: `${en.pricing.tiers[i].name} — ${pack.credits} credits`,
            sku: `credits-${pack.credits}`,
            url: `${SITE_URL}/#credits`,
            price: pack.price.toFixed(2),
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: pack.price.toFixed(2),
              priceCurrency: 'USD',
              valueAddedTaxIncluded: false,
            },
            eligibleQuantity: {
              '@type': 'QuantitativeValue',
              value: pack.credits,
              unitText: 'credits',
            },
            availability: 'https://schema.org/InStock',
            seller: { '@id': orgId },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        inLanguage: 'en',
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
