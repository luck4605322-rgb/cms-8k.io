import { notFound } from 'next/navigation'
import { FloatingContact } from '@/components/contact/floating-contact'
import { LocaleProvider } from '@/components/locale-provider'
import { Billing } from '@/components/sections/billing'
import { ConsoleShowcase } from '@/components/sections/console-showcase'
import { Faq } from '@/components/sections/faq'
import { FinalCta } from '@/components/sections/final-cta'
import { Hero } from '@/components/sections/hero'
import { Hierarchy } from '@/components/sections/hierarchy'
import { Platform } from '@/components/sections/platform'
import { Players } from '@/components/sections/players'
import { EnquiryProvider } from '@/components/enquiry/enquiry-provider'
import { Pricing } from '@/components/sections/pricing'
import { SiteBackground } from '@/components/site-background'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StructuredData } from '@/components/structured-data'
import { isLocale } from '@/lib/i18n'

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return (
    <LocaleProvider locale={lang}>
      <EnquiryProvider>
      <StructuredData locale={lang} />
      <SiteBackground />
      <SiteHeader />
      <main>
        <Hero />
        <Platform />
        <ConsoleShowcase />
        <Hierarchy />
        <Players />
        <Pricing />
        <Billing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <FloatingContact />
      </EnquiryProvider>
    </LocaleProvider>
  )
}
