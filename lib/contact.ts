const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+8618573887383').replace(/\D/g, '')
const TELEGRAM_USERNAME = (process.env.NEXT_PUBLIC_TELEGRAM_USERNAME || 'IPTVstrong8k_admin').replace(/^@/, '')

export const WHATSAPP_E164 = `+${WHATSAPP_NUMBER}`
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
export const TELEGRAM_HANDLE = `@${TELEGRAM_USERNAME}`
export const TELEGRAM_URL = `https://t.me/${TELEGRAM_USERNAME}`

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function packMessage(credits: number, price: number) {
  return `Hi Strong 8k, I'd like to order the ${credits} credits pack (US$${price}).`
}

export const VOLUME_MESSAGE = 'Hi Strong 8k, I need a volume quote for more than 360 credits.'
export const GENERAL_MESSAGE = 'Hi Strong 8k, I would like to open a reseller account.'
