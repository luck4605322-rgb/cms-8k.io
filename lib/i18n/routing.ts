import { locales, type Locale } from '.'

export const defaultLocale: Locale = 'en'

export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  de: 'de_DE',
  fr: 'fr_FR',
  es: 'es_ES',
  it: 'it_IT',
}

export function localeAlternates(): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [l.code, `/${l.code}`])),
    'x-default': `/${defaultLocale}`,
  }
}
