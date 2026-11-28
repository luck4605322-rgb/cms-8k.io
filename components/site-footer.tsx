'use client'

import { ArrowRight, Clock } from 'lucide-react'
import { LinemeshLogo } from '@/components/brand/logo'
import { SITE_DOMAIN, SITE_URL } from '@/lib/site-config'
import { buttonVariants } from '@/components/ui/button'
import { siteLinks } from '@/lib/site-links'
import { cn } from '@/lib/utils'
import { useEnquiry } from './enquiry/enquiry-provider'
import { useLocale } from './locale-provider'

const productHrefs = ['#platform', '#credits', '#subsellers', '#faq']
const resourceHrefs = ['#formats', '#console', '#permissions', '#volume', '#billing']
const companyHrefs = ['#platform', '', siteLinks.terms, siteLinks.privacy]

export function SiteFooter() {
  const { t } = useLocale()
  const { openEnquiry } = useEnquiry()
  const f = t.footerPlus

  const groups = [
    { title: t.footer.product, links: t.footer.productLinks, hrefs: productHrefs },
    { title: f.resources, links: f.resourceLinks, hrefs: resourceHrefs },
  ]

  return (
    <footer className="bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.3fr]">
          <div className="flex flex-col gap-4">
            <LinemeshLogo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{t.footer.tagline}</p>
            <ul className="flex flex-wrap gap-1.5">
              {f.badges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-md border border-border bg-card px-2 py-1 font-mono text-[11px] whitespace-nowrap text-muted-foreground"
                >
                  {badge}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 md:contents">
            {groups.map((group) => (
              <nav key={group.title} aria-label={group.title} className="flex min-w-0 flex-col gap-3">
                <p className="font-mono text-xs tracking-widest text-foreground uppercase">{group.title}</p>
                <ul className="flex flex-col gap-2.5">
                  {group.links.map((label, i) => (
                    <li key={label}>
                      <a href={group.hrefs[i]} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 md:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-xs tracking-widest text-primary uppercase">{f.deskTitle}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.deskBody}</p>
            </div>
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
              {f.hours}
            </p>
            <button
              type="button"
              onClick={() => openEnquiry({ mode: 'sales' })}
              className={cn(buttonVariants(), 'h-10 w-full px-4')}
            >
              {f.deskCta}
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <p className="max-w-2xl leading-relaxed">{t.footer.compliance}</p>
          <div className="flex flex-col gap-3 lg:items-end">
            <nav aria-label={t.footer.company}>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {t.footer.companyLinks.map((label, i) => {
                  const linkClass = 'whitespace-nowrap transition-colors hover:text-foreground'
                  if (i === 1) {
                    return (
                      <li key={label}>
                        <button type="button" onClick={() => openEnquiry({ mode: 'sales' })} className={linkClass}>
                          {label}
                        </button>
                      </li>
                    )
                  }
                  if (!companyHrefs[i]) return null
                  return (
                    <li key={label}>
                      <a href={companyHrefs[i]} className={linkClass}>
                        {label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <p className="shrink-0">
              {'© 2026 Strong 8k · '}
              <a href={SITE_URL} className="font-mono text-foreground/80 hover:text-foreground">
                {SITE_DOMAIN}
              </a>
              {'. '}
              {t.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
