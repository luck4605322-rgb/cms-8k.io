'use client'

import { siteLinks } from '@/lib/site-links'
import { useEnquiry } from './enquiry/enquiry-provider'
import { useLocale } from './locale-provider'

export function SignInLink({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const { t } = useLocale()
  const { openEnquiry } = useEnquiry()

  if (siteLinks.panel) {
    return (
      <a href={siteLinks.panel} className={className} onClick={onNavigate}>
        {t.nav.signIn}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onNavigate?.()
        openEnquiry({ mode: 'account' })
      }}
    >
      {t.nav.signIn}
    </button>
  )
}
