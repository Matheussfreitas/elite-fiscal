import { useId, useState, type ComponentPropsWithoutRef, type FormEvent, type ReactNode, type Ref } from 'react'
import { cn } from '../lib/cn'
import { Button } from './Button'

/* ───────────── Input / Field ───────────── */

export const inputClasses = cn(
  'min-h-13 w-full rounded-md border-[1.5px] border-line-strong bg-navy-950 px-4 text-[17px] text-white',
  'placeholder:text-subtle focus:border-gold-500 focus:shadow-focus focus:outline-none',
  'aria-invalid:border-danger',
)

type InputProps = ComponentPropsWithoutRef<'input'> & { ref?: Ref<HTMLInputElement> }

export function Input({ className, ...rest }: InputProps) {
  return <input className={cn(inputClasses, className)} {...rest} />
}

type FieldProps = InputProps & {
  label: string
  /** Mantém o rótulo só para leitores de tela (formulários compactos). */
  hideLabel?: boolean
}

/** Rótulo + input. */
export function Field({ label, hideLabel = false, id, className, ...rest }: FieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={inputId}
        className={cn(
          'text-note font-semibold uppercase tracking-[0.06em] text-fg-muted',
          hideLabel && 'sr-only',
        )}
      >
        {label}
      </label>
      <Input id={inputId} {...rest} />
    </div>
  )
}

/* ───────────── LeadForm ───────────── */

export type LeadField = 'name' | 'email' | 'whatsapp'

export interface LeadFormText {
  fields: Partial<Record<LeadField, { label: string; placeholder: string }>>
  button: string
  sending: string
  success: ReactNode
  errorName?: string
  errorEmail: string
  errorWhatsapp: string
  errorSend: string
  note?: string
}

export interface LeadFormProps {
  /** Campos exibidos, na ordem. */
  fields: LeadField[]
  text: LeadFormText
  /** POST JSON { name?, email, whatsapp, page }. `null` só valida e mostra o sucesso. */
  endpoint: string | null
  /** Redireciona após o envio. */
  thanksUrl?: string | null
  /** Esconde os rótulos visualmente (ficam para leitores de tela). */
  hideLabels?: boolean
  /** Ícone antes do texto do botão. */
  icon?: ReactNode
  /** Ref do primeiro campo (para focar a partir de um CTA). */
  firstFieldRef?: Ref<HTMLInputElement>
  /** Envio customizado; quando presente substitui o POST JSON do `endpoint`. */
  send?: (lead: Lead) => Promise<void>
  /** Rastreamento customizado do sucesso; padrão: `dataLayer.push({ event: 'lead_ok' })`. */
  onLead?: () => void
  /** Atraso (ms) antes de redirecionar para `thanksUrl`, para os eventos de rastreamento saírem. */
  redirectDelay?: number
  className?: string
}

/** Dados validados enviados pelo `LeadForm` (`name` vazio quando o campo não é exibido). */
export interface Lead {
  name: string
  email: string
  whatsapp: string
}

/** Máscara (DD) 99999-9999 */
export function maskPhone(value: string) {
  const d = value.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '').slice(0, 11)
  if (d.length > 7) return `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  return d
}

const INPUT_ATTRS: Record<LeadField, ComponentPropsWithoutRef<'input'>> = {
  name: { type: 'text', autoComplete: 'name' },
  email: { type: 'email', autoComplete: 'email', inputMode: 'email' },
  whatsapp: { type: 'tel', autoComplete: 'tel-national', inputMode: 'tel', maxLength: 16 },
}

type Status = 'idle' | 'sending' | 'done'

/** Formulário de captação de leads (nome opcional, e-mail, WhatsApp), com validação, honeypot e dataLayer. */
export function LeadForm({
  fields,
  text,
  endpoint,
  thanksUrl = null,
  hideLabels = false,
  icon,
  firstFieldRef,
  send,
  onLead,
  redirectDelay = 0,
  className,
}: LeadFormProps) {
  const uid = useId()
  const [values, setValues] = useState<Record<LeadField, string>>({ name: '', email: '', whatsapp: '' })
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState<{ field: LeadField | null; text: string }>({ field: null, text: '' })
  const [status, setStatus] = useState<Status>('idle')

  function update(field: LeadField, value: string) {
    setValues((v) => ({ ...v, [field]: field === 'whatsapp' ? maskPhone(value) : value }))
    if (error.text) setError({ field: null, text: '' })
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (honeypot) return // bot

    const name = values.name.trim()
    const email = values.email.trim().toLowerCase()
    const whatsapp = values.whatsapp.replace(/\D/g, '')
    if (fields.includes('name') && name.length < 2) return setError({ field: 'name', text: text.errorName ?? '' })
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return setError({ field: 'email', text: text.errorEmail })
    if (whatsapp.length < 10 || whatsapp.length > 11) return setError({ field: 'whatsapp', text: text.errorWhatsapp })

    setError({ field: null, text: '' })
    setStatus('sending')

    try {
      if (send) {
        await send({ name, email, whatsapp })
      } else if (endpoint) {
        const payload = { ...(fields.includes('name') ? { name } : {}), email, whatsapp, page: window.location.pathname }
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
      }
      if (onLead) {
        onLead()
      } else {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ event: 'lead_ok' })
      }
      if (thanksUrl) {
        setTimeout(() => {
          window.location.href = thanksUrl
        }, redirectDelay)
        return
      }
      setStatus('done')
    } catch {
      setStatus('idle')
      setError({ field: null, text: text.errorSend })
    }
  }

  if (status === 'done') {
    return (
      <p
        className="m-0 rounded-md border border-navy-600 bg-navy-800 px-5 py-[18px] text-lg font-light leading-normal text-fg-muted [&_strong]:font-semibold [&_strong]:text-gold-500"
        role="status"
      >
        {text.success}
      </p>
    )
  }

  const errorId = `${uid}-error`

  return (
    <form className={cn('flex flex-col gap-3.5', className)} onSubmit={handleSubmit} noValidate>
      {fields.map((key, i) => {
        const t = text.fields[key]
        return (
          <Field
            key={key}
            id={`${uid}-${key}`}
            ref={i === 0 ? firstFieldRef : undefined}
            name={key}
            label={t?.label ?? key}
            placeholder={t?.placeholder}
            hideLabel={hideLabels}
            value={values[key]}
            onChange={(e) => update(key, e.target.value)}
            aria-invalid={error.field === key}
            aria-describedby={error.field === key ? errorId : undefined}
            required
            {...INPUT_ATTRS[key]}
          />
        )
      })}
      <input
        className="absolute -left-[9999px] size-px opacity-0"
        type="text"
        name="site"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        aria-hidden="true"
      />
      {error.text && (
        <p id={errorId} className="m-0 text-sm font-semibold text-danger" role="alert">
          {error.text}
        </p>
      )}
      <Button type="submit" size="lg" block className="mt-1.5" disabled={status === 'sending'}>
        {icon}
        <span>{status === 'sending' ? text.sending : text.button}</span>
      </Button>
      {text.note && <p className="m-0 text-note text-fg-subtle">{text.note}</p>}
    </form>
  )
}
