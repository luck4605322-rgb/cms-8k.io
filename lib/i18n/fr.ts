import type { Dictionary } from './en'

export const fr: Dictionary = {
  nav: {
    platform: 'Plateforme',
    credits: 'Crédits',
    subsellers: 'Sous-revendeurs',
    faq: 'FAQ',
    signIn: 'Connexion',
    cta: 'Devenir revendeur',
    menu: 'Menu',
    language: 'Langue',
  },
  hero: {
    eyebrow: 'Plateforme de distribution IPTV en gros',
    title: 'Un seul pool de crédits. Chaque ligne sous contrôle.',
    subtitle:
      'Strong 8k offre aux distributeurs et revendeurs une console unique pour l’allocation des crédits, la gestion des lignes multi-formats et la hiérarchie des sous-revendeurs — conçue pour les opérations européennes et internationales.',
    primary: 'Ouvrir un compte revendeur',
    secondary: 'Voir les packs de crédits',
    trust: ['Infrastructure hébergée dans l’UE', 'Aucuns frais mensuels de panel', 'Crédits non utilisés sans expiration'],
  },
  panel: {
    title: 'Console revendeur',
    pool: 'Pool de crédits',
    available: 'disponibles',
    allocated: 'Alloués aux sous-revendeurs',
    lines: 'Lignes actives',
    subsellers: 'Sous-revendeurs',
    recent: 'Lignes récentes',
    months: 'mois',
    status: { active: 'Active', trial: 'Essai', expiring: 'Expire' },
  },
  stats: ['Formats de ligne pris en charge', 'Niveaux de hiérarchie', 'Disponibilité cible', 'Langues'],
  platform: {
    eyebrow: 'Plateforme',
    title: 'Conçue pour la réalité de la vente en gros',
    subtitle: 'Quatre briques, une console cohérente. Sans tableurs ni rapprochements manuels.',
    items: [
      {
        title: 'Pool de crédits',
        body: 'Achetez des crédits une fois et répartissez-les entre lignes et sous-revendeurs. Chaque mouvement est journalisé avec le solde avant et après.',
      },
      {
        title: 'Gestion multi-lignes',
        body: 'Créez, prolongez, suspendez et migrez des lignes M3U, Xtream Codes API, MAG et Enigma2 depuis un seul formulaire.',
      },
      {
        title: 'Bouquets',
        body: 'Regroupez les offres de contenu en bouquets et attribuez-les par ligne ou par sous-revendeur, selon chaque marché.',
      },
      {
        title: 'Sous-revendeurs',
        body: 'Intégrez des sous-revendeurs avec leurs propres limites de crédits, tarifs et droits, et suivez leur activité en temps réel.',
      },
    ],
  },
  formats: {
    eyebrow: 'Formats de ligne',
    title: 'Tous les formats de diffusion depuis un seul formulaire',
    subtitle: 'Générez les identifiants une fois ; Strong 8k fournit le format adapté à chaque appareil.',
    items: [
      'URL de playlist pour lecteurs multimédias et applications Smart TV.',
      'Identifiants Xtream Codes API pour applications compatibles.',
      'Provisionnement par adresse MAC pour boîtiers MAG.',
      'Sortie bouquet et script Enigma2 pour récepteurs Linux.',
    ],
  },
  hierarchy: {
    eyebrow: 'Sous-revendeurs',
    title: 'Une hiérarchie claire, du distributeur à la ligne',
    subtitle: 'Les crédits descendent, les rapports remontent. Chaque niveau ne voit que ce qui le concerne.',
    tiers: [
      { name: 'Distributeur', body: 'Détient le pool de crédits principal et fixe les prix de gros.' },
      { name: 'Revendeur', body: 'Reçoit des crédits, crée des lignes et gère ses sous-revendeurs.' },
      { name: 'Sous-revendeur', body: 'Opère dans les limites et bouquets attribués.' },
      { name: 'Ligne', body: 'L’abonnement final — un crédit par ligne et par mois.' },
    ],
    note: 'Droits, limites de crédits et accès aux bouquets sont définis par compte et hérités par défaut.',
  },
  showcase: {
    eyebrow: 'Console',
    title: 'Le panel dans lequel vos revendeurs travaillent chaque jour',
    subtitle: 'Une vue en direct des lignes, sous-revendeurs et renouvellements, et une liste de lignes rapide filtrable par sous-revendeur et statut.',
    tabs: { dashboard: 'Tableau de bord', lines: 'Lignes' },
    sidebar: ['Tableau de bord', 'Lignes', 'Bouquets', 'Sous-revendeurs', 'Crédits', 'Journaux'],
    kpis: ['Lignes au total', 'En ligne', 'Sous-revendeurs', 'Expirent sous 24 h'],
    chartTitle: 'Activité des lignes',
    legend: ['Nouvelles', 'Renouvellements', 'Essais'],
    topTitle: 'Meilleurs sous-revendeurs',
    table: {
      search: 'Rechercher une ligne…',
      all: 'Tous les sous-revendeurs',
      addNew: 'Nouvelle ligne',
      cols: ['Identifiant', 'Format', 'Expiration', 'Bouquet', 'Sous-revendeur', 'Statut', 'Conn.', 'Pays'],
    },
    status: { online: 'En ligne', offline: 'Hors ligne' },
    note: 'Captures du panel. Certaines zones de contenu sont floutées.',
  },
  pricing: {
    eyebrow: 'Packs de crédits',
    title: 'Tarifs de gros transparents',
    subtitle: '1 crédit = 1 ligne pendant 1 mois. Les packs plus importants réduisent le coût unitaire.',
    perCredit: 'par crédit',
    credits: 'crédits',
    popular: 'Le plus choisi',
    cta: 'Commencer',
    contact: 'Contacter les ventes',
    from: 'dès',
    tiers: [
      {
        name: 'Starter',
        desc: 'Pour les nouveaux revendeurs qui testent le panel.',
        features: ['120 crédits inclus', 'Gestion complète des lignes', 'Attribution de bouquets', 'Support par e-mail'],
      },
      {
        name: 'Growth',
        desc: 'Pour les revendeurs établis avec une base stable.',
        features: ['240 crédits inclus', 'Jusqu’à 10 sous-revendeurs', 'Actions groupées sur les lignes', 'Support prioritaire'],
      },
      {
        name: 'Professional',
        desc: 'Pour les revendeurs qui gèrent un réseau de sous-revendeurs.',
        features: ['360 crédits inclus', 'Jusqu’à 50 sous-revendeurs', 'Tarifs personnalisés par sous-revendeur', 'Accès API'],
      },
    ],
    note: 'Prix en USD, hors TVA.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions fréquentes',
    items: [
      {
        q: "Quels lecteurs IPTV mes clients peuvent-ils utiliser ?",
        a: "Tout lecteur acceptant une playlist M3U ou des identifiants Xtream Codes API, dont VLC, IPTV Smarters, TiviMate, IBO Player, Hot Player, IPTVnator, MyIPTV Player, XCIPTV, GSE Smart IPTV et Perfect Player. Le provisionnement MAG et les exports de bouquets Enigma2 couvrent les décodeurs.",
      },
      {
        q: "Que vérifier si la lecture est instable aux heures de pointe ?",
        a: "En soirée ou lors de directs très suivis, certains réseaux locaux connaissent une latence de routage plus élevée ou de brèves fluctuations. Pour cerner le problème : vérifiez que le lecteur utilise le bon protocole pour la ligne (M3U, Xtream, MAG ou Enigma2), que le bouquet prévu est bien attribué à la ligne, puis consultez l’état de la ligne et l’historique de connexion dans la console. Si le problème persiste, transmettez l’ID de ligne et la plage horaire au support pour une vérification manuelle. Le résultat dépend du réseau local ; une résolution ne peut donc pas être garantie dans tous les cas.",
      },
      {
        q: "Comment fonctionne le renouvellement des lignes ?",
        a: "Renouvelez une ligne ou plusieurs à la fois depuis la gestion multi-lignes. Les crédits sont débités de votre pool au moment du renouvellement ; la ligne conserve ses identifiants et ses bouquets.",
      },
      {
        q: 'Qu’est-ce qu’un crédit ?',
        a: 'Un crédit est l’unité utilisée pour créer ou prolonger des lignes. Un crédit correspond généralement à une ligne pendant un mois ; les lignes multi-mois consomment au prorata.',
      },
      {
        q: 'Les crédits expirent-ils ?',
        a: 'Non. Les crédits non utilisés restent dans votre pool jusqu’à leur allocation.',
      },
      {
        q: 'Quels formats de ligne sont pris en charge ?',
        a: 'Playlists M3U, Xtream Codes API, MAG (par adresse MAC) et Enigma2. Une même ligne peut être émise dans chacun de ces formats.',
      },
      {
        q: 'Comment fonctionnent les sous-revendeurs ?',
        a: 'Vous créez des comptes sous-revendeurs, transférez des crédits depuis votre pool et définissez leurs limites, tarifs et accès aux bouquets. Leur activité remonte dans vos rapports.',
      },
      {
        q: 'Puis-je utiliser le panel en marque blanche ?',
        a: 'Oui. Avec le pack Professional, vous utilisez votre propre domaine, logo et couleurs.',
      },
      {
        q: 'Qui est responsable des contenus ?',
        a: 'Strong 8k fournit des outils de distribution et de gestion. Chaque partenaire doit s’assurer que les contenus distribués disposent des licences requises sur ses marchés.',
      },
    ],
  },
  cta: {
    title: 'Prêt à opérer votre réseau sur Strong 8k ?',
    body: 'Ouvrez un compte revendeur en quelques minutes et démarrez avec 120 crédits.',
    primary: 'Ouvrir un compte revendeur',
    secondary: 'Contacter les ventes',
  },
  footer: {
    tagline: 'Infrastructure de distribution en gros pour revendeurs.',
    product: 'Produit',
    company: 'Société',
    productLinks: ['Plateforme', 'Packs de crédits', 'Sous-revendeurs', 'FAQ'],
    companyLinks: ['À propos', 'Contact', 'Conditions', 'Confidentialité'],
    compliance:
      'Strong 8k est une plateforme de gestion et de distribution. Les partenaires sont responsables des licences des contenus qu’ils distribuent.',
    rights: 'Tous droits réservés.',
  },
}
