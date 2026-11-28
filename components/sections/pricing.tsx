'use client'

import { ArrowRight, Check, Minus } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { creditPacks, fill } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useEnquiry } from '../enquiry/enquiry-provider'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

function StatusIcon({ included, label }: { included: boolean; label: string }) {
  return (
    <span className="inline-flex items-center justify-center">
      {included ? (
        <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
        </span>
      ) : (
        <span className="flex size-5 items-center justify-center rounded-full border border-border text-muted-foreground">
          <Minus className="size-3" aria-hidden="true" />
        </span>
      )}
      {label && <span className="sr-only">{label}</span>}
    </span>
  )
}

const POPULAR_INDEX = 1
const BEST_UNIT_INDEX = 2

export function Pricing() {
  const { t, intl } = useLocale()
  const { openEnquiry } = useEnquiry()
  const money = new Intl.NumberFormat(intl, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
  const unit = new Intl.NumberFormat(intl, { style: 'currency', currency: 'USD', minimumFractionDigits: 2 })
  const count = new Intl.NumberFormat(intl)
  const p = t.pricingPlus
  const base = creditPacks[0]

  const yes = <StatusIcon included label={p.included} />
  const no = <StatusIcon included={false} label={p.notIncluded} />
  const compareRows: { label: string; values: React.ReactNode[] }[] = [
    { label: p.rows[0], values: creditPacks.map((pack) => count.format(pack.credits)) },
    { label: p.rows[1], values: creditPacks.map((pack) => money.format(pack.price)) },
    { label: p.rows[2], values: creditPacks.map((pack) => unit.format(pack.price / pack.credits)) },
    { label: p.rows[3], values: [no, count.format(10), count.format(50)] },
    { label: p.rows[4], values: [no, yes, yes] },
    { label: p.rows[5], values: [no, no, yes] },
    { label: p.rows[6], values: [no, no, yes] },
  ]

  return (
    <section id="credits" aria-labelledby="credits-title" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          id="credits-title"
          eyebrow={t.pricing.eyebrow}
          title={t.pricing.title}
          subtitle={t.pricing.subtitle}
        />

        <ul className="grid gap-4 md:grid-cols-3 md:items-stretch">
          {creditPacks.map((pack, i) => {
            const tier = t.pricing.tiers[i]
            const popular = i === POPULAR_INDEX
            const multiple = pack.credits / base.credits
            const saving = base.price * multiple - pack.price
            const badge = popular ? t.pricing.popular : i === BEST_UNIT_INDEX ? p.bestUnit : p.entry
            return (
              <li
                key={pack.credits}
                className={cn(
                  'relative flex flex-col overflow-hidden rounded-xl border bg-card',
                  popular
                    ? 'border-primary shadow-[0_0_0_1px_var(--primary),0_24px_60px_-24px_rgb(201_169_110/0.35)] md:-my-3'
                    : 'border-border',
                )}
              >
                {popular && (
                  <span aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-primary/40 via-primary to-primary/40" />
                )}
                <div className={cn('flex flex-1 flex-col gap-6 p-6', popular && 'md:py-8')}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold">{tier.name}</h3>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
                        popular
                          ? 'bg-primary text-primary-foreground'
                          : i === BEST_UNIT_INDEX
                            ? 'border border-primary/40 text-primary'
                            : 'border border-border text-muted-foreground',
                      )}
                    >
                      {badge}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <p className="font-mono text-sm text-muted-foreground">
                      {count.format(pack.credits)} {t.pricing.credits}
                    </p>
                    <p className="font-mono text-4xl font-semibold tracking-tight">{money.format(pack.price)}</p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <p className="text-sm whitespace-nowrap text-muted-foreground">
                        <span className="font-mono text-foreground">{unit.format(pack.price / pack.credits)}</span>{' '}
                        {t.pricing.perCredit}
                      </p>
                      {saving > 0 && (
                        <span className="rounded-md bg-signal/10 px-2 py-0.5 text-xs whitespace-nowrap text-signal">
                          {fill(p.saves, { amount: money.format(saving), n: count.format(multiple) })}
                        </span>
                      )}
                    </div>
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

                  <button
                    type="button"
                    onClick={() => openEnquiry({ pack: i as 0 | 1 | 2, mode: 'account' })}
                    className={cn(buttonVariants({ variant: popular ? 'default' : 'outline' }), 'h-10 w-full px-4')}
                  >
                    {t.pricing.cta}
                    <ArrowRight data-icon="inline-end" aria-hidden="true" />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border px-5 py-4 sm:px-6">
              <h3 className="text-base font-semibold">{p.compareTitle}</h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground" aria-hidden="true">
                <li className="flex items-center gap-1.5 whitespace-nowrap">
                  <StatusIcon included label="" />
                  {p.included}
                </li>
                <li className="flex items-center gap-1.5 whitespace-nowrap">
                  <StatusIcon included={false} label="" />
                  {p.notIncluded}
                </li>
              </ul>
            </div>
            <table className="w-full table-fixed text-sm">
              <caption className="sr-only">{p.compareTitle}</caption>
              <thead>
                <tr className="border-b border-border bg-background/40 text-xs text-muted-foreground">
                  <th scope="col" className="w-[40%] px-4 py-2.5 text-left font-normal sm:w-[34%] sm:px-6">
                    {p.feature}
                  </th>
                  {t.pricing.tiers.map((tier, i) => (
                    <th
                      key={tier.name}
                      scope="col"
                      className={cn(
                        'px-1 py-2.5 text-center font-medium',
                        i === POPULAR_INDEX ? 'text-primary' : 'text-foreground',
                      )}
                    >
                      <span className="font-mono sm:hidden" aria-hidden="true">
                        {count.format(creditPacks[i].credits)}
                      </span>
                      <span className="sr-only sm:not-sr-only">{tier.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.label} className="border-b border-border last:border-b-0">
                    <th
                      scope="row"
                      className="px-4 py-2.5 text-left text-xs leading-snug font-normal break-words hyphens-auto text-muted-foreground sm:px-6 sm:text-sm"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td
                        key={i}
                        className={cn(
                          'px-1 py-2.5 text-center font-mono text-xs sm:text-sm',
                          i === POPULAR_INDEX && 'bg-primary/5',
                        )}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            id="volume"
            className="relative flex scroll-mt-24 flex-col gap-5 overflow-hidden rounded-xl border border-primary/40 bg-card p-6"
          >
            <div
              aria-hidden="true"
              className="mesh-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
            />
            <div className="relative flex flex-col gap-2">
              <p className="font-mono text-xs font-medium tracking-widest text-primary uppercase">{p.volumeEyebrow}</p>
              <h3 className="text-xl font-semibold tracking-tight text-balance">{p.volumeTitle}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.volumeBody}</p>
            </div>
            <ul className="relative flex flex-col gap-2">
              {p.volumePoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm">
                  <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openEnquiry({ pack: 'custom', mode: 'sales' })}
              className={cn(buttonVariants({ variant: 'outline' }), 'relative mt-auto h-10 w-full px-4')}
            >
              {p.volumeCta}
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">{t.pricing.note}</p>
      </div>
    </section>
  )
}
