/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  IMAGENS DO SITE — troque os `null` pelo caminho da imagem.  ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * Enquanto o valor for `null`, o site mostra um placeholder com as dimensões
 * recomendadas. Para substituir:
 *   1. Coloque o arquivo em  /public/images/  (ex.: public/images/mentor.webp)
 *   2. Informe o caminho aqui:  src: '/images/mentor.webp'
 */
import type { ImageAsset } from '../design-system'

export type { ImageAsset }

export const images = {
  // Logo Elite Fiscal (símbolo dourado + texto branco). Usado no topo das páginas e no rodapé.
  logo: { src: '/images/elite-fiscal.png', alt: 'Elite Fiscal', width: 1024, height: 438, label: 'LOGO' },

  // Fundo do primeiro bloco (desktop e mobile/tablet)
  heroBgDesktop: { src: '/images/hero-bg.webp', width: 1536, height: 2688, label: 'FUNDO HERO (DESKTOP)' },
  heroBgMobile: { src: '/images/hero-bg.webp', width: 1536, height: 2688, label: 'FUNDO HERO (MOBILE)' },

  // Foto do mentor (seção "Conheça seu mentor"; paisagem, recortada em 4:5 no layout)
  mentor: { src: '/images/mentor-triathlon.webp', alt: 'Wyllo Marques correndo em prova de triathlon', width: 1800, height: 1200, label: 'FOTO DO MENTOR' },

  // Fotos dos depoimentos (quadradas, exibidas em círculo)
  testimonial1: { src: '/images/aprovados/camilla.webp', alt: 'Camilla Pascally', width: 400, height: 400, label: 'FOTO' },
  testimonial2: { src: '/images/aprovados/nayara.webp', alt: 'Nayara Meneses', width: 400, height: 400, label: 'FOTO' },
  testimonial3: { src: '/images/aprovados/carlos.webp', alt: 'Carlos Augusto', width: 400, height: 400, label: 'FOTO' },

  // Foto redonda do mentor (com aro dourado) — /lancamento
  mentorRound: { src: '/images/lancamento/wyllo-marques.jpg', alt: 'Wyllo Marques', width: 640, height: 640, label: 'FOTO DO MENTOR' },

  /* ───── Páginas de Black Friday ───── */

  // Foto do mentor (busto, proporção 4:5) no topo de /black-friday
  bfPhoto: { src: null, alt: 'Wyllo Marques', width: 800, height: 1000, label: 'FOTO DO MENTOR' },

  // Vídeo "Saiba como funciona a mentoria" em /black-friday/promo (miniatura 16:9)
  promoVideo: { src: null, alt: 'Como funciona a mentoria', width: 1280, height: 720, label: 'MINIATURA DO VÍDEO' },
} satisfies Record<string, ImageAsset>

export type ImageKey = keyof typeof images

/** Miniaturas dos vídeos de depoimento (/black-friday/promo). Edite `src`, `name` e `role`. */
export interface ProofVideo extends ImageAsset {
  name: string
  role: string
}

export const proofVideos: ProofVideo[] = [
  { name: 'Camilla Pascally', role: 'Aprovada no TJ/DF' },
  { name: 'Nayara Meneses', role: 'Aprovada na UERN' },
  { name: 'Carlos Augusto', role: 'Aprovado na PC/RN' },
].map((p) => ({ ...p, src: null, alt: `Depoimento de ${p.name}`, width: 1280, height: 720, label: 'MINIATURA DO VÍDEO' }))

/** Prints de depoimentos (/black-friday/promo). Adicione/remova itens livremente. */
export const proofPrints: ImageAsset[] = Array.from({ length: 6 }, (_, i) => ({
  src: null,
  alt: `Print de depoimento ${i + 1}`,
  width: 600,
  height: 800,
  label: 'PRINT DE DEPOIMENTO',
}))
