'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { LinemeshLogo } from '@/components/brand/logo'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from './language-switcher'
import { useLocale } from './locale-provider'

export function SiteHeader() {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#platform', label: t.nav.platform },
    { href: '#credits', label: t.nav.credits },
    { href: '#subsellers', label: t.nav.subsellers },
    { href: '#faq', label: t.nav.faq },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6">
        <a href="#top" className="shrink-0" aria-label="Linemesh">
          <LinemeshLogo />
        </a>

        <nav aria-label="Primary" className="hidden min-w-0 lg:flex">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <a
            href="#signin"
            className={cn(buttonVariants({ variant: 'ghost' }), 'hidden h-9 px-3 xl:inline-flex')}
          >
            {t.nav.signIn}
          </a>
          <a
            href="#credits"
            className={cn(buttonVariants(), 'hidden h-9 px-4 sm:inline-flex')}
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t.nav.menu}
            className={cn(buttonVariants({ variant: 'outline', size: 'icon-lg' }), 'lg:hidden')}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-2 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <LanguageSwitcher className="self-start sm:hidden" />
            <div className="flex flex-wrap gap-2 sm:hidden">
              <a href="#signin" className={cn(buttonVariants({ variant: 'outline' }), 'h-10 flex-1 px-4')}>
                {t.nav.signIn}
              </a>
              <a
                href="#credits"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants(), 'h-10 flex-1 px-4')}
              >
                {t.nav.cta}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
