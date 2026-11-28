'use client'

import { Building2, Coins, CreditCard, FileSearch, Infinity as InfinityIcon, ListChecks, Lock } from 'lucide-react'
import { billing } from '@/lib/i18n/billing'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

const methodIcons = [CreditCard, Coins, Building2]
const ruleIcons = [InfinityIcon, ListChecks, Lock, FileSearch]

export function Billing() {
  const { locale } = useLocale()
  const b = billing[locale]

  return (
    <section id="billing" aria-labelledby="billing-title" className="scroll-mt-20 border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 sm:px-6 md:py-24">
        <SectionHeading id="billing-title" eyebrow={b.eyebrow} title={b.title} subtitle={b.intro} />

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card/90 p-6 backdrop-blur-sm lg:col-span-2">
            <div className="flex flex-col gap-1">
              <h3 className="text-base font-semibold">{b.methodsTitle}</h3>
              <p className="text-sm text-muted-foreground">{b.methodsNote}</p>
            </div>
            <ul className="flex flex-col divide-y divide-border">
              {b.methods.map((m, i) => {
                const Icon = methodIcons[i]
                return (
                  <li key={m.name} className="flex gap-3 py-4 first:pt-2 last:pb-0">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="flex min-w-0 flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-sm font-medium">{m.name}</span>
                        <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] whitespace-nowrap text-muted-foreground">
                          {m.tag}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">{m.detail}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card/90 p-6 backdrop-blur-sm lg:col-span-3">
            <h3 className="text-base font-semibold">{b.rulesTitle}</h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {b.rules.map((r, i) => {
                const Icon = ruleIcons[i]
                return (
                  <li key={r.title} className="flex flex-col gap-2 rounded-lg border border-border bg-background/60 p-4">
                    <div className="flex items-center gap-2">
                      <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span className="text-sm font-medium">{r.title}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">{b.footnote}</p>
      </div>
    </section>
  )
}
