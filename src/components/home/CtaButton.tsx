import { Button } from '../../design-system'
import { CTA_LABEL, CTA_URL } from '../../data/content'

/** CTA padrão da mentoria ("QUERO DISPUTAR UMA VAGA"), abre o formulário de qualificação. */
export default function CtaButton({ className }: { className?: string }) {
  return (
    <Button href={CTA_URL} external className={className}>
      {CTA_LABEL}
    </Button>
  )
}
