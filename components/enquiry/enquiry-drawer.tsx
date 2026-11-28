'use client'

import { useId, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { ArrowRight, CheckCircle2, X } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { creditPacks, locales, SALES_EMAIL, type Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useLocale } from '../locale-provider'
import type { EnquiryMode, EnquiryPack } from './enquiry-provider'

type Fields = {
  name: string
  company: string
  email: string
  country: string
  volume: string
  message: string
}

type FieldErrors = Partial<Record<'name' | 'email' | 'country', string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClass =
  'h-10 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive'

export function EnquiryDrawer({
  open,
  onOpenChange,
  initialPack,
  mode,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialPack: EnquiryPack
  mode: EnquiryMode
}) {
  const { t, intl, locale } = useLocale()
  const e = t.enquiry
  const uid = useId()
  const money = new Intl.NumberFormat(intl, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
  const count = new Intl.NumberFormat(intl)

  const [pack, setPack] = useState<Exclude<EnquiryPack, null>>(initialPack ?? (mode === 'sales' ? 'custom' : 1))
  const [language, setLanguage] = useState<Locale>(locale)
  const [fields, setFields] = useState<Fields>({ name: '', company: '', email: '', country: '', volume: '', message: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sent, setSent] = useState(false)

  const update = (key: keyof Fields) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields((prev) => ({ ...prev, [key]: event.target.value }))
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const packLabel = (value: Exclude<EnquiryPack, null>) =>
    value === 'custom'
      ? `${e.packCustom} (${e.packCustomHint})`
      : `${t.pricing.tiers[value].name} — ${count.format(creditPacks[value].credits)} ${t.pricing.credits} / ${money.format(creditPacks[value].price)}`

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: FieldErrors = {}
    if (!fields.name.trim()) next.name = e.required
    if (!fields.country.trim()) next.country = e.required
    if (!fields.email.trim()) next.email = e.required
    else if (!EMAIL_PATTERN.test(fields.email.trim())) next.email = e.invalidEmail
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0]
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }

    const languageName = locales.find((l) => l.code === language)?.name ?? language
    const lines = [
      `${e.pack}: ${packLabel(pack)}`,
      `${e.name}: ${fields.name.trim()}`,
      fields.company.trim() && `${e.company}: ${fields.company.trim()}`,
      `${e.email}: ${fields.email.trim()}`,
      `${e.country}: ${fields.country.trim()}`,
      fields.volume && `${e.volume}: ${fields.volume}`,
      `${e.language}: ${languageName} (${language.toUpperCase()})`,
      fields.message.trim() && `\n${fields.message.trim()}`,
    ].filter(Boolean)

    const subjectBase = mode === 'sales' ? e.subjectSales : e.subjectAccount
    const subject = `${subjectBase} — ${pack === 'custom' ? e.packCustom : t.pricing.tiers[pack].name}`
    window.location.href = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
    setSent(true)
  }

  const packOptions: Exclude<EnquiryPack, null>[] = [0, 1, 2, 'custom']

  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-[61] flex w-full max-w-lg flex-col border-l border-border bg-card shadow-2xl shadow-black/60 outline-none transition-transform duration-300 ease-out data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full">
          <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-5 sm:px-6">
            <div className="flex min-w-0 flex-col gap-1.5">
              <p className="font-mono text-[11px] font-medium tracking-widest text-primary uppercase">Strong 8k</p>
              <Dialog.Title className="text-lg font-semibold tracking-tight text-balance">
                {mode === 'sales' ? e.titleSales : e.titleAccount}
              </Dialog.Title>
              <Dialog.Description className="text-sm leading-relaxed text-muted-foreground">{e.subtitle}</Dialog.Description>
            </div>
            <Dialog.Close
              aria-label={e.close}
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon-lg' }), 'shrink-0 text-muted-foreground')}
            >
              <X aria-hidden="true" />
            </Dialog.Close>
          </div>

          {sent ? (
            <div className="flex flex-1 flex-col items-start gap-4 px-5 py-8 sm:px-6">
              <span className="flex size-11 items-center justify-center rounded-full border border-signal/40 bg-signal/10 text-signal">
                <CheckCircle2 className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight">{e.successTitle}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{e.successBody}</p>
              <dl className="flex w-full flex-col divide-y divide-border rounded-lg border border-border bg-background text-sm">
                <div className="flex flex-col gap-0.5 px-4 py-3">
                  <dt className="text-xs text-muted-foreground">{e.pack}</dt>
                  <dd>{packLabel(pack)}</dd>
                </div>
                <div className="flex flex-col gap-0.5 px-4 py-3">
                  <dt className="text-xs text-muted-foreground">{e.email}</dt>
                  <dd className="break-all">{fields.email}</dd>
                </div>
              </dl>
              <div className="flex w-full flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className={cn(buttonVariants({ variant: 'outline' }), 'h-10 flex-1 px-4')}
                >
                  {e.edit}
                </button>
                <Dialog.Close className={cn(buttonVariants(), 'h-10 flex-1 px-4')}>{e.close}</Dialog.Close>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
              <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 py-6 sm:px-6">
                <fieldset className="flex flex-col gap-2.5">
                  <legend className="mb-2.5 text-sm font-medium">{e.pack}</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {packOptions.map((option) => {
                      const selected = pack === option
                      const isCustom = option === 'custom'
                      return (
                        <label
                          key={String(option)}
                          className={cn(
                            'flex min-w-0 cursor-pointer flex-col gap-1 rounded-lg border p-3 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/30',
                            selected ? 'border-primary bg-primary/10' : 'border-border bg-background hover:border-input',
                          )}
                        >
                          <input
                            type="radio"
                            name={`${uid}-pack`}
                            className="sr-only"
                            checked={selected}
                            onChange={() => setPack(option)}
                          />
                          <span className="truncate text-xs font-medium text-muted-foreground">
                            {isCustom ? e.packCustom : t.pricing.tiers[option].name}
                          </span>
                          <span className="truncate font-mono text-sm font-semibold">
                            {isCustom
                              ? e.packCustomHint
                              : `${count.format(creditPacks[option].credits)} · ${money.format(creditPacks[option].price)}`}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id={`${uid}-name`} label={e.name} error={errors.name}>
                    <input
                      id={`${uid}-name`}
                      autoComplete="name"
                      value={fields.name}
                      onChange={update('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                      className={inputClass}
                    />
                  </Field>
                  <Field id={`${uid}-company`} label={e.company} hint={e.optional}>
                    <input
                      id={`${uid}-company`}
                      autoComplete="organization"
                      value={fields.company}
                      onChange={update('company')}
                      className={inputClass}
                    />
                  </Field>
                  <Field id={`${uid}-email`} label={e.email} error={errors.email}>
                    <input
                      id={`${uid}-email`}
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={fields.email}
                      onChange={update('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? `${uid}-email-error` : undefined}
                      className={inputClass}
                    />
                  </Field>
                  <Field id={`${uid}-country`} label={e.country} error={errors.country}>
                    <input
                      id={`${uid}-country`}
                      autoComplete="country-name"
                      value={fields.country}
                      onChange={update('country')}
                      aria-invalid={Boolean(errors.country)}
                      aria-describedby={errors.country ? `${uid}-country-error` : undefined}
                      className={inputClass}
                    />
                  </Field>
                  <Field id={`${uid}-volume`} label={e.volume} hint={e.optional}>
                    <select id={`${uid}-volume`} value={fields.volume} onChange={update('volume')} className={inputClass}>
                      <option value="">—</option>
                      {e.volumeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id={`${uid}-language`} label={e.language}>
                    <select
                      id={`${uid}-language`}
                      value={language}
                      onChange={(event) => setLanguage(event.target.value as Locale)}
                      className={inputClass}
                    >
                      {locales.map((l) => (
                        <option key={l.code} value={l.code}>
                          {`${l.label} · ${l.name}`}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field id={`${uid}-message`} label={e.message} hint={e.optional}>
                  <textarea
                    id={`${uid}-message`}
                    rows={4}
                    value={fields.message}
                    onChange={update('message')}
                    placeholder={e.messagePlaceholder}
                    className={cn(inputClass, 'h-auto resize-none py-2.5 leading-relaxed')}
                  />
                </Field>
              </div>

              <div className="flex flex-col gap-3 border-t border-border bg-background/60 px-5 py-4 sm:px-6">
                <button type="submit" className={cn(buttonVariants(), 'h-11 w-full px-5')}>
                  {e.submit}
                  <ArrowRight data-icon="inline-end" aria-hidden="true" />
                </button>
                {SALES_EMAIL && (
                  <p className="text-xs leading-relaxed break-words text-muted-foreground">
                    {e.note.replace('{email}', SALES_EMAIL)}
                  </p>
                )}
              </div>
            </form>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="flex items-baseline gap-1.5 text-sm font-medium">
        <span className="truncate">{label}</span>
        {hint && <span className="shrink-0 text-xs font-normal text-muted-foreground">{`(${hint})`}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
