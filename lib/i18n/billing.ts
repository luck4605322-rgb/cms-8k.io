type BillingCopy = {
  eyebrow: string
  title: string
  intro: string
  methodsTitle: string
  methodsNote: string
  methods: { name: string; tag: string; detail: string }[]
  rulesTitle: string
  rules: { title: string; body: string }[]
  footnote: string
}

const en: BillingCopy = {
  eyebrow: 'Payment & billing',
  title: 'How payment and credits work',
  intro: 'Clear settlement options and written credit rules, so every top-up can be traced and checked.',
  methodsTitle: 'Settlement methods',
  methodsNote: 'Available methods are confirmed for each account at onboarding.',
  methods: [
    { name: 'Bank card', tag: 'Visa · Mastercard', detail: 'For standard packs. Credits are added once the payment clears.' },
    { name: 'Crypto settlement', tag: 'USDT · USDC', detail: 'Stablecoin transfers on supported networks, matched by reference.' },
    { name: 'Bank transfer', tag: 'SEPA · SWIFT', detail: 'For larger or custom volumes, with an invoice issued in advance.' },
  ],
  rulesTitle: 'Credit and refund rules',
  rules: [
    { title: 'Unused credits never expire', body: 'Your balance stays available until you allocate it. There is no monthly panel fee.' },
    { title: 'Itemised, traceable ledger', body: 'Every top-up, allocation and renewal is logged with before and after balances and can be exported.' },
    { title: 'Allocated credits are consumed', body: 'Credits assigned to an active line or a subseller count as used and are not returned to the pool.' },
    { title: 'Disputes reviewed manually', body: 'Send the transaction reference. The team checks it against the ledger and replies with the outcome. Refunds are decided case by case and are not automatic.' },
  ],
  footnote: 'Prices in USD, excluding VAT. An invoice is issued for every top-up.',
}

const de: BillingCopy = {
  eyebrow: 'Zahlung & Abrechnung',
  title: 'So funktionieren Zahlung und Credits',
  intro: 'Klare Zahlungswege und schriftlich festgelegte Credit-Regeln, damit jede Aufladung nachvollziehbar und prüfbar bleibt.',
  methodsTitle: 'Zahlungsmethoden',
  methodsNote: 'Die verfügbaren Methoden werden bei der Kontoeröffnung pro Konto bestätigt.',
  methods: [
    { name: 'Bankkarte', tag: 'Visa · Mastercard', detail: 'Für Standardpakete. Credits werden nach Zahlungseingang gutgeschrieben.' },
    { name: 'Krypto-Abrechnung', tag: 'USDT · USDC', detail: 'Stablecoin-Überweisungen in unterstützten Netzwerken, Zuordnung per Referenz.' },
    { name: 'Banküberweisung', tag: 'SEPA · SWIFT', detail: 'Für größere oder individuelle Volumen, mit Rechnung im Voraus.' },
  ],
  rulesTitle: 'Credit- und Erstattungsregeln',
  rules: [
    { title: 'Ungenutzte Credits verfallen nicht', body: 'Ihr Guthaben bleibt verfügbar, bis Sie es zuweisen. Es gibt keine monatliche Panelgebühr.' },
    { title: 'Detailliertes, nachvollziehbares Journal', body: 'Jede Aufladung, Zuweisung und Verlängerung wird mit Saldo vorher und nachher protokolliert und ist exportierbar.' },
    { title: 'Zugewiesene Credits gelten als verbraucht', body: 'Credits, die einer aktiven Line oder einem Subreseller zugewiesen sind, gelten als genutzt und fließen nicht in den Pool zurück.' },
    { title: 'Manuelle Prüfung bei Unstimmigkeiten', body: 'Senden Sie die Transaktionsreferenz. Das Team gleicht sie mit dem Journal ab und teilt Ihnen das Ergebnis mit. Erstattungen werden im Einzelfall entschieden und erfolgen nicht automatisch.' },
  ],
  footnote: 'Preise in USD, zzgl. MwSt. Für jede Aufladung wird eine Rechnung ausgestellt.',
}

