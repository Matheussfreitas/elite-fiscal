import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/** tailwind-merge ciente dos tokens customizados (tamanhos de texto e cores semânticas). */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['hero', 'title-1', 'title-2', 'title-3', 'number', 'lead', 'body', 'eyebrow', 'note', 'caption'],
      spacing: ['gutter', 'section', 'section-sm'],
      container: ['page', 'narrow', 'text'],
      radius: ['pill'],
      shadow: ['lift', 'focus'],
    },
  },
})

/** Junta classes condicionais e resolve conflitos do Tailwind (a última vence). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
