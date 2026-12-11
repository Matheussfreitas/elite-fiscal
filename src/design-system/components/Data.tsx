import { useId, type ReactNode } from 'react'
import { cn } from '../lib/cn'

/* ───────────── DateBadge ───────────── */

interface DateBadgeProps {
  day: string
  month: string
  /** Linha principal (ex.: "Quarta · 19h"). */
  title: ReactNode
  /** Linha secundária (ex.: "Horário de Brasília · gratuito"). */
  note?: ReactNode
  className?: string
}

/** Data de evento/live: bloco dourado com dia e mês + informações. */
export function DateBadge({ day, month, title, note, className }: DateBadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-stretch self-start overflow-clip rounded-md border-[1.5px] border-gold-500 text-left',
        className,
      )}
    >
      <div className="flex flex-col items-center justify-center bg-gold-500 px-4 py-2.5 leading-none text-navy-900">
        <small className="text-caption font-semibold tracking-[0.14em]">{month}</small>
        <strong className="text-[34px] font-extrabold leading-none">{day}</strong>
      </div>
      <div className="flex flex-col justify-center gap-1 px-4 py-2.5 sm:px-[18px]">
        <strong className="text-base font-bold uppercase tracking-[0.04em] text-fg sm:text-lg">{title}</strong>
        {note && <span className="text-[13px] text-fg-muted sm:text-sm">{note}</span>}
      </div>
    </div>
  )
}

/* ───────────── Countdown ───────────── */

export interface CountdownUnit {
  value: string | number
  label: string
}

interface CountdownProps {
  units: CountdownUnit[]
  /** `cells`: blocos grandes · `inline`: chips pequenos para barras. */
  variant?: 'cells' | 'inline'
  className?: string
}

/** Contagem regressiva (os valores vêm de `useCountdown`). */
export function Countdown({ units, variant = 'cells', className }: CountdownProps) {
  if (variant === 'inline') {
    return (
      <span className={cn('mx-2 inline-flex gap-1.5 align-middle', className)}>
        {units.map((u) => (
          <span
            key={u.label}
            className="inline-block min-w-9 rounded-sm bg-navy-900 px-1.5 py-0.5 font-bold tabular-nums text-gold-500"
          >
            {u.value}
            <small className="ml-px text-[9px] font-medium opacity-80">{u.label}</small>
          </span>
        ))}
      </span>
    )
  }
  return (
    <div className={cn('inline-flex gap-2.5', className)} role="timer">
      {units.map((u) => (
        <div
          key={u.label}
          className="min-w-[68px] rounded-md border border-navy-600 bg-navy-950 px-2 pb-2.5 pt-3 text-center sm:min-w-[76px]"
        >
          <strong className="block text-[34px] font-extrabold leading-none tabular-nums text-white sm:text-[40px]">
            {u.value}
          </strong>
          <small className="mt-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-500">
            {u.label}
          </small>
        </div>
      ))}
    </div>
  )
}

/* ───────────── Stat ───────────── */

interface StatProps {
  label: ReactNode
  value: ReactNode
  /** Texto menor antes do valor (ex.: "mais de"). */
  prefix?: ReactNode
  /** Posição do rótulo em relação ao valor. */
  labelPosition?: 'top' | 'bottom'
  size?: 'md' | 'lg'
  className?: string
}

/** Número/valor em destaque dourado com rótulo. */
export function Stat({ label, value, prefix, labelPosition = 'top', size = 'lg', className }: StatProps) {
  const labelEl = (
    <small className="text-caption font-semibold uppercase tracking-[0.14em] text-fg-muted">{label}</small>
  )
  return (
    <div className={cn('flex flex-col gap-0.5', className)}>
      {labelPosition === 'top' && labelEl}
      <strong
        className={cn(
          'font-extrabold leading-[1.05] text-accent',
          size === 'lg' ? 'text-[34px]' : 'text-xl font-bold',
        )}
      >
        {prefix && <em className="text-lg font-semibold not-italic">{prefix}</em>}
        {value}
      </strong>
      {labelPosition === 'bottom' && labelEl}
    </div>
  )
}

/* ───────────── Listas ───────────── */

/** Lista numerada 01, 02… com divisórias (agenda). */
export function NumberedList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ol className={cn('m-0 flex min-w-0 list-none flex-col p-0', className)}>
      {items.map((item, i) => (
        <li key={i} className="flex items-baseline gap-5 border-t border-border py-[22px] last:border-b">
          <span className="text-[15px] font-bold tracking-[0.08em] text-accent">{String(i + 1).padStart(2, '0')}</span>
          <span className="text-lead leading-[1.4] text-fg">{item}</span>
        </li>
      ))}
    </ol>
  )
}

export interface CheckItem {
  content: ReactNode
  /** Destaca o item com borda dourada. */
  highlight?: boolean
}

/** Lista com ícone de check dourado, cada item em um cartão. */
export function CheckList({ items, className }: { items: CheckItem[]; className?: string }) {
  return (
    <ul className={cn('m-0 grid list-none gap-3 p-0', className)}>
      {items.map((item, i) => (
        <li
          key={i}
          className={cn(
            'flex items-start gap-3 rounded-md border px-[18px] py-4 text-[17px] font-light leading-[1.45] text-fg-muted',
            '[&_strong]:font-semibold [&_strong]:text-fg',
            item.highlight
              ? 'border-gold-500 bg-gold-500/10 [&_strong]:text-gold-500'
              : 'border-navy-600 bg-navy-800/50',
          )}
        >
          <CheckCircle />
          <span>{item.content}</span>
        </li>
      ))}
    </ul>
  )
}

/** Check dourado dentro de círculo. */
export function CheckCircle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn('mt-px size-[22px] shrink-0', className)}>
      <circle cx="12" cy="12" r="11" className="fill-gold-500" />
      <path
        d="M7 12.5l3.2 3.2L17 9"
        fill="none"
        className="stroke-navy-900"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ───────────── Marca ───────────── */

/** Seta da campanha (derivada do símbolo Elite Fiscal). Sem `solid`, usa o gradiente dourado. */
export function Seta({ className, solid = false }: { className?: string; solid?: boolean }) {
  const id = useId()
  return (
    <svg className={cn('inline-block h-[1em] w-[1em] shrink-0', className)} viewBox="0 0 100 100" aria-hidden="true">
      {!solid && (
        <defs>
          <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--color-gold-200)" />
            <stop offset="1" stopColor="var(--color-gold-500)" />
          </linearGradient>
        </defs>
      )}
      <polygon points="4,4 98,50 4,96 32,50" fill={solid ? 'var(--color-gold-500)' : `url(#${id})`} />
    </svg>
  )
}

/** Assinatura tipográfica "Receita de Elite!". O tamanho segue o `font-size` (ex.: `text-[26px]`). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-[0.32em] whitespace-nowrap leading-none tracking-[-0.01em]', className)}>
      <Seta className="h-[0.95em] w-[0.95em]" />
      <span>
        <span className="font-medium text-white">Receita de </span>
        <span className="text-gradient-gold font-bold">Elite!</span>
      </span>
    </span>
  )
}