const fr: BillingCopy = {
  eyebrow: 'Paiement & facturation',
  title: 'Fonctionnement du paiement et des crédits',
  intro: 'Des modes de règlement clairs et des règles de crédits écrites, pour que chaque recharge soit traçable et vérifiable.',
  methodsTitle: 'Modes de règlement',
  methodsNote: 'Les modes disponibles sont confirmés pour chaque compte à l’ouverture.',
  methods: [
    { name: 'Carte bancaire', tag: 'Visa · Mastercard', detail: 'Pour les packs standard. Les crédits sont ajoutés une fois le paiement validé.' },
    { name: 'Règlement crypto', tag: 'USDT · USDC', detail: 'Virements en stablecoins sur les réseaux pris en charge, rapprochés par référence.' },
    { name: 'Virement bancaire', tag: 'SEPA · SWIFT', detail: 'Pour les volumes importants ou sur mesure, avec facture émise à l’avance.' },
  ],
  rulesTitle: 'Règles de crédits et de remboursement',
  rules: [
    { title: 'Les crédits non utilisés n’expirent pas', body: 'Votre solde reste disponible jusqu’à son attribution. Aucun abonnement mensuel au panel.' },
    { title: 'Journal détaillé et traçable', body: 'Chaque recharge, attribution et renouvellement est enregistré avec le solde avant et après, et peut être exporté.' },
    { title: 'Les crédits attribués sont consommés', body: 'Les crédits affectés à une ligne active ou à un sous-revendeur sont considérés comme utilisés et ne reviennent pas au pool.' },
    { title: 'Litiges examinés manuellement', body: 'Envoyez la référence de la transaction. L’équipe la vérifie dans le journal et vous communique le résultat. Les remboursements sont décidés au cas par cas et ne sont pas automatiques.' },
  ],
  footnote: 'Prix en USD, hors TVA. Une facture est émise pour chaque recharge.',
}

const es: BillingCopy = {
  eyebrow: 'Pago y facturación',
  title: 'Cómo funcionan el pago y los créditos',
  intro: 'Métodos de pago claros y reglas de créditos por escrito, para que cada recarga se pueda rastrear y comprobar.',
  methodsTitle: 'Métodos de pago',
  methodsNote: 'Los métodos disponibles se confirman para cada cuenta en el alta.',
  methods: [
    { name: 'Tarjeta bancaria', tag: 'Visa · Mastercard', detail: 'Para paquetes estándar. Los créditos se añaden cuando se confirma el pago.' },
    { name: 'Pago en cripto', tag: 'USDT · USDC', detail: 'Transferencias en stablecoins por redes compatibles, conciliadas por referencia.' },
    { name: 'Transferencia bancaria', tag: 'SEPA · SWIFT', detail: 'Para volúmenes grandes o a medida, con factura emitida por adelantado.' },
  ],
  rulesTitle: 'Reglas de créditos y reembolsos',
  rules: [
    { title: 'Los créditos sin usar no caducan', body: 'Tu saldo sigue disponible hasta que lo asignes. Sin cuota mensual de panel.' },
    { title: 'Registro detallado y trazable', body: 'Cada recarga, asignación y renovación queda registrada con el saldo anterior y posterior, y se puede exportar.' },
    { title: 'Los créditos asignados se consumen', body: 'Los créditos asignados a una línea activa o a un subdistribuidor cuentan como usados y no vuelven al pool.' },
    { title: 'Revisión manual de incidencias', body: 'Envía la referencia de la transacción. El equipo la contrasta con el registro y te comunica el resultado. Los reembolsos se deciden caso por caso y no son automáticos.' },
  ],
  footnote: 'Precios en USD, sin IVA. Se emite una factura por cada recarga.',
}

const it: BillingCopy = {
  eyebrow: 'Pagamento e fatturazione',
  title: 'Come funzionano pagamenti e crediti',
  intro: 'Metodi di pagamento chiari e regole sui crediti messe per iscritto, così ogni ricarica è tracciabile e verificabile.',
  methodsTitle: 'Metodi di pagamento',
  methodsNote: 'I metodi disponibili vengono confermati per ogni account all’apertura.',
  methods: [
    { name: 'Carta bancaria', tag: 'Visa · Mastercard', detail: 'Per i pacchetti standard. I crediti vengono aggiunti a pagamento confermato.' },
    { name: 'Pagamento crypto', tag: 'USDT · USDC', detail: 'Trasferimenti in stablecoin sulle reti supportate, abbinati tramite riferimento.' },
    { name: 'Bonifico bancario', tag: 'SEPA · SWIFT', detail: 'Per volumi elevati o personalizzati, con fattura emessa in anticipo.' },
  ],
  rulesTitle: 'Regole su crediti e rimborsi',
  rules: [
    { title: 'I crediti non utilizzati non scadono', body: 'Il saldo resta disponibile finché non lo assegni. Nessun canone mensile del pannello.' },
    { title: 'Registro dettagliato e tracciabile', body: 'Ogni ricarica, assegnazione e rinnovo viene registrato con saldo prima e dopo, ed è esportabile.' },
    { title: 'I crediti assegnati sono consumati', body: 'I crediti assegnati a una linea attiva o a un subrivenditore contano come utilizzati e non tornano nel pool.' },
    { title: 'Contestazioni verificate manualmente', body: 'Invia il riferimento della transazione. Il team lo confronta con il registro e ti comunica l’esito. I rimborsi sono valutati caso per caso e non sono automatici.' },
  ],
  footnote: 'Prezzi in USD, IVA esclusa. Per ogni ricarica viene emessa una fattura.',
}

export const billing = { en, de, fr, es, it }
