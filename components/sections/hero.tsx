'use client'

import { ArrowRight, Check } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useLocale } from '../locale-provider'
import Image from 'next/image'

export function Hero() {
  const { t, intl } = useLocale()
  const nf = new Intl.NumberFormat(intl, { maximumFractionDigits: 1 })

  const stats = [
    { value: '4', label: t.stats[0] },
    { value: '4', label: t.stats[1], hint: 'L0–L3' },
    { value: `${nf.format(99.9)}%`, label: t.stats[2] },
    { value: '5', label: t.stats[3] },
  ]

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="mesh-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-14 px-4 pt-16 pb-12 sm:px-6 lg:pt-24">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center">
          <div className="flex flex-1 flex-col gap-6">
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
              {t.hero.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]"
            >
              {t.hero.title}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{t.hero.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#credits" className={cn(buttonVariants(), 'h-11 px-5 text-sm')}>
                {t.hero.primary}
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </a>
              <a href="#credits" className={cn(buttonVariants({ variant: 'outline' }), 'h-11 px-5 text-sm')}>
                {t.hero.secondary}
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {t.hero.trust.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="size-4 text-signal" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full max-w-lg flex-1 lg:max-w-none">
            <div className="overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/40">
              <Image
                src="/images/panel-dashboard.png"
                width={2103}
                height={1091}
                alt={t.showcase.tabs.dashboard}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 bg-background px-5 py-5">
              <dt className="order-2 text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="order-1 flex items-baseline gap-2 font-mono text-2xl font-semibold">
                {stat.value}
                {'hint' in stat && stat.hint && (
                  <span className="text-xs font-medium whitespace-nowrap text-primary">{stat.hint}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
