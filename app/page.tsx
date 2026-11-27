import { LocaleProvider } from '@/components/locale-provider'
import { ConsoleShowcase } from '@/components/sections/console-showcase'
import { Faq } from '@/components/sections/faq'
import { FinalCta } from '@/components/sections/final-cta'
import { Hero } from '@/components/sections/hero'
import { Hierarchy } from '@/components/sections/hierarchy'
import { Platform } from '@/components/sections/platform'
import { Pricing } from '@/components/sections/pricing'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StructuredData } from '@/components/structured-data'

export default function Page() {
  return (
    <LocaleProvider>
      <StructuredData />
      <SiteHeader />
      <main>
        <Hero />
        <Platform />
        <ConsoleShowcase />
        <Hierarchy />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </LocaleProvider>
  )
}
