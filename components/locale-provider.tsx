'use client'

import { createContext, useContext, useMemo } from 'react'
import { dictionaries, locales, type Dictionary, type Locale } from '@/lib/i18n'

type LocaleContextValue = {
  locale: Locale
  intl: string
  t: Dictionary
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      intl: locales.find((l) => l.code === locale)?.intl ?? 'en-IE',
      t: dictionaries[locale],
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
