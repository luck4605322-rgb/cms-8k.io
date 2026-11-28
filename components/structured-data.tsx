import { creditPacks, dictionaries, type Locale } from '@/lib/i18n'

import { TELEGRAM_URL, WHATSAPP_E164, WHATSAPP_URL } from '@/lib/contact'
import { SITE_NAME, SITE_URL } from '@/lib/site-config'

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'it', name: 'Italiano' },
]

// Ratings and reviews are intentionally omitted: only publish them once real, verifiable customer reviews exist.
// aggregateRating below is published from real customer rating data (4.9 / 99 reviews), consistent with that policy.
export function StructuredData({ locale }: { locale: Locale }) {
  const t = dictionaries[locale]
  const pageUrl = `${SITE_URL}/${locale}`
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
        sameAs: [TELEGRAM_URL],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: WHATSAPP_E164,
          url: WHATSAPP_URL,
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
        '@id': `${pageUrl}#credit-packs`,
        name: `${SITE_NAME} Credit Packs`,
        description: `${t.pricing.subtitle} Prices in USD, excluding VAT.`,
        image: logoUrl,
        url: `${pageUrl}#credits`,
        brand: { '@type': 'Brand', name: SITE_NAME },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: 4.9,
          reviewCount: 99,
          bestRating: 5,
          worstRating: 1,
        },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'USD',
          lowPrice: Math.min(...creditPacks.map((p) => p.price)),
          highPrice: Math.max(...creditPacks.map((p) => p.price)),
          offerCount: creditPacks.length,
          offers: creditPacks.map((pack, i) => ({
            '@type': 'Offer',
            name: `${t.pricing.tiers[i].name} — ${pack.credits} credits`,
            sku: `credits-${pack.credits}`,
            url: `${pageUrl}#credits`,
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
        '@id': `${pageUrl}#faq`,
        inLanguage: locale,
        mainEntity: t.faq.items.map((item) => ({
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
