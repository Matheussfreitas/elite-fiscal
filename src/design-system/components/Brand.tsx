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
  /** `logo`: SVG monocromático, pintado na cor do link (via máscara). */
  credit?: { label: string; name: string; url: string; logo?: string }
}

/** Rodapé padrão de todas as páginas (dados em src/data/site.ts). */
export function Footer({ content, extra }: { content: FooterContent; extra?: ReactNode }) {
  const { partners, legal, copyright, credit } = content
  return (
    <footer className="tone-dark border-t border-navy-600 bg-navy-950">
      <Container className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 py-10">
        <Logo alt="Mentoria Elite Fiscal" className="h-[34px]" />
        {partners && <span className="text-base text-fg-subtle">{partners}</span>}
        {extra}
        <div className="flex basis-full flex-wrap items-end justify-between gap-x-12 gap-y-3 border-t border-navy-600 pt-6 text-sm leading-normal text-fg-subtle">
          <div className="flex max-w-[720px] flex-col gap-1">
            {legal && <p className="m-0">{legal}</p>}
            <p className="m-0">{copyright}</p>
          </div>
          {credit && (
            <p className="m-0 flex flex-col items-center gap-1.5 text-center text-lg">
              <span>{credit.label}:</span>
              <a
                className="inline-flex items-center gap-2 text-fg-muted transition-opacity hover:opacity-75"
                href={credit.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {credit.logo && (
                  <span
                    aria-hidden="true"
                    className="inline-block size-6 bg-current mask-contain mask-center mask-no-repeat"
                    style={{ maskImage: `url(${credit.logo})` }}
                  />
                )}
                <span className="underline underline-offset-3">{credit.name}</span>
              </a>
            </p>
          )}
        </div>
      </Container>
    </footer>
  )
}
