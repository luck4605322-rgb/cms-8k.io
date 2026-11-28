'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { dictionaries, locales, type Dictionary, type Locale } from '@/lib/i18n'
import { pageMeta } from '@/lib/i18n/meta'

type LocaleContextValue = {
  locale: Locale
  intl: string
  t: Dictionary
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en')

  // Keep the document language in sync for screen readers and hyphenation
  useEffect(() => {
    document.documentElement.lang = locale
    const meta = pageMeta[locale]
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [locale])

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      intl: locales.find((l) => l.code === locale)?.intl ?? 'en-IE',
      t: dictionaries[locale],
      setLocale,
    }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider')
  return ctx
}
