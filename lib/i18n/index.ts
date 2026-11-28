import { de } from './de'
import { en, type Dictionary as BaseDictionary } from './en'
import { es } from './es'
import { extras, type Extras } from './extras'
import { fr } from './fr'
import { it } from './it'

export const locales = [
  { code: 'en', label: 'EN', name: 'English', intl: 'en-IE' },
  { code: 'de', label: 'DE', name: 'Deutsch', intl: 'de-DE' },
  { code: 'fr', label: 'FR', name: 'Français', intl: 'fr-FR' },
  { code: 'es', label: 'ES', name: 'Español', intl: 'es-ES' },
  { code: 'it', label: 'IT', name: 'Italiano', intl: 'it-IT' },
] as const

export type Locale = (typeof locales)[number]['code']

export function isLocale(value: string): value is Locale {
  return locales.some((l) => l.code === value)
}

export type Dictionary = BaseDictionary & Extras

export const dictionaries: Record<Locale, Dictionary> = {
  en: { ...en, ...extras.en },
  de: { ...de, ...extras.de },
  fr: { ...fr, ...extras.fr },
  es: { ...es, ...extras.es },
  it: { ...it, ...extras.it },
}

export const creditPacks = [
  { credits: 120, price: 230 },
  { credits: 240, price: 450 },
  { credits: 360, price: 670 },
] as const

export { SALES_EMAIL } from '@/lib/site-config'

export { fill } from './extras'
