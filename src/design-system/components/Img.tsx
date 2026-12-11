import { cn } from '../lib/cn'

/** Imagem do site (ver src/data/images.ts). Sem `src`, mostra placeholder com as dimensões recomendadas. */
export interface ImageAsset {
  src: string | null
  alt?: string
  width: number
  height: number
  /** Texto do placeholder enquanto não houver imagem. */
  label?: string
}

interface ImgProps {
  image: ImageAsset
  className?: string
  /** Placeholder para fundos claros. */
  light?: boolean
  round?: boolean
  loading?: 'lazy' | 'eager'
}

export function Img({ image, className, light = false, round = false, loading = 'lazy' }: ImgProps) {
  const { src, alt = '', width, height, label } = image

  if (src) {
    return (
      <img
        className={cn(round && 'rounded-full', className)}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
      />
    )
  }

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-1 overflow-hidden border border-dashed text-center text-caption font-semibold uppercase tracking-[0.08em]',
        'bg-placeholder',
        light
          ? 'border-navy-900/30 bg-navy-900/5 text-navy-900/60'
          : 'border-white/35 bg-line-strong/25 text-white/75',
        round && 'rounded-full',
        className,
      )}
      style={{ aspectRatio: `${width} / ${height}` }}
      role="img"
      aria-label={alt || label}
    >
      <span>{label}</span>
      <small className="font-normal tracking-[0.04em] opacity-80">
        {width}×{height}
      </small>
    </div>
  )
}
