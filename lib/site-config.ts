const DEFAULT_SITE_URL = 'https://cms-8k.io'

function normalizeUrl(value: string | undefined) {
  const raw = value?.trim()
  if (!raw) return DEFAULT_SITE_URL
  try {
    return new URL(raw.startsWith('http') ? raw : `https://${raw}`).origin
  } catch {
    return DEFAULT_SITE_URL
  }
}

export const SITE_URL = normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL)
export const SITE_DOMAIN = new URL(SITE_URL).hostname
export const SITE_NAME = 'Strong 8k'
export const SALES_EMAIL = process.env.NEXT_PUBLIC_SALES_EMAIL?.trim() || `sales@${SITE_DOMAIN}`
