import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Container } from './Layout'

const LOGO = { src: '/images/brand/elite-fiscal.png', width: 1024, height: 438 }

/** Logo Elite Fiscal (símbolo dourado + texto branco). Controle o tamanho pela altura (`h-*`). */
export function Logo({ className, alt = 'Elite Fiscal' }: { className?: string; alt?: string }) {
  return <img src={LOGO.src} width={LOGO.width} height={LOGO.height} alt={alt} className={cn('h-10 w-auto', className)} />
}

/* ───────────── Footer ───────────── */

export interface FooterContent {
  partners?: string
  legal?: string
  copyright: string
  credit?: { label: string; name: string; url: string }
}

/** Rodapé padrão de todas as páginas (dados em src/data/site.ts). */
export function Footer({ content, extra }: { content: FooterContent; extra?: ReactNode }) {
  const { partners, legal, copyright, credit } = content
  return (
    <footer className="tone-dark border-t border-navy-600 bg-navy-950">
      <Container className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-10">
        <Logo alt="Mentoria Elite Fiscal" className="h-[34px]" />
        {partners && <span className="text-note text-fg-subtle">{partners}</span>}
        {extra}
        <div className="flex basis-full flex-wrap items-end justify-between gap-x-12 gap-y-3 border-t border-navy-600 pt-6 text-caption leading-normal text-fg-subtle">
          <div className="flex max-w-[720px] flex-col gap-1">
            {legal && <p className="m-0">{legal}</p>}
            <p className="m-0">{copyright}</p>
          </div>
          {credit && (
            <p className="m-0">
              {credit.label}{' '}
              <a
                className="text-fg-muted underline underline-offset-3 transition-opacity hover:opacity-75"
                href={credit.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {credit.name}
              </a>
            </p>
          )}
        </div>
      </Container>
    </footer>
  )
}
