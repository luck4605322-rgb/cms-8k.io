'use client'

import { Coins, Layers, Network, Rows3 } from 'lucide-react'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

const icons = [Coins, Rows3, Layers, Network]
const formatNames = ['M3U', 'Xtream', 'MAG', 'E2']

export function Platform() {
  const { t } = useLocale()

  return (
    <section id="platform" aria-labelledby="platform-title" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          id="platform-title"
          eyebrow={t.platform.eyebrow}
          title={t.platform.title}
          subtitle={t.platform.subtitle}
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.platform.items.map((item, i) => {
            const Icon = icons[i]
            return (
              <li key={i} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
                <span className="flex size-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            )
          })}
        </ul>

        <div className="flex flex-col gap-8 rounded-xl border border-border bg-card/50 p-6 sm:p-8 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-2 lg:w-80 lg:shrink-0">
            <p className="font-mono text-xs font-medium tracking-widest text-primary uppercase">
              {t.formats.eyebrow}
            </p>
            <h3 className="text-xl font-semibold tracking-tight text-balance">{t.formats.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{t.formats.subtitle}</p>
          </div>
          <ul className="grid flex-1 gap-3 sm:grid-cols-2">
            {formatNames.map((name, i) => (
              <li key={name} className="flex flex-col gap-2 rounded-lg border border-border bg-background p-4">
                <span className="self-start rounded-md bg-secondary px-2 py-1 font-mono text-xs font-semibold text-foreground">
                  {name}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">{t.formats.items[i]}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
