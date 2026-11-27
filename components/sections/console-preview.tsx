'use client'

import { cn } from '@/lib/utils'
import { useLocale } from '../locale-provider'

const recentLines = [
  { id: 'LM-20481', format: 'Xtream', months: 12, status: 'active' },
  { id: 'LM-20477', format: 'M3U', months: 3, status: 'active' },
  { id: 'LM-20469', format: 'MAG', months: 1, status: 'trial' },
  { id: 'LM-20455', format: 'E2', months: 6, status: 'expiring' },
] as const

const statusStyles = {
  active: 'bg-signal/10 text-signal',
  trial: 'bg-primary/15 text-primary',
  expiring: 'bg-orange-300/10 text-orange-300',
} as const

export function ConsolePreview() {
  const { t, intl } = useLocale()
  const nf = new Intl.NumberFormat(intl)
  const total = 6000
  const available = 4820

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        <p className="truncate font-mono text-xs text-muted-foreground">{t.panel.title}</p>
      </div>

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-background/60 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm text-muted-foreground">{t.panel.pool}</p>
            <p className="font-mono text-xs text-muted-foreground">
              {nf.format(available)} / {nf.format(total)}
            </p>
          </div>
          <p className="font-mono text-3xl font-semibold tracking-tight">
            {nf.format(available)}{' '}
            <span className="text-sm font-normal text-muted-foreground">{t.panel.available}</span>
          </p>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-secondary"
            role="img"
            aria-label={`${Math.round((available / total) * 100)}% ${t.panel.available}`}
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${(available / total) * 100}%` }} />
          </div>
        </div>

        <dl className="grid grid-cols-3 gap-3">
          {[
            { label: t.panel.allocated, value: nf.format(1180) },
            { label: t.panel.lines, value: nf.format(1342) },
            { label: t.panel.subsellers, value: nf.format(18) },
          ].map((stat) => (
            <div key={stat.label} className="flex min-w-0 flex-col gap-1 rounded-lg border border-border p-3">
              <dt className="truncate text-xs text-muted-foreground" title={stat.label}>
                {stat.label}
              </dt>
              <dd className="font-mono text-lg font-semibold">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-medium text-muted-foreground">{t.panel.recent}</p>
          <ul className="flex flex-col divide-y divide-border rounded-lg border border-border">
            {recentLines.map((line) => (
              <li key={line.id} className="flex items-center gap-3 px-3 py-2.5 text-sm">
                <span className="font-mono text-xs text-foreground">{line.id}</span>
                <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {line.format}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  {line.months} {t.panel.months}
                </span>
                <span
                  className={cn(
                    'ml-auto rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap',
                    statusStyles[line.status],
                  )}
                >
                  {t.panel.status[line.status]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
