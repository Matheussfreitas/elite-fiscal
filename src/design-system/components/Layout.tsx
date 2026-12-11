import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'

/* ───────────── Container ───────────── */

const containerVariants = cva('relative mx-auto w-full px-gutter', {
  variants: {
    size: {
      page: 'max-w-page',
      narrow: 'max-w-narrow',
      text: 'max-w-text',
    },
  },
  defaultVariants: { size: 'page' },
})

type ContainerProps = ComponentPropsWithoutRef<'div'> & VariantProps<typeof containerVariants> & { as?: ElementType }

/** Largura máxima + respiro lateral padrão (1240px · 900px · 720px). */
export function Container({ as: Tag = 'div', size, className, ...rest }: ContainerProps) {
  return <Tag className={cn(containerVariants({ size }), className)} {...rest} />
}

/* ───────────── Section ───────────── */

const sectionVariants = cva('relative', {
  variants: {
    /** Superfície da seção. `light` troca as cores semânticas (fg, accent…) para fundo claro. */
    tone: {
      base: 'tone-dark bg-navy-900',
      deep: 'tone-dark bg-navy-950',
      raised: 'tone-dark bg-navy-800',
      ground: 'tone-dark bg-ground',
      glow: 'tone-dark bg-glow',
      light: 'tone-light bg-white',
    },
    spacing: {
      default: 'py-section',
      sm: 'py-section-sm',
      none: '',
    },
    bordered: {
      true: 'border-t border-navy-600',
      false: '',
    },
  },
  defaultVariants: { tone: 'base', spacing: 'default', bordered: false },
})

type SectionProps = Omit<ComponentPropsWithoutRef<'section'>, 'children'> &
  VariantProps<typeof sectionVariants> & {
    as?: ElementType
    /** Envolve o conteúdo em <Container>. Passe `false` para controlar o layout manualmente. */
    container?: VariantProps<typeof containerVariants>['size'] | false
    containerClassName?: string
    children?: ReactNode
  }

/** Bloco de página: fundo (tone), espaçamento vertical padrão e Container interno. */
export function Section({
  as: Tag = 'section',
  tone,
  spacing,
  bordered,
  container = 'page',
  containerClassName,
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag className={cn(sectionVariants({ tone, spacing, bordered }), className)} {...rest}>
      {container === false ? (
        children
      ) : (
        <Container size={container} className={containerClassName}>
          {children}
        </Container>
      )}
    </Tag>
  )
}

/* ───────────── Stack ───────────── */

type StackProps = ComponentPropsWithoutRef<'div'> & { as?: ElementType }

/** Coluna flex com gap padrão de 16px (sobrescreva com `gap-*`). */
export function Stack({ as: Tag = 'div', className, ...rest }: StackProps) {
  return <Tag className={cn('flex min-w-0 flex-col gap-4', className)} {...rest} />
}
