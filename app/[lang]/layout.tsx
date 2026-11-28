import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import { isLocale, locales } from '@/lib/i18n'
import { pageMeta } from '@/lib/i18n/meta'
import { localeAlternates, ogLocales } from '@/lib/i18n/routing'
import { SITE_NAME, SITE_URL } from '@/lib/site-config'
import '../globals.css'

const geistSans = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-geist-mono' })

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((l) => ({ lang: l.code }))
}

const keywords = [
  'IPTV wholesale',
  'wholesale IPTV credits',
  'credit pool',
  'IPTV reseller panel',
  'subseller hierarchy',
  'bulk credits',
  'white-label panel',
  'M3U playlist',
  'Xtream Codes API',
  'MAG provisioning',
  'Enigma2 bouquet',
  'multi-line management',
  'line renewal',
  'VLC',
  'IPTV Smarters',
  'TiviMate',
  'IBO Player',
  'Hot Player',
  'IPTVnator',
  'MyIPTV Player',
  'XCIPTV',
  'GSE Smart IPTV',
  'Perfect Player',
]

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const meta = pageMeta[lang]

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    generator: 'v0.app',
    applicationName: SITE_NAME,
    keywords,
    alternates: {
      canonical: `/${lang}`,
      languages: localeAlternates(),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `/${lang}`,
      siteName: SITE_NAME,
      type: 'website',
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l.code !== lang).map((l) => ogLocales[l.code]),
    },
    twitter: {
      card: 'summary',
      title: meta.title,
      description: meta.description,
    },
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/icon.png', type: 'image/png', sizes: '1024x1024' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    manifest: '/manifest.webmanifest',
  }
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0c0f',
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
