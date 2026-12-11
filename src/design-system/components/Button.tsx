import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/cn'

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2.5 rounded-pill border-0 text-center font-bold uppercase tracking-[0.06em]',
    'cursor-pointer no-underline transition-[background,filter,opacity] duration-200',
    'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white',
    'disabled:cursor-progress disabled:opacity-70 [&_svg]:size-[1.35em] [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        /** CTA principal: gradiente dourado. */
        primary: 'bg-gradient-gold text-navy-900 hover:bg-none hover:bg-gold-400',
        /** Secundário: contorno dourado. */
        ghost: 'border-[1.5px] border-solid border-gold-500 bg-transparent text-gold-500 hover:bg-gold-500/10',
        /** Sólido escuro (sobre fundos dourados). */
        dark: 'bg-navy-900 text-gold-500 hover:bg-navy-800',
      },
      size: {
        sm: 'min-h-10 px-5 text-sm',
        md: 'min-h-13 px-7 py-3 text-sm sm:text-base',
        lg: 'min-h-14 px-8 py-3.5 text-base',
      },
      block: {
        true: 'flex w-full',
        false: '',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md', block: false },
  },
)

type Variants = VariantProps<typeof buttonVariants>
type AsButton = Variants & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type AsLink = Variants & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean }
export type ButtonProps = AsButton | AsLink

/** Botão da marca. Com `href` vira <a> (`external` abre em nova aba). */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, block, className, external, ...rest } = props
    const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return <a className={cn(buttonVariants({ variant, size, block }), className)} {...ext} {...rest} />
  }
  const { variant, size, block, className, type = 'button', ...rest } = props
  return <button type={type} className={cn(buttonVariants({ variant, size, block }), className)} {...rest} />
}
