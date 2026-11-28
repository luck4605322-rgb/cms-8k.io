import { GENERAL_MESSAGE, TELEGRAM_HANDLE, TELEGRAM_URL, whatsappUrl } from '@/lib/contact'
import { TelegramIcon, WhatsAppIcon } from './contact-buttons'

const base =
  'fixed bottom-4 z-40 flex size-12 items-center justify-center rounded-full text-white shadow-lg shadow-black/40 ring-1 ring-white/10 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:bottom-6 sm:size-14'

export function FloatingContact() {
  return (
    <>
      <a
        href={whatsappUrl(GENERAL_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
        className={`${base} left-4 bg-[#25D366] sm:left-6`}
      >
        <WhatsAppIcon className="size-6 sm:size-7" />
      </a>
      <a
        href={TELEGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Telegram ${TELEGRAM_HANDLE}`}
        title={`Telegram ${TELEGRAM_HANDLE}`}
        className={`${base} right-4 bg-[#229ED9] sm:right-6`}
      >
        <TelegramIcon className="size-6 sm:size-7" />
      </a>
    </>
  )
}
