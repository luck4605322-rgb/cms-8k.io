'use client'

import { ArrowDown, ArrowUp, Check, Info, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

type Access = 'y' | 's' | 'n'

const MATRIX: Access[][] = [
  ['y', 's', 'n', 'n'],
  ['y', 'y', 'n', 'n'],
  ['y', 'y', 's', 'n'],
  ['y', 's', 's', 'n'],
  ['y', 's', 's', 'n'],
]

export function Hierarchy() {
  const { t } = useLocale()
  const tiers = t.hierarchy.tiers
  const h = t.hierarchyPlus

  return (
    <section id="subsellers" aria-labelledby="subsellers-title" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          id="subsellers-title"
          eyebrow={t.hierarchy.eyebrow}
          title={t.hierarchy.title}
          subtitle={t.hierarchy.subtitle}
        />

        <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
          <ol className="grid gap-px bg-border md:grid-cols-4">
            {tiers.map((tier, i) => (
              <li key={tier.name} className="relative flex gap-4 bg-card p-5 md:flex-col md:gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'flex size-10 shrink-0 items-center justify-center rounded-full border font-mono text-sm font-semibold',
                      i === 0
                        ? 'border-primary bg-primary text-primary-foreground'
                        : i === tiers.length - 1
                          ? 'border-border bg-background text-muted-foreground'
                          : 'border-primary/50 bg-background text-primary',
                    )}
                  >
                    {`L${i}`}
                  </span>
                  {i < tiers.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-gradient-to-r from-primary/60 to-border md:block"
                    />
                  )}
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="font-semibold tracking-tight">{tier.name}</h3>
                    <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] tracking-wider whitespace-nowrap text-muted-foreground uppercase">
                      {h.roles[i]}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{tier.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="grid gap-px border-t border-border bg-border sm:grid-cols-2">
            <p className="flex items-center gap-3 bg-background/60 px-5 py-3.5 text-sm">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary">
                <ArrowDown className="size-4" aria-hidden="true" />
              </span>
              {h.flowDown}
            </p>
            <p className="flex items-center gap-3 bg-background/60 px-5 py-3.5 text-sm">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-signal/15 text-signal">
                <ArrowUp className="size-4" aria-hidden="true" />
              </span>
              {h.flowUp}
            </p>
          </div>
        </div>

        <div id="permissions" className="flex scroll-mt-24 flex-col overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex flex-col gap-3 border-b border-border px-5 py-5 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-1.5">
              <h3 className="text-lg font-semibold tracking-tight">{h.matrixTitle}</h3>
              <p className="text-sm text-muted-foreground">{h.matrixSubtitle}</p>
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <AccessIcon value="y" />
                {h.legend.yes}
              </li>
              <li className="flex items-center gap-1.5">
                <AccessIcon value="s" />
                {h.legend.scoped}
              </li>
              <li className="flex items-center gap-1.5">
                <AccessIcon value="n" />
                {h.legend.no}
              </li>
            </ul>
          </div>
          <table className="w-full table-fixed text-sm">
            <caption className="sr-only">{h.matrixTitle}</caption>
            <thead>
              <tr className="border-b border-border bg-background/40 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                <th scope="col" className="w-[44%] px-5 py-2.5 text-left font-normal sm:px-6">
                  {h.capability}
                </th>
                {tiers.map((tier, i) => (
                  <th key={tier.name} scope="col" className="px-1 py-2.5 text-center font-normal">
                    <span aria-hidden="true">{`L${i}`}</span>
                    <span className="sr-only">{tier.name}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {h.capabilities.map((capability, row) => (
                <tr key={capability} className="border-b border-border last:border-b-0">
                  <th scope="row" className="px-5 py-3 text-left font-normal sm:px-6">
                    {capability}
                  </th>
                  {MATRIX[row].map((value, col) => (
                    <td key={col} className="px-1 py-3 text-center">
                      <span className="inline-flex">
                        <AccessIcon value={value} />
                        <span className="sr-only">
                          {value === 'y' ? h.legend.yes : value === 's' ? h.legend.scoped : h.legend.no}
                        </span>
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          {t.hierarchy.note}
        </p>
      </div>
    </section>
  )
}

function AccessIcon({ value }: { value: Access }) {
  if (value === 'y')
    return (
      <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
        <Check className="size-3" strokeWidth={3} />
      </span>
    )
  if (value === 's')
    return (
      <span
        className="flex size-5 items-center justify-center rounded-full border border-primary/60 text-primary"
        aria-hidden="true"
      >
        <span className="size-1.5 rounded-full bg-primary" />
      </span>
    )
  return (
    <span className="flex size-5 items-center justify-center rounded-full border border-border text-muted-foreground" aria-hidden="true">
      <Minus className="size-3" />
    </span>
  )
}
