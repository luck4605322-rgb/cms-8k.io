import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SITE_NAME, SITE_URL } from '@/lib/site-config'
import './globals.css'

const geistSans = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Strong 8k — IPTV Wholesale Credits & Reseller Panel',
  description:
    'IPTV wholesale platform with a shared credit pool, bulk credits and subseller hierarchy. Multi-line management for M3U playlist, Xtream Codes API, MAG provisioning and Enigma2 bouquet lines.',
  generator: 'v0.app',
  applicationName: 'Strong 8k',
  keywords: [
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
  ],
  alternates: {
    canonical: '/',
    languages: { en: '/', de: '/', fr: '/', es: '/', it: '/' },
  },
  openGraph: {
    title: 'Strong 8k — Every line, perfectly meshed.',
    description: 'Wholesale credit pool, multi-line management and subseller hierarchies in one console.',
    url: '/',
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['de_DE', 'fr_FR', 'es_ES', 'it_IT'],
  },
  twitter: {
    card: 'summary',
    title: 'Strong 8k — Every line, perfectly meshed.',
    description: 'Wholesale credit pool, multi-line management and subseller hierarchies in one console.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0c0f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
