import type { ComponentPropsWithoutRef, ElementType } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'

/* ───────────── Card ───────────── */

const cardVariants = cva('relative rounded-md border', {
  variants: {
    tone: {
      /** Padrão: navy elevado com borda navy-600. */
      raised: 'tone-dark border-navy-600 bg-navy-800',
      /** Sutil, para grades sobre fundos navy. */
      subtle: 'tone-dark border-navy-600 bg-navy-800/50',
      /** Destaque com borda dourada. */
      featured: 'tone-dark border-gold-500 bg-gold-500/8',
      /** Cartão claro (depoimentos). */
      light: 'tone-light border-transparent bg-paper',
    },
    padding: {
      none: '',
      sm: 'p-4 sm:p-5',
      md: 'p-6',
      lg: 'p-6 sm:p-10',
    },
  },
  defaultVariants: { tone: 'raised', padding: 'md' },
})

type CardProps = ComponentPropsWithoutRef<'div'> & VariantProps<typeof cardVariants> & { as?: ElementType }

export function Card({ as: Tag = 'div', tone, padding, className, ...rest }: CardProps) {
  return <Tag className={cn(cardVariants({ tone, padding }), className)} {...rest} />
}

/* ───────────── Badge ───────────── */

const badgeVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-semibold uppercase tracking-[0.08em]',
  {
    variants: {
      variant: {
        solid: 'bg-gradient-gold text-navy-900',
        soft: 'bg-gold-500/15 text-gold-500',
        outline: 'border-[1.5px] border-gold-500 text-fg',
        dark: 'bg-navy-900 text-gold-500',
      },
      size: {
        sm: 'px-3 py-1 text-caption',
        md: 'px-4 py-1.5 text-note',
      },
    },
    defaultVariants: { variant: 'soft', size: 'sm' },
  },
)

type BadgeProps = ComponentPropsWithoutRef<'span'> & VariantProps<typeof badgeVariants>

/** Selo/etiqueta em pílula (desconto, "só hoje", "pilar 1"…). */
export function Badge({ variant, size, className, ...rest }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...rest} />
}

/* ───────────── IconCircle ───────────── */

/** Ícone de linha dentro de um círculo dourado translúcido. */
export function IconCircle({ className, ...rest }: ComponentPropsWithoutRef<'span'>) {
  return (
    <span
      className={cn(
        'grid size-12 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-500 [&_svg]:size-6',
        className,
      )}
      {...rest}
    />
  )
}
