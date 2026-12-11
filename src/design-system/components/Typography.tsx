import type { ComponentPropsWithoutRef, ElementType } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'
import { Rich } from './Rich'

/* ───────────── Eyebrow ───────────── */

type EyebrowProps = ComponentPropsWithoutRef<'span'> & { as?: ElementType }

/** Rótulo curto em caixa alta, dourado, acima dos títulos. */
export function Eyebrow({ as: Tag = 'span', className, ...rest }: EyebrowProps) {
  return (
    <Tag className={cn('text-eyebrow font-semibold uppercase tracking-[0.18em] text-accent', className)} {...rest} />
  )
}

/* ───────────── Heading ───────────── */

const headingVariants = cva('m-0 text-fg', {
  variants: {
    size: {
      hero: 'text-hero font-bold',
      1: 'text-title-1 font-bold',
      2: 'text-title-2 font-bold',
      3: 'text-title-3 font-bold tracking-[0.02em]',
    },
    /** Caixa alta é o padrão da marca; use `caps={false}` em frases longas e nomes próprios. */
    caps: {
      true: 'uppercase',
      false: '',
    },
    align: {
      left: '',
      center: 'text-center',
    },
  },
  defaultVariants: { size: 2, caps: true, align: 'left' },
})

const defaultTag = { hero: 'h1', 1: 'h2', 2: 'h2', 3: 'h3' } as const

type HeadingProps = ComponentPropsWithoutRef<'h2'> & VariantProps<typeof headingVariants> & { as?: ElementType }

export function Heading({ as, size, caps, align, className, ...rest }: HeadingProps) {
  const Tag = as ?? defaultTag[size ?? 2]
  return <Tag className={cn(headingVariants({ size, caps, align }), className)} {...rest} />
}

/* ───────────── Accent ───────────── */

/** Trecho em destaque dentro de um título ou texto (dourado no escuro, azul no claro). */
export function Accent({ className, ...rest }: ComponentPropsWithoutRef<'span'>) {
  return <span className={cn('text-accent', className)} {...rest} />
}

/* ───────────── Text ───────────── */

const textVariants = cva('m-0', {
  variants: {
    variant: {
      lead: 'text-lead font-light text-fg-muted',
      support: 'text-lg leading-[1.6] font-light text-fg-muted',
      body: 'text-body text-fg',
      small: 'text-base font-light leading-normal text-fg-muted',
      note: 'text-note text-fg-subtle',
      caption: 'text-caption text-fg-subtle',
    },
    /** Cor de <strong>/<b> dentro do texto (útil com `html`). */
    emphasis: {
      fg: '[&_b]:font-semibold [&_b]:text-fg [&_strong]:font-semibold [&_strong]:text-fg',
      accent: '[&_b]:font-semibold [&_b]:text-accent [&_strong]:font-semibold [&_strong]:text-accent',
    },
    align: {
      left: '',
      center: 'text-center',
    },
  },
  defaultVariants: { variant: 'support', emphasis: 'fg', align: 'left' },
})

type TextProps = ComponentPropsWithoutRef<'p'> &
  VariantProps<typeof textVariants> & {
    as?: ElementType
    /** Conteúdo com marcação simples vindo de src/data (renderizado via <Rich>). */
    html?: string
    vars?: Record<string, string>
  }

export function Text({ as: Tag = 'p', variant, emphasis, align, html, vars, className, children, ...rest }: TextProps) {
  const classes = cn(textVariants({ variant, emphasis, align }), className)
  if (html !== undefined) return <Rich as={Tag} html={html} vars={vars} className={classes} {...rest} />
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  )
}
