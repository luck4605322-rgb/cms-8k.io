'use client'

import { Check } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { creditPacks } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

const POPULAR_INDEX = 1

export function Pricing() {
  const { t, intl } = useLocale()
  const money = new Intl.NumberFormat(intl, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
  const unit = new Intl.NumberFormat(intl, { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 })
  const count = new Intl.NumberFormat(intl)

  return (
    <section id="credits" aria-labelledby="credits-title" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          id="credits-title"
          eyebrow={t.pricing.eyebrow}
          title={t.pricing.title}
          subtitle={t.pricing.subtitle}
        />

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {creditPacks.map((pack, i) => {
            const tier = t.pricing.tiers[i]
            const popular = i === POPULAR_INDEX
            const isLast = i === creditPacks.length - 1
            return (
              <li
                key={pack.credits}
                className={cn(
                  'relative flex flex-col gap-6 rounded-xl border bg-card p-6',
                  popular ? 'border-primary ring-1 ring-primary/40' : 'border-border',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold">{tier.name}</h3>
                  {popular && (
                    <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-primary">
                      {t.pricing.popular}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <p className="font-mono text-sm text-muted-foreground">
                    {count.format(pack.credits)}
                    {isLast ? '+' : ''} {t.pricing.credits}
                  </p>
                  <p className="flex items-baseline gap-2">
                    {isLast && <span className="text-sm text-muted-foreground">{t.pricing.from}</span>}
                    <span className="font-mono text-4xl font-semibold tracking-tight">{money.format(pack.price)}</span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-mono text-foreground">{unit.format(pack.price / pack.credits)}</span>{' '}
                    {t.pricing.perCredit}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">{tier.desc}</p>

                <ul className="flex flex-1 flex-col gap-2.5 border-t border-border pt-5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={isLast ? '#contact' : '#signup'}
                  className={cn(
                    buttonVariants({ variant: popular ? 'default' : 'outline' }),
                    'h-10 w-full px-4',
                  )}
                >
                  {isLast ? t.pricing.contact : t.pricing.cta}
                </a>
              </li>
            )
          })}
        </ul>

        <p className="text-sm text-muted-foreground">{t.pricing.note}</p>
      </div>
    </section>
  )
}
