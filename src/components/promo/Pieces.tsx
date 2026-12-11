import { useState, type ReactNode } from 'react'
import { Button, Img, PlayIcon, cn, type ImageAsset } from '../../design-system'
import { PROMO } from '../../data/blackFriday'

/** Fita listrada dourada (decorativa). */
export function StripeTape() {
  return <div aria-hidden="true" className="h-2 bg-stripes-gold" />
}

/** Miniatura de vídeo com botão de play e legenda opcional. */
export function VideoThumb({ image, caption, light = false }: { image: ImageAsset; caption?: ReactNode; light?: boolean }) {
  return (
    <div className="relative overflow-clip rounded-md">
      <Img image={image} light={light} className="block h-auto w-full rounded-md" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 grid size-[68px] -translate-1/2 place-items-center rounded-full bg-gradient-gold text-navy-900 shadow-lift"
      >
        <PlayIcon className="ml-[3px] size-[30px]" />
      </span>
      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-b from-transparent to-navy-950/90 px-3.5 pb-3 pt-7 text-sm font-light leading-snug [&_b]:block [&_b]:text-[17px] [&_b]:font-medium">
          {caption}
        </div>
      )}
    </div>
  )
}

/** Caixa do cupom com botão de copiar. */
export function CouponBox() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(PROMO.coupon)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* navegador sem permissão de clipboard: o cupom continua visível */
    }
  }

  return (
    <div className="mb-3.5 flex items-center justify-between gap-3 rounded-md border border-dashed border-gold-500 bg-gold-500/10 py-2.5 pl-4 pr-3 text-left">
      <div>
        <span className="block text-caption font-semibold tracking-[0.08em] text-fg-subtle">CUPOM DE HOJE</span>
        <strong className="text-2xl font-semibold tracking-[0.04em] text-gold-500">{PROMO.coupon}</strong>
      </div>
      <Button size="sm" onClick={copy}>
        {copied ? 'Copiado!' : 'Copiar'}
      </Button>
    </div>
  )
}

/** Barra fixa no rodapé com a contagem e atalho para os planos. */
export function FixedBar({ visible, label, time }: { visible: boolean; label: string; time: string }) {
  return (
    <div
      className={cn(
        'tone-dark fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t-2 border-gold-500 bg-navy-950 px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom,0px))] text-sm font-light leading-snug transition-transform duration-300 lg:justify-center lg:gap-8 lg:text-base',
        visible ? 'translate-y-0' : 'translate-y-[110%]',
      )}
    >
      <div>
        <b className="block text-xs font-semibold text-gold-500">{label}</b>
        acaba em <span className="font-medium tabular-nums">{time}</span>
      </div>
      <Button href="#planos" size="sm">
        Ver planos
      </Button>
    </div>
  )
}
