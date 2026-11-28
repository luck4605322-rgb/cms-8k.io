export const en = {
  nav: {
    platform: 'Platform',
    credits: 'Credits',
    subsellers: 'Subsellers',
    faq: 'FAQ',
    signIn: 'Sign in',
    cta: 'Become a reseller',
    menu: 'Menu',
    language: 'Language',
  },
  hero: {
    eyebrow: 'Wholesale IPTV distribution platform',
    title: 'One credit pool. Every line, under control.',
    subtitle:
      'Strong 8k gives distributors and resellers a single console for credit allocation, multi-format line management and subseller hierarchies — built for European and international operations.',
    primary: 'Open a reseller account',
    secondary: 'View credit packs',
    trust: ['EU-hosted infrastructure', 'No monthly panel fee', 'Unused credits never expire'],
  },
  panel: {
    title: 'Reseller console',
    pool: 'Credit pool',
    available: 'available',
    allocated: 'Allocated to subsellers',
    lines: 'Active lines',
    subsellers: 'Subsellers',
    recent: 'Recent lines',
    months: 'mo',
    status: { active: 'Active', trial: 'Trial', expiring: 'Expiring' },
  },
  stats: ['Line formats supported', 'Hierarchy levels', 'Panel uptime target', 'Languages'],
  platform: {
    eyebrow: 'Platform',
    title: 'Built around how wholesale actually works',
    subtitle: 'Four building blocks, one consistent console. No spreadsheets, no manual reconciliation.',
    items: [
      {
        title: 'Credit Pool',
        body: 'Buy credits once and allocate them across lines and subsellers. Every movement is logged with balance before and after.',
      },
      {
        title: 'Multi-line management',
        body: 'Create, extend, suspend and migrate lines across M3U, Xtream Codes API, MAG and Enigma2 from a single form.',
      },
      {
        title: 'Bouquets',
        body: 'Group content packages into bouquets and assign them per line or per subseller, so each market gets the right lineup.',
      },
      {
        title: 'Subsellers',
        body: 'Onboard subsellers with their own credit limits, pricing and permissions — and follow their activity in real time.',
      },
    ],
  },
  formats: {
    eyebrow: 'Line formats',
    title: 'Every delivery format from one form',
    subtitle: 'Generate credentials once; Strong 8k issues the right output for each device.',
    items: [
      'Playlist URL for media players and smart TV apps.',
      'Xtream Codes API credentials for compatible apps.',
      'MAC-address provisioning for MAG set-top boxes.',
      'Enigma2 bouquet and script output for Linux receivers.',
    ],
  },
  hierarchy: {
    eyebrow: 'Subsellers',
    title: 'A clear hierarchy from distributor to end line',
    subtitle: 'Credits flow down, reporting flows up. Each level only sees what it should.',
    tiers: [
      { name: 'Distributor', body: 'Holds the master credit pool and sets wholesale pricing.' },
      { name: 'Reseller', body: 'Receives credits, creates lines and manages its own subsellers.' },
      { name: 'Subseller', body: 'Operates within assigned limits and bouquets.' },
      { name: 'Line', body: 'The end subscription — one credit per line-month.' },
    ],
    note: 'Permissions, credit limits and bouquet access are set per account and inherited by default.',
  },
  showcase: {
    eyebrow: 'Console',
    title: 'The panel your resellers work in every day',
    subtitle: 'A live overview of lines, subsellers and renewals, plus a fast line list with filters by subseller and status.',
    tabs: { dashboard: 'Dashboard', lines: 'Lines' },
    sidebar: ['Dashboard', 'Lines', 'Bouquets', 'Subsellers', 'Credits', 'Logs'],
    kpis: ['Total lines', 'Online now', 'Subsellers', 'Expiring in 24h'],
    chartTitle: 'Line activity',
    legend: ['New', 'Renewal', 'Trial'],
    topTitle: 'Top subsellers',
    table: {
      search: 'Search lines…',
      all: 'All subsellers',
      addNew: 'New line',
      cols: ['Username', 'Format', 'Expires', 'Bouquet', 'Subseller', 'Status', 'Conn.', 'Country'],
    },
    status: { online: 'Online', offline: 'Offline' },
    note: 'Panel screenshots. Some content areas are blurred.',
  },
  pricing: {
    eyebrow: 'Credit packs',
    title: 'Transparent wholesale pricing',
    subtitle: '1 credit = 1 line for 1 month. Larger packs lower your unit cost.',
    perCredit: 'per credit',
    credits: 'credits',
    popular: 'Most chosen',
    cta: 'Get started',
    contact: 'Talk to sales',
    from: 'from',
    tiers: [
      {
        name: 'Starter',
        desc: 'For new resellers testing the panel.',
        features: ['120 credits included', 'Full line management', 'Bouquet assignment', 'Email support'],
      },
      {
        name: 'Growth',
        desc: 'For established resellers with a steady base.',
        features: ['240 credits included', 'Up to 10 subsellers', 'Bulk line actions', 'Priority support'],
      },
      {
        name: 'Professional',
        desc: 'For resellers running subseller networks.',
        features: ['360 credits included', 'Up to 50 subsellers', 'Custom subseller pricing', 'API access'],
      },
    ],
    note: 'Prices in USD, excluding VAT.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    items: [
      {
        q: "Which IPTV players can my customers use?",
        a: "Any player that accepts an M3U playlist or Xtream Codes API login, including VLC, IPTV Smarters, TiviMate, IBO Player, Hot Player, IPTVnator, MyIPTV Player, XCIPTV, GSE Smart IPTV and Perfect Player. MAG provisioning and Enigma2 bouquet exports cover set-top boxes.",
      },
      {
        q: "What can I check if playback is unstable at busy times?",
        a: "During evenings or popular live broadcasts, some local networks see higher routing latency or short fluctuations. To narrow it down: confirm the player uses the correct protocol for the line (M3U, Xtream, MAG or Enigma2), check that the line has the intended bouquet assigned, and review the line status and connection history in the console. If the issue persists, send the line ID and time window to support for a manual review. Results depend on the local network, so we cannot guarantee a fix in every case.",
      },
      {
        q: "How does line renewal work?",
        a: "Renew one line or run bulk renewals from multi-line management. Credits are deducted from your credit pool at the moment of renewal, and the line keeps its credentials and bouquets.",
      },
      {
        q: 'What is a credit?',
        a: 'A credit is the unit used to create or extend lines. One credit typically equals one line for one month; multi-month lines consume proportionally.',
      },
      {
        q: 'Do credits expire?',
        a: 'No. Unused credits stay in your pool until you allocate them.',
      },
      {
        q: 'Which line formats are supported?',
        a: 'M3U playlists, Xtream Codes API, MAG (MAC-based) and Enigma2. A single line can be issued in any of these formats.',
      },
      {
        q: 'How do subsellers work?',
        a: 'You create subseller accounts, transfer credits from your pool and define their limits, pricing and bouquet access. Their activity rolls up into your reports.',
      },
      {
        q: 'Can I white-label the panel?',
        a: 'Yes. On the Professional pack you can use your own domain, logo and colours.',
      },
      {
        q: 'Who is responsible for content?',
        a: 'Strong 8k provides distribution and management tooling. Each partner must ensure that the content they distribute is properly licensed in their markets.',
      },
    ],
  },
  cta: {
    title: 'Ready to run your network on Strong 8k?',
    body: 'Open a reseller account in minutes and start with 120 credits.',
    primary: 'Open a reseller account',
    secondary: 'Contact sales',
  },
  footer: {
    tagline: 'Wholesale distribution infrastructure for resellers.',
    product: 'Product',
    company: 'Company',
    productLinks: ['Platform', 'Credit packs', 'Subsellers', 'FAQ'],
    companyLinks: ['About', 'Contact', 'Terms', 'Privacy'],
    compliance:
      'Strong 8k is a management and distribution platform. Partners are responsible for licensing the content they distribute.',
    rights: 'All rights reserved.',
  },
}

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> }

export type Dictionary = Widen<typeof en>
