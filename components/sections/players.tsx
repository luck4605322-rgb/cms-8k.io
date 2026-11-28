'use client'

import { MonitorPlay } from 'lucide-react'
import { useLocale } from '../locale-provider'
import { SectionHeading } from './section-heading'

const players = [
  { name: 'VLC', formats: ['M3U'] },
  { name: 'IPTV Smarters', formats: ['M3U', 'Xtream'] },
  { name: 'TiviMate', formats: ['M3U', 'Xtream'] },
  { name: 'IBO Player', formats: ['M3U', 'Xtream'] },
  { name: 'Hot Player', formats: ['M3U', 'Xtream'] },
  { name: 'IPTVnator', formats: ['M3U', 'Xtream'] },
  { name: 'MyIPTV Player', formats: ['M3U'] },
  { name: 'XCIPTV', formats: ['Xtream'] },
  { name: 'GSE Smart IPTV', formats: ['M3U', 'Xtream'] },
  { name: 'Perfect Player', formats: ['M3U'] },
]

const copy = {
  en: {
    eyebrow: 'Player compatibility',
    title: 'Works with the players your customers already use',
    subtitle:
      'Every line exports as an M3U playlist or Xtream Codes API login, so it can be added to common IPTV players without extra setup.',
    note: 'Player apps are third-party software and are not provided by Strong 8k.',
  },
  de: {
    eyebrow: 'Player-Kompatibilität',
    title: 'Funktioniert mit den Playern Ihrer Kunden',
    subtitle:
      'Jede Line wird als M3U-Playlist oder Xtream-Codes-API-Login ausgegeben und lässt sich ohne zusätzliche Einrichtung in gängige IPTV-Player einfügen.',
    note: 'Player-Apps sind Software von Drittanbietern und werden nicht von Strong 8k bereitgestellt.',
  },
  fr: {
    eyebrow: 'Compatibilité lecteurs',
    title: 'Compatible avec les lecteurs déjà utilisés par vos clients',
    subtitle:
      'Chaque ligne s’exporte en playlist M3U ou en identifiants Xtream Codes API, et s’ajoute aux lecteurs IPTV courants sans configuration supplémentaire.',
    note: 'Les applications de lecture sont des logiciels tiers non fournis par Strong 8k.',
  },
  es: {
    eyebrow: 'Compatibilidad de reproductores',
    title: 'Compatible con los reproductores que ya usan tus clientes',
    subtitle:
      'Cada línea se exporta como lista M3U o acceso Xtream Codes API, y se añade a los reproductores IPTV habituales sin configuración extra.',
    note: 'Las apps de reproducción son software de terceros y no las proporciona Strong 8k.',
  },
  it: {
    eyebrow: 'Compatibilità player',
    title: 'Compatibile con i player già usati dai tuoi clienti',
    subtitle:
      'Ogni linea si esporta come playlist M3U o accesso Xtream Codes API e si aggiunge ai player IPTV più comuni senza configurazioni extra.',
    note: 'Le app di riproduzione sono software di terze parti e non sono fornite da Strong 8k.',
  },
} as const

export function Players() {
  const { locale } = useLocale()
  const c = copy[locale]

  return (
    <section id="players" aria-labelledby="players-title" className="border-b border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 sm:px-6">
        <SectionHeading id="players-title" eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {players.map((p) => (
            <li key={p.name} className="flex min-w-0 items-center gap-3 bg-card px-4 py-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-background">
                <MonitorPlay className="size-4 text-primary" aria-hidden="true" />
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="truncate text-sm font-medium">{p.name}</span>
                <span className="flex gap-1.5">
                  {p.formats.map((f) => (
                    <span
                      key={f}
                      className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {f}
                    </span>
                  ))}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">{c.note}</p>
      </div>
    </section>
  )
}
