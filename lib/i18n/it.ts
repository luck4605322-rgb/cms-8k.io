import type { Dictionary } from './en'

export const it: Dictionary = {
  nav: {
    platform: 'Piattaforma',
    credits: 'Crediti',
    subsellers: 'Subrivenditori',
    faq: 'FAQ',
    signIn: 'Accedi',
    cta: 'Diventa rivenditore',
    menu: 'Menu',
    language: 'Lingua',
  },
  hero: {
    eyebrow: 'Piattaforma di distribuzione IPTV all’ingrosso',
    title: 'Un unico pool di crediti. Ogni linea sotto controllo.',
    subtitle:
      'Strong 8k offre a distributori e rivenditori un’unica console per l’assegnazione dei crediti, la gestione delle linee in tutti i formati e la struttura dei subrivenditori, pensata per operazioni europee e internazionali.',
    primary: 'Apri un account rivenditore',
    secondary: 'Vedi i pacchetti crediti',
    trust: ['Infrastruttura ospitata nell’UE', 'Nessun canone mensile del pannello', 'I crediti non utilizzati non scadono'],
  },
  panel: {
    title: 'Console rivenditore',
    pool: 'Pool di crediti',
    available: 'disponibili',
    allocated: 'Assegnati ai subrivenditori',
    lines: 'Linee attive',
    subsellers: 'Subrivenditori',
    recent: 'Linee recenti',
    months: 'mesi',
    status: { active: 'Attiva', trial: 'Prova', expiring: 'In scadenza' },
  },
  stats: ['Formati di linea supportati', 'Livelli di gerarchia', 'Disponibilità obiettivo', 'Lingue'],
  platform: {
    eyebrow: 'Piattaforma',
    title: 'Progettata per come funziona davvero l’ingrosso',
    subtitle: 'Quattro moduli, una console coerente. Niente fogli di calcolo, niente riconciliazioni manuali.',
    items: [
      {
        title: 'Pool di crediti',
        body: 'Acquista i crediti una volta e distribuiscili tra linee e subrivenditori. Ogni movimento viene registrato con saldo prima e dopo.',
      },
      {
        title: 'Gestione multi-linea',
        body: 'Crea, rinnova, sospendi e migra linee M3U, Xtream Codes API, MAG ed Enigma2 da un unico modulo.',
      },
      {
        title: 'Bouquet',
        body: 'Raggruppa i pacchetti di contenuti in bouquet e assegnali per linea o per subrivenditore, in base a ogni mercato.',
      },
      {
        title: 'Subrivenditori',
        body: 'Attiva subrivenditori con propri limiti di credito, prezzi e permessi e monitora la loro attività in tempo reale.',
      },
    ],
  },
  formats: {
    eyebrow: 'Formati di linea',
    title: 'Ogni formato di erogazione da un unico modulo',
    subtitle: 'Genera le credenziali una volta; Strong 8k fornisce il formato giusto per ogni dispositivo.',
    items: [
      'URL della playlist per lettori multimediali e app Smart TV.',
      'Credenziali Xtream Codes API per app compatibili.',
      'Provisioning tramite indirizzo MAC per decoder MAG.',
      'Output di bouquet e script Enigma2 per ricevitori Linux.',
    ],
  },
  hierarchy: {
    eyebrow: 'Subrivenditori',
    title: 'Una gerarchia chiara, dal distributore alla linea',
    subtitle: 'I crediti scendono, i report salgono. Ogni livello vede solo ciò che gli compete.',
    tiers: [
      { name: 'Distributore', body: 'Gestisce il pool di crediti principale e stabilisce i prezzi all’ingrosso.' },
      { name: 'Rivenditore', body: 'Riceve crediti, crea linee e gestisce i propri subrivenditori.' },
      { name: 'Subrivenditore', body: 'Opera entro i limiti e i bouquet assegnati.' },
      { name: 'Linea', body: 'L’abbonamento finale: un credito per linea al mese.' },
    ],
    note: 'Permessi, limiti di credito e accesso ai bouquet sono definiti per account ed ereditati per impostazione predefinita.',
  },
  showcase: {
    eyebrow: 'Console',
    title: 'Il pannello in cui i tuoi rivenditori lavorano ogni giorno',
    subtitle: 'Panoramica in tempo reale di linee, sub-rivenditori e rinnovi, più un elenco linee rapido con filtri per sub-rivenditore e stato.',
    tabs: { dashboard: 'Dashboard', lines: 'Linee' },
    sidebar: ['Dashboard', 'Linee', 'Bouquet', 'Sub-rivenditori', 'Crediti', 'Log'],
    kpis: ['Linee totali', 'Online ora', 'Sub-rivenditori', 'In scadenza entro 24 h'],
    chartTitle: 'Attività delle linee',
    legend: ['Nuove', 'Rinnovi', 'Prove'],
    topTitle: 'Migliori sub-rivenditori',
    table: {
      search: 'Cerca linee…',
      all: 'Tutti i sub-rivenditori',
      addNew: 'Nuova linea',
      cols: ['Utente', 'Formato', 'Scadenza', 'Bouquet', 'Sub-rivenditore', 'Stato', 'Conn.', 'Paese'],
    },
    status: { online: 'Online', offline: 'Offline' },
    note: 'Screenshot del pannello. Alcune aree di contenuto sono sfocate.',
  },
  pricing: {
    eyebrow: 'Pacchetti crediti',
    title: 'Prezzi all’ingrosso trasparenti',
    subtitle: '1 credito = 1 linea per 1 mese. I pacchetti più grandi riducono il costo unitario.',
    perCredit: 'per credito',
    credits: 'crediti',
    popular: 'Il più scelto',
    cta: 'Inizia ora',
    contact: 'Parla con le vendite',
    from: 'da',
    tiers: [
      {
        name: 'Starter',
        desc: 'Per nuovi rivenditori che provano il pannello.',
        features: ['120 crediti inclusi', 'Gestione completa delle linee', 'Assegnazione dei bouquet', 'Supporto via e-mail'],
      },
      {
        name: 'Growth',
        desc: 'Per rivenditori affermati con una base stabile.',
        features: ['240 crediti inclusi', 'Fino a 10 subrivenditori', 'Azioni massive sulle linee', 'Supporto prioritario'],
      },
      {
        name: 'Professional',
        desc: 'Per rivenditori con una rete di subrivenditori.',
        features: ['360 crediti inclusi', 'Fino a 50 subrivenditori', 'Prezzi personalizzati per subrivenditore', 'Accesso API'],
      },
    ],
    note: 'Prezzi in USD, IVA esclusa.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Domande frequenti',
    items: [
      {
        q: "Quali player IPTV possono usare i miei clienti?",
        a: "Qualsiasi player che accetti una playlist M3U o un accesso Xtream Codes API, tra cui VLC, IPTV Smarters, TiviMate, IBO Player, Hot Player, IPTVnator, MyIPTV Player, XCIPTV, GSE Smart IPTV e Perfect Player. Il provisioning MAG e l’export dei bouquet Enigma2 coprono i decoder.",
      },
      {
        q: "Cosa posso controllare se la riproduzione è instabile nelle ore di punta?",
        a: "La sera o durante dirette molto seguite, alcune reti locali registrano una latenza di instradamento più alta o brevi fluttuazioni. Per circoscrivere il problema: verifica che il player usi il protocollo corretto della linea (M3U, Xtream, MAG o Enigma2), che alla linea sia assegnato il bouquet previsto e controlla stato e cronologia delle connessioni nella console. Se il problema persiste, invia l’ID della linea e la fascia oraria al supporto per una verifica manuale. Il risultato dipende dalla rete locale, quindi non possiamo garantire una soluzione in ogni caso.",
      },
      {
        q: "Come funziona il rinnovo delle linee?",
        a: "Rinnova una singola linea o più linee insieme dalla gestione multi-linea. I crediti vengono scalati dal tuo pool al momento del rinnovo e la linea mantiene credenziali e bouquet.",
      },
      {
        q: 'Che cos’è un credito?',
        a: 'Un credito è l’unità usata per creare o rinnovare le linee. In genere un credito corrisponde a una linea per un mese; le linee di più mesi consumano in proporzione.',
      },
      {
        q: 'I crediti scadono?',
        a: 'No. I crediti non utilizzati restano nel tuo pool finché non li assegni.',
      },
      {
        q: 'Quali formati di linea sono supportati?',
        a: 'Playlist M3U, Xtream Codes API, MAG (basato su MAC) ed Enigma2. La stessa linea può essere emessa in ognuno di questi formati.',
      },
      {
        q: 'Come funzionano i subrivenditori?',
        a: 'Crei account subrivenditore, trasferisci crediti dal tuo pool e definisci limiti, prezzi e accesso ai bouquet. La loro attività confluisce nei tuoi report.',
      },
      {
        q: 'Posso usare il pannello in white-label?',
        a: 'Sì. Con il pacchetto Professional usi il tuo dominio, logo e colori.',
      },
      {
        q: 'Chi è responsabile dei contenuti?',
        a: 'Strong 8k fornisce strumenti di distribuzione e gestione. Ogni partner deve garantire che i contenuti distribuiti siano regolarmente licenziati nei propri mercati.',
      },
    ],
  },
  cta: {
    title: 'Pronto a gestire la tua rete con Strong 8k?',
    body: 'Apri un account rivenditore in pochi minuti e inizia con 120 crediti.',
    primary: 'Apri un account rivenditore',
    secondary: 'Contatta le vendite',
  },
  footer: {
    tagline: 'Infrastruttura di distribuzione all’ingrosso per rivenditori.',
    product: 'Prodotto',
    company: 'Azienda',
    productLinks: ['Piattaforma', 'Pacchetti crediti', 'Subrivenditori', 'FAQ'],
    companyLinks: ['Chi siamo', 'Contatti', 'Termini', 'Privacy'],
    compliance:
      'Strong 8k è una piattaforma di gestione e distribuzione. I partner sono responsabili delle licenze dei contenuti che distribuiscono.',
    rights: 'Tutti i diritti riservati.',
  },
}
