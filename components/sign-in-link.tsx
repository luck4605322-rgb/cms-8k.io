'use client'

import { GENERAL_MESSAGE, whatsappUrl } from '@/lib/contact'
import { siteLinks } from '@/lib/site-links'
import { useLocale } from './locale-provider'

export function SignInLink({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const { t } = useLocale()
  const external = !siteLinks.panel

  return (
    <a
      href={siteLinks.panel || whatsappUrl(GENERAL_MESSAGE)}
      className={className}
      onClick={onNavigate}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {t.nav.signIn}
    </a>
  )
}
