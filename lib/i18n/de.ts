import type { Dictionary } from './en'

export const de: Dictionary = {
  nav: {
    platform: 'Plattform',
    credits: 'Credits',
    subsellers: 'Subreseller',
    faq: 'FAQ',
    signIn: 'Anmelden',
    cta: 'Reseller werden',
    menu: 'Menü',
    language: 'Sprache',
  },
  hero: {
    eyebrow: 'Wholesale-Plattform für IPTV-Distribution',
    title: 'Ein Credit-Pool. Jede Line unter Kontrolle.',
    subtitle:
      'Strong 8k bietet Distributoren und Resellern eine zentrale Konsole für Credit-Zuteilung, Line-Verwaltung in allen Formaten und Subreseller-Strukturen – ausgelegt für den europäischen und internationalen Betrieb.',
    primary: 'Reseller-Konto eröffnen',
    secondary: 'Credit-Pakete ansehen',
    trust: ['Infrastruktur in der EU', 'Keine monatliche Panel-Gebühr', 'Ungenutzte Credits verfallen nicht'],
  },
  panel: {
    title: 'Reseller-Konsole',
    pool: 'Credit-Pool',
    available: 'verfügbar',
    allocated: 'An Subreseller vergeben',
    lines: 'Aktive Lines',
    subsellers: 'Subreseller',
    recent: 'Letzte Lines',
    months: 'Mon.',
    status: { active: 'Aktiv', trial: 'Test', expiring: 'Läuft ab' },
  },
  stats: ['Unterstützte Line-Formate', 'Hierarchieebenen', 'Ziel-Verfügbarkeit', 'Sprachen'],
  platform: {
    eyebrow: 'Plattform',
    title: 'Gebaut für die Realität im Großhandel',
    subtitle: 'Vier Bausteine, eine einheitliche Konsole. Keine Tabellen, kein manueller Abgleich.',
    items: [
      {
        title: 'Credit-Pool',
        body: 'Credits einmal kaufen und flexibel auf Lines und Subreseller verteilen. Jede Bewegung wird mit Saldo vorher und nachher protokolliert.',
      },
      {
        title: 'Multi-Line-Verwaltung',
        body: 'Lines in M3U, Xtream Codes API, MAG und Enigma2 über ein einziges Formular anlegen, verlängern, sperren und migrieren.',
      },
      {
        title: 'Bouquets',
        body: 'Inhaltspakete zu Bouquets bündeln und pro Line oder Subreseller zuweisen – passend für jeden Markt.',
      },
      {
        title: 'Subreseller',
        body: 'Subreseller mit eigenen Credit-Limits, Preisen und Rechten anlegen und ihre Aktivität in Echtzeit verfolgen.',
      },
    ],
  },
  formats: {
    eyebrow: 'Line-Formate',
    title: 'Jedes Ausgabeformat aus einem Formular',
    subtitle: 'Zugangsdaten einmal erstellen – Strong 8k liefert das passende Format für jedes Gerät.',
    items: [
      'Playlist-URL für Mediaplayer und Smart-TV-Apps.',
      'Xtream-Codes-API-Zugangsdaten für kompatible Apps.',
      'Provisionierung per MAC-Adresse für MAG-Set-Top-Boxen.',
      'Enigma2-Bouquet- und Skriptausgabe für Linux-Receiver.',
    ],
  },
  hierarchy: {
    eyebrow: 'Subreseller',
    title: 'Klare Hierarchie vom Distributor bis zur Line',
    subtitle: 'Credits fließen nach unten, Berichte nach oben. Jede Ebene sieht nur, was sie sehen soll.',
    tiers: [
      { name: 'Distributor', body: 'Verwaltet den Master-Credit-Pool und legt Großhandelspreise fest.' },
      { name: 'Reseller', body: 'Erhält Credits, erstellt Lines und verwaltet eigene Subreseller.' },
      { name: 'Subreseller', body: 'Arbeitet innerhalb zugewiesener Limits und Bouquets.' },
      { name: 'Line', body: 'Das Endabonnement – ein Credit pro Line-Monat.' },
    ],
    note: 'Rechte, Credit-Limits und Bouquet-Zugriff werden pro Konto festgelegt und standardmäßig vererbt.',
  },
  showcase: {
    eyebrow: 'Konsole',
    title: 'Das Panel, in dem Ihre Reseller täglich arbeiten',
    subtitle: 'Live-Überblick über Lines, Subreseller und Verlängerungen – dazu eine schnelle Line-Liste mit Filtern nach Subreseller und Status.',
    tabs: { dashboard: 'Dashboard', lines: 'Lines' },
    sidebar: ['Dashboard', 'Lines', 'Bouquets', 'Subreseller', 'Credits', 'Protokolle'],
    kpis: ['Lines gesamt', 'Gerade online', 'Subreseller', 'Läuft in 24 h ab'],
    chartTitle: 'Line-Aktivität',
    legend: ['Neu', 'Verlängerung', 'Test'],
    topTitle: 'Top-Subreseller',
    table: {
      search: 'Lines durchsuchen…',
      all: 'Alle Subreseller',
      addNew: 'Neue Line',
      cols: ['Benutzername', 'Format', 'Ablauf', 'Bouquet', 'Subreseller', 'Status', 'Verb.', 'Land'],
    },
    status: { online: 'Online', offline: 'Offline' },
    note: 'Screenshots des Panels. Einige Inhaltsbereiche sind unkenntlich gemacht.',
  },
  pricing: {
    eyebrow: 'Credit-Pakete',
    title: 'Transparente Großhandelspreise',
    subtitle: '1 Credit = 1 Line für 1 Monat. Größere Pakete senken den Stückpreis.',
    perCredit: 'pro Credit',
    credits: 'Credits',
    popular: 'Meistgewählt',
    cta: 'Jetzt starten',
    contact: 'Vertrieb kontaktieren',
    from: 'ab',
    tiers: [
      {
        name: 'Starter',
        desc: 'Für neue Reseller, die das Panel testen.',
        features: ['120 Credits inklusive', 'Vollständige Line-Verwaltung', 'Bouquet-Zuweisung', 'E-Mail-Support'],
      },
      {
        name: 'Growth',
        desc: 'Für etablierte Reseller mit stabilem Kundenstamm.',
        features: ['240 Credits inklusive', 'Bis zu 10 Subreseller', 'Sammelaktionen für Lines', 'Priorisierter Support'],
      },
      {
        name: 'Professional',
        desc: 'Für Reseller mit eigenem Subreseller-Netzwerk.',
        features: ['360 Credits inklusive', 'Bis zu 50 Subreseller', 'Individuelle Subreseller-Preise', 'API-Zugang'],
      },
    ],
    note: 'Preise in USD, zzgl. MwSt.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Häufig gestellte Fragen',
    items: [
      {
        q: "Welche IPTV-Player können meine Kunden nutzen?",
        a: "Jeder Player, der eine M3U-Playlist oder einen Xtream-Codes-API-Login akzeptiert, darunter VLC, IPTV Smarters, TiviMate, IBO Player, Hot Player, IPTVnator, MyIPTV Player, XCIPTV, GSE Smart IPTV und Perfect Player. MAG-Provisionierung und Enigma2-Bouquet-Exporte decken Set-Top-Boxen ab.",
      },
      {
        q: "Was kann ich prüfen, wenn die Wiedergabe zu Stoßzeiten instabil ist?",
        a: "Abends oder bei beliebten Live-Übertragungen kommt es in manchen lokalen Netzen zu höherer Routing-Latenz oder kurzen Schwankungen. Zur Eingrenzung: Prüfen Sie, ob der Player das passende Protokoll der Linie nutzt (M3U, Xtream, MAG oder Enigma2), ob der Linie das vorgesehene Bouquet zugewiesen ist, und sehen Sie sich Linienstatus und Verbindungsverlauf in der Konsole an. Besteht das Problem weiter, senden Sie Linien-ID und Zeitraum an den Support zur manuellen Prüfung. Das Ergebnis hängt vom lokalen Netz ab, eine Lösung kann daher nicht in jedem Fall garantiert werden.",
      },
      {
        q: "Wie funktioniert die Line-Verlängerung?",
        a: "Verlängern Sie einzelne Lines oder mehrere gleichzeitig in der Multi-Line-Verwaltung. Credits werden bei der Verlängerung aus Ihrem Credit-Pool abgebucht; Zugangsdaten und Bouquets bleiben erhalten.",
      },
      {
        q: 'Was ist ein Credit?',
        a: 'Ein Credit ist die Einheit zum Anlegen oder Verlängern von Lines. Ein Credit entspricht in der Regel einer Line für einen Monat; mehrmonatige Lines verbrauchen anteilig.',
      },
      {
        q: 'Verfallen Credits?',
        a: 'Nein. Ungenutzte Credits bleiben in Ihrem Pool, bis Sie sie zuteilen.',
      },
      {
        q: 'Welche Line-Formate werden unterstützt?',
        a: 'M3U-Playlists, Xtream Codes API, MAG (MAC-basiert) und Enigma2. Eine Line kann in jedem dieser Formate ausgegeben werden.',
      },
      {
        q: 'Wie funktionieren Subreseller?',
        a: 'Sie legen Subreseller-Konten an, übertragen Credits aus Ihrem Pool und definieren Limits, Preise und Bouquet-Zugriff. Deren Aktivität fließt in Ihre Berichte ein.',
      },
      {
        q: 'Kann ich das Panel als White-Label nutzen?',
        a: 'Ja. Mit dem Professional-Paket nutzen Sie eigene Domain, eigenes Logo und eigene Farben.',
      },
      {
        q: 'Wer ist für die Inhalte verantwortlich?',
        a: 'Strong 8k stellt Werkzeuge für Distribution und Verwaltung bereit. Jeder Partner muss sicherstellen, dass die verbreiteten Inhalte in seinen Märkten ordnungsgemäß lizenziert sind.',
      },
    ],
  },
  cta: {
    title: 'Bereit, Ihr Netzwerk mit Strong 8k zu betreiben?',
    body: 'Eröffnen Sie in wenigen Minuten ein Reseller-Konto und starten Sie mit 120 Credits.',
    primary: 'Reseller-Konto eröffnen',
    secondary: 'Vertrieb kontaktieren',
  },
  footer: {
    tagline: 'Distributionsinfrastruktur für Reseller im Großhandel.',
    product: 'Produkt',
    company: 'Unternehmen',
    productLinks: ['Plattform', 'Credit-Pakete', 'Subreseller', 'FAQ'],
    companyLinks: ['Über uns', 'Kontakt', 'AGB', 'Datenschutz'],
    compliance:
      'Strong 8k ist eine Verwaltungs- und Distributionsplattform. Partner sind für die Lizenzierung der von ihnen verbreiteten Inhalte verantwortlich.',
    rights: 'Alle Rechte vorbehalten.',
  },
}
