'use client'

import { LinemeshLogo } from '@/components/brand/logo'
import { useLocale } from './locale-provider'

const productHrefs = ['#platform', '#credits', '#subsellers', '#faq']
const companyHrefs = ['#about', '#contact', '#terms', '#privacy']

export function SiteFooter() {
  const { t } = useLocale()

  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="flex max-w-sm flex-col gap-3">
            <LinemeshLogo />
            <p className="text-sm text-muted-foreground">{t.footer.tagline}</p>
          </div>
          <div className="flex gap-16">
            {[
              { title: t.footer.product, links: t.footer.productLinks, hrefs: productHrefs },
              { title: t.footer.company, links: t.footer.companyLinks, hrefs: companyHrefs },
            ].map((group) => (
              <nav key={group.title} aria-label={group.title} className="flex flex-col gap-3">
                <p className="text-sm font-medium">{group.title}</p>
                <ul className="flex flex-col gap-2">
                  {group.links.map((label, i) => (
                    <li key={label}>
                      <a
                        href={group.hrefs[i]}
                        className="text-sm whitespace-nowrap text-muted-foreground hover:text-foreground"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:justify-between md:gap-8">
          <p className="max-w-2xl leading-relaxed">{t.footer.compliance}</p>
          <p className="shrink-0">
            {'© 2026 Linemesh. '}
            {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
