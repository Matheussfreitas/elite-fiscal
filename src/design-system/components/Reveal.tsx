import type { ElementType, HTMLAttributes } from 'react'
import { useReveal } from '../hooks/useReveal'
import { cn } from '../lib/cn'

/** `as` aceita tags e componentes (ex.: `as={Card}`); props extras vão para o componente. */
type RevealProps = HTMLAttributes<HTMLElement> & { as?: ElementType } & Record<string, unknown>

/** Fade-in quando o bloco entra na tela (respeita prefers-reduced-motion). */
export function Reveal({ as: Tag = 'div', className, children, ...rest }: RevealProps) {
  const [ref, visible] = useReveal()
  return (
    <Tag
      ref={ref}
      className={cn(
        'transition-opacity duration-[1250ms] ease-out motion-reduce:opacity-100 motion-reduce:transition-none',
        visible ? 'opacity-100' : 'opacity-0',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  )
}
