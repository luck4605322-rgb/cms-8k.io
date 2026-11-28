'use client'

import { Coins, Layers, Network, Rows3 } from 'lucide-react'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

const icons = [Coins, Rows3, Layers, Network]
const formatNames = ['M3U', 'Xtream', 'MAG', 'E2']

export function Platform() {
  const { t } = useLocale()
  const cols = t.formatsTable.cols

  return (
    <section id="platform" aria-labelledby="platform-title" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          id="platform-title"
          eyebrow={t.platform.eyebrow}
          title={t.platform.title}
          subtitle={t.platform.subtitle}
        />

        <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {t.platform.items.map((item, i) => {
            const Icon = icons[i]
            const mod = t.modules.items[i]
            return (
              <li key={i} className="flex flex-col bg-card">
                <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
                  <span className="font-mono text-xs text-muted-foreground">{`0${i + 1}`}</span>
                  <span className="truncate font-mono text-[11px] tracking-widest text-primary uppercase">{mod.kicker}</span>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  <ul className="flex flex-col gap-2">
                    {mod.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {i === 1 && (
                    <ul className="flex flex-wrap gap-1.5" aria-label={t.formats.eyebrow}>
                      {formatNames.map((name) => (
                        <li
                          key={name}
                          className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] font-medium"
                        >
                          {name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-auto flex items-baseline gap-2 border-t border-border bg-background/40 px-5 py-3.5">
                  <span className="font-mono text-lg font-semibold text-foreground">{mod.metric.value}</span>
                  <span className="text-xs text-muted-foreground">{mod.metric.label}</span>
                </div>
              </li>
            )
          })}
        </ul>

        <div id="formats" className="flex scroll-mt-24 flex-col overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex flex-col gap-2 border-b border-border px-5 py-5 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs font-medium tracking-widest text-primary uppercase">{t.formats.eyebrow}</p>
              <h3 className="text-xl font-semibold tracking-tight text-balance">{t.formats.title}</h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{t.formats.subtitle}</p>
          </div>

          <div role="table" aria-label={t.formats.title} className="flex flex-col">
            <div
              role="row"
              className="hidden grid-cols-[7rem_1.3fr_1fr_1fr_10rem] gap-6 border-b border-border bg-background/40 px-6 py-2.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase lg:grid"
            >
              <span role="columnheader">{cols[0]}</span>
              <span role="columnheader" className="sr-only lg:not-sr-only">
                {''}
              </span>
              <span role="columnheader">{cols[1]}</span>
              <span role="columnheader">{cols[2]}</span>
              <span role="columnheader">{cols[3]}</span>
            </div>
            {formatNames.map((name, i) => {
              const [output, devices, activation] = t.formatsTable.rows[i]
              return (
                <div
                  key={name}
                  role="row"
                  className="grid grid-cols-1 gap-3 border-b border-border px-5 py-4 last:border-b-0 sm:px-6 lg:grid-cols-[7rem_1.3fr_1fr_1fr_10rem] lg:items-center lg:gap-6"
                >
                  <span role="cell" className="self-start">
                    <span className="inline-flex rounded-md border border-primary/30 bg-primary/10 px-2 py-1 font-mono text-xs font-semibold text-primary">
                      {name}
                    </span>
                  </span>
                  <p role="cell" className="text-sm leading-relaxed text-muted-foreground">
                    {t.formats.items[i]}
                  </p>
                  <MobileCell label={cols[1]} value={output} />
                  <MobileCell label={cols[2]} value={devices} />
                  <MobileCell label={cols[3]} value={activation} mono />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function MobileCell({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div role="cell" className="flex items-baseline justify-between gap-4 text-sm lg:block">
      <span className="shrink-0 text-xs text-muted-foreground lg:sr-only">{label}</span>
      <span className={mono ? 'text-right font-mono text-xs text-foreground lg:text-left' : 'text-right text-foreground lg:text-left'}>
        {value}
      </span>
    </div>
  )
}
