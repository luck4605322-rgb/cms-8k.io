'use client'

import { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

type Tab = 'dashboard' | 'lines'

const screenshots: Record<Tab, { src: string; width: number; height: number }> = {
  dashboard: { src: '/images/panel-dashboard.png', width: 2103, height: 1091 },
  lines: { src: '/images/panel-userlist.png', width: 2091, height: 1093 },
}

export function ConsoleShowcase() {
  const { t } = useLocale()
  const s = t.showcase
  const [tab, setTab] = useState<Tab>('dashboard')
  const shot = screenshots[tab]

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
                aria-controls="console-panel"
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

        <figure
          id="console-panel"
          role="tabpanel"
          aria-labelledby={`console-tab-${tab}`}
          className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/40"
        >
          <Image
            key={shot.src}
            src={shot.src}
            alt={`${s.title} — ${s.tabs[tab]}`}
            width={shot.width}
            height={shot.height}
            unoptimized
            sizes="(min-width: 1280px) 1232px, 100vw"
            className="block h-auto w-full"
            priority={tab === 'dashboard'}
          />
        </figure>
      </div>
    </section>
  )
}
