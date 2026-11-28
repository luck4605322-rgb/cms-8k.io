'use client'

import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useEnquiry } from '../enquiry/enquiry-provider'
import { useLocale } from '../locale-provider'

export function FinalCta() {
  const { t } = useLocale()
  const { openEnquiry } = useEnquiry()

  return (
    <section id="signup" aria-labelledby="cta-title" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="relative flex flex-col items-start gap-6 overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div
            aria-hidden="true"
            className="mesh-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_60%)]"
          />
          <div className="relative flex max-w-xl flex-col gap-3">
            <h2 id="cta-title" className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              {t.cta.title}
            </h2>
            <p className="text-muted-foreground">{t.cta.body}</p>
          </div>
          <div id="contact" className="relative flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={() => openEnquiry({ pack: 0, mode: 'account' })}
              className={cn(buttonVariants(), 'h-11 px-5')}
            >
              {t.cta.primary}
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => openEnquiry({ mode: 'sales' })}
              className={cn(buttonVariants({ variant: 'outline' }), 'h-11 px-5')}
            >
              {t.cta.secondary}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
