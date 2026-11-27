'use client'

import { Info } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

export function Hierarchy() {
  const { t } = useLocale()
  const tiers = t.hierarchy.tiers

  return (
    <section id="subsellers" aria-labelledby="subsellers-title" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          id="subsellers-title"
          eyebrow={t.hierarchy.eyebrow}
          title={t.hierarchy.title}
          subtitle={t.hierarchy.subtitle}
        />

        <ol className="relative grid gap-4 md:grid-cols-4 md:gap-0">
          <span
            aria-hidden="true"
            className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-primary via-primary/60 to-border md:block"
          />
          <span
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-5 w-px bg-gradient-to-b from-primary via-primary/60 to-border md:hidden"
          />
          {tiers.map((tier, i) => (
            <li key={tier.name} className="relative flex gap-4 md:flex-col md:items-center md:px-4 md:text-center">
              <span
                className={cn(
                  'relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-semibold',
                  i === 0
                    ? 'border-primary bg-primary text-primary-foreground'
                    : i === tiers.length - 1
                      ? 'border-border bg-card text-muted-foreground'
                      : 'border-primary/50 bg-background text-primary',
                )}
              >
                {`L${i}`}
              </span>
              <div className="flex flex-col gap-1.5 pb-2 md:pt-2">
                <h3 className="font-semibold tracking-tight">{tier.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{tier.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          {t.hierarchy.note}
        </p>
      </div>
    </section>
  )
}
