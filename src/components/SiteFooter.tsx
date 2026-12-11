import { Footer } from '../design-system'
import { siteFooter } from '../data/site'

/** Rodapé padrão: use em todas as páginas. */
export default function SiteFooter() {
  return <Footer content={siteFooter} />
}
