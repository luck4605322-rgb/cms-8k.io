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

export default function Page() {
  return (
    <LocaleProvider>
      <EnquiryProvider>
      <StructuredData />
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
      </EnquiryProvider>
    </LocaleProvider>
  )
}
