import { de } from './de'
import { en, type Dictionary } from './en'
import { es } from './es'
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

export const dictionaries: Record<Locale, Dictionary> = { en, de, fr, es, it }

export const creditPacks = [
  { credits: 120, price: 96 },
  { credits: 300, price: 210 },
  { credits: 600, price: 360 },
  { credits: 1200, price: 600 },
] as const

export type { Dictionary }
