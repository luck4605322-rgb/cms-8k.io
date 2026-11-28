'use client'

import Link from 'next/link'
import { locales } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useLocale } from './locale-provider'

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t } = useLocale()

  return (
    <nav
      aria-label={t.nav.language}
      className={cn(
        'inline-flex shrink-0 items-center rounded-lg border border-border bg-card p-0.5',
        className,
      )}
    >
      {locales.map((l) => {
        const active = l.code === locale
        return (
          <Link
            key={l.code}
            href={`/${l.code}`}
            hrefLang={l.code}
            lang={l.code}
            title={l.name}
            aria-label={l.name}
            aria-current={active ? 'page' : undefined}
            scroll={false}
            className={cn(
              'inline-flex h-7 w-9 items-center justify-center rounded-md font-mono text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
              active
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
            )}
          >
            {l.label}
          </Link>
        )
      })}
    </nav>
  )
}
