'use client'

import { useState } from 'react'
import {
  AlertTriangle,
  BarChart3,
  Boxes,
  Coins,
  LayoutDashboard,
  ListTree,
  Plus,
  Radio,
  Search,
  ScrollText,
  Users,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { LinemeshLogo } from '../brand/logo'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

const monthly = [
  { new: 30, renew: 95, trial: 250 },
  { new: 10, renew: 90, trial: 265 },
  { new: 25, renew: 160, trial: 690 },
  { new: 90, renew: 215, trial: 720 },
  { new: 115, renew: 345, trial: 830 },
  { new: 95, renew: 285, trial: 670 },
]

const topSubsellers = [
  { name: 'sub-north', share: 46 },
  { name: 'sub-iberia', share: 22 },
  { name: 'sub-dach', share: 14 },
  { name: 'sub-benelux', share: 11 },
  { name: 'sub-alpine', share: 7 },
]

const lines = [
  { user: 'lm_7f2a91', format: 'Xtream', expires: '2026-12-10', bouquet: 'Europe Base', sub: 'sub-north', online: true, country: 'FR' },
  { user: 'lm_3c8d04', format: 'M3U', expires: '2026-12-10', bouquet: 'Europe Plus', sub: 'sub-north', online: true, country: 'FR' },
  { user: 'lm_a91e55', format: 'MAG', expires: '2027-11-09', bouquet: 'Europe Base', sub: 'sub-dach', online: true, country: 'DE' },
  { user: 'lm_5b0c17', format: 'E2', expires: '2027-11-08', bouquet: 'Nordic', sub: 'sub-north', online: false, country: 'IE' },
  { user: 'lm_e4f930', format: 'Xtream', expires: '2027-11-07', bouquet: 'Iberia', sub: 'sub-iberia', online: true, country: 'ES' },
  { user: 'lm_09d2bb', format: 'M3U', expires: '2027-02-04', bouquet: 'Europe Plus', sub: 'sub-benelux', online: true, country: 'NL' },
  { user: 'lm_c6a1f8', format: 'MAG', expires: '2026-12-03', bouquet: 'Alpine', sub: 'sub-alpine', online: false, country: 'IT' },
] as const

const navIcons = [LayoutDashboard, ListTree, Boxes, Users, Coins, ScrollText]

type Tab = 'dashboard' | 'lines'

export function ConsoleShowcase() {
  const { t, intl } = useLocale()
  const s = t.showcase
  const [tab, setTab] = useState<Tab>('dashboard')

  return (
    <section id="console" aria-labelledby="console-title" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="console-title" eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
          <div role="tablist" aria-label={s.title} className="flex shrink-0 rounded-lg border border-border bg-card p-1">
            {(['dashboard', 'lines'] as const).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                id={`console-tab-${key}`}
                aria-selected={tab === key}
                aria-controls={`console-panel-${key}`}
                onClick={() => setTab(key)}
                className={cn(
                  'rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                  tab === key ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {s.tabs[key]}
              </button>
            ))}
          </div>
        </div>

        <figure className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/40">
            <div className="flex min-h-[560px]">
              <aside className="hidden w-52 shrink-0 flex-col gap-6 border-r border-border bg-background/60 p-4 lg:flex">
                <LinemeshLogo className="h-6" />
                <nav aria-label={s.title}>
                  <ul className="flex flex-col gap-1">
                    {s.sidebar.map((label, i) => {
                      const Icon = navIcons[i] ?? LayoutDashboard
                      const active = (tab === 'dashboard' && i === 0) || (tab === 'lines' && i === 1)
                      return (
                        <li key={label}>
                          <span
                            className={cn(
                              'flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm',
                              active ? 'bg-primary/15 text-foreground' : 'text-muted-foreground',
                            )}
                          >
                            <Icon className="size-4 shrink-0" aria-hidden="true" />
                            <span className="truncate">{label}</span>
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
              </aside>

              <div
                role="tabpanel"
                id={`console-panel-${tab}`}
                aria-labelledby={`console-tab-${tab}`}
                className="flex min-w-0 flex-1 flex-col"
              >
                {tab === 'dashboard' ? <DashboardView intl={intl} /> : <LinesView />}
              </div>
            </div>
          </div>
          <figcaption className="text-xs text-muted-foreground">{s.note}</figcaption>
        </figure>
      </div>
    </section>
  )
}

function DashboardView({ intl }: { intl: string }) {
  const { t } = useLocale()
  const s = t.showcase
  const nf = new Intl.NumberFormat(intl)
  const monthFmt = new Intl.DateTimeFormat(intl, { month: 'short' })
  const max = Math.max(...monthly.map((m) => m.trial))

  const kpis = [
    { label: s.kpis[0], value: 1402, icon: Radio, tone: 'bg-primary' },
    { label: s.kpis[1], value: 177, icon: BarChart3, tone: 'bg-signal' },
    { label: s.kpis[2], value: 38, icon: Users, tone: 'bg-primary/50' },
    { label: s.kpis[3], value: 38, icon: AlertTriangle, tone: 'bg-orange-300/80' },
  ]

  const series = [
    { key: 'new', label: s.legend[0], color: 'bg-foreground/45' },
    { key: 'renew', label: s.legend[1], color: 'bg-primary' },
    { key: 'trial', label: s.legend[2], color: 'bg-signal' },
  ] as const

  return (
    <div className="flex flex-col gap-5 p-4 sm:p-6">
      <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="relative flex min-w-0 flex-col gap-2 overflow-hidden rounded-lg border border-border bg-background/60 p-4">
            <div className="flex items-start justify-between gap-2">
              <dt className="truncate text-xs text-muted-foreground" title={k.label}>
                {k.label}
              </dt>
              <k.icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </div>
            <dd className="font-mono text-2xl font-semibold">{nf.format(k.value)}</dd>
            <span aria-hidden="true" className={cn('absolute inset-x-0 bottom-0 h-0.5', k.tone)} />
          </div>
        ))}
      </dl>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-background/60 p-4 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-medium">{s.chartTitle}</h3>
            <ul className="flex flex-wrap gap-3">
              {series.map((sr) => (
                <li key={sr.key} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span aria-hidden="true" className={cn('size-2 rounded-sm', sr.color)} />
                  {sr.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex h-56 items-end gap-2 border-b border-border sm:gap-4" role="img" aria-label={s.chartTitle}>
            {monthly.map((m, i) => (
              <div key={i} className="flex h-full flex-1 flex-col justify-end gap-2">
                <div className="flex h-full items-end justify-center gap-1">
                  {series.map((sr) => (
                    <span
                      key={sr.key}
                      className={cn('w-full max-w-4 rounded-t-sm', sr.color)}
                      style={{ height: `${Math.max((m[sr.key] / max) * 100, 2)}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 sm:gap-4">
            {monthly.map((_, i) => (
              <span key={i} className="flex-1 text-center font-mono text-[11px] text-muted-foreground capitalize">
                {monthFmt.format(new Date(2026, 5 + i, 1))}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-lg border border-border bg-background/60 p-4">
          <h3 className="text-sm font-medium">{s.topTitle}</h3>
          <ol className="flex flex-col gap-3">
            {topSubsellers.map((sub) => (
              <li key={sub.name} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span>{sub.name}</span>
                  <span className="text-muted-foreground">{sub.share}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${sub.share}%` }} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

const formatStyles: Record<string, string> = {
  Xtream: 'border-primary/40 text-primary',
  M3U: 'border-signal/40 text-signal',
  MAG: 'border-foreground/25 text-foreground/80',
  E2: 'border-border text-foreground',
}

function LinesView() {
  const { t } = useLocale()
  const s = t.showcase

  return (
    <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-medium">{s.tabs.lines}</h3>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium whitespace-nowrap text-primary-foreground">
          <Plus className="size-3.5" aria-hidden="true" />
          {s.table.addNew}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="flex min-w-48 flex-1 items-center gap-2 rounded-md border border-border bg-background/60 px-3 py-2 text-xs text-muted-foreground">
          <Search className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{s.table.search}</span>
        </div>
        <span className="rounded-md border border-border bg-background/60 px-3 py-2 text-xs whitespace-nowrap text-muted-foreground">
          {s.table.all}
        </span>
        <span className="rounded-md border border-border bg-background/60 px-3 py-2 text-xs whitespace-nowrap text-muted-foreground">
          {s.status.online}
        </span>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="bg-background/80 text-muted-foreground">
            <tr>
              {s.table.cols.map((c) => (
                <th key={c} scope="col" className="px-3 py-2.5 font-medium whitespace-nowrap">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {lines.map((l) => (
              <tr key={l.user} className="hover:bg-secondary/40">
                <td className="px-3 py-2.5 font-mono">{l.user}</td>
                <td className="px-3 py-2.5">
                  <span className={cn('rounded border px-1.5 py-0.5 font-mono text-[11px]', formatStyles[l.format])}>
                    {l.format}
                  </span>
                </td>
                <td className="px-3 py-2.5 font-mono whitespace-nowrap">{l.expires}</td>
                <td className="px-3 py-2.5 whitespace-nowrap">{l.bouquet}</td>
                <td className="px-3 py-2.5 font-mono text-muted-foreground">{l.sub}</td>
                <td className="px-3 py-2.5">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] whitespace-nowrap',
                      l.online ? 'bg-signal/10 text-signal' : 'bg-secondary text-muted-foreground',
                    )}
                  >
                    <span aria-hidden="true" className={cn('size-1.5 rounded-full', l.online ? 'bg-signal' : 'bg-muted-foreground')} />
                    {l.online ? s.status.online : s.status.offline}
                  </span>
                </td>
                <td className="px-3 py-2.5 font-mono">{l.online ? '1/1' : '0/1'}</td>
                <td className="px-3 py-2.5 font-mono text-muted-foreground">{l.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
