import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://linemesh.io'),
  title: 'Linemesh — Wholesale IPTV Distribution Platform',
  description:
    'One credit pool for resellers and distributors. Manage M3U, Xtream, MAG and Enigma2 lines, bouquets and subseller hierarchies from a single console.',
  generator: 'v0.app',
  applicationName: 'Linemesh',
  keywords: ['IPTV wholesale', 'reseller panel', 'credit pool', 'subsellers', 'M3U', 'Xtream', 'MAG', 'Enigma2'],
  alternates: {
    canonical: '/',
    languages: { en: '/', de: '/', fr: '/', es: '/', it: '/' },
  },
  openGraph: {
    title: 'Linemesh — Every line, perfectly meshed.',
    description: 'Wholesale credit pool, multi-line management and subseller hierarchies in one console.',
    siteName: 'Linemesh',
    type: 'website',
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
