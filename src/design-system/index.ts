/**
 * Design system Elite Fiscal.
 * Importe sempre daqui: `import { Button, Section, Heading } from '../design-system'`.
 * Tokens (cores, fontes, tamanhos) em ./theme.css.
 */
export { cn } from './lib/cn'
export { useReveal } from './hooks/useReveal'

export { Container, Section, Stack } from './components/Layout'
export { Eyebrow, Heading, Accent, Text } from './components/Typography'
export { Button, buttonVariants, type ButtonProps } from './components/Button'
export { Card, Badge, IconCircle } from './components/Surface'
export {
  DateBadge,
  Countdown,
  Stat,
  NumberedList,
  CheckList,
  CheckCircle,
  Seta,
  BrandMark,
  type CountdownUnit,
  type CheckItem,
} from './components/Data'
export { Logo, Footer, type FooterContent } from './components/Brand'
export {
  Input,
  Field,
  LeadForm,
  maskPhone,
  inputClasses,
  type LeadField,
  type LeadFormText,
  type LeadFormProps,
  type Lead,
} from './components/Form'
export { Img, type ImageAsset } from './components/Img'
export { Reveal } from './components/Reveal'
export { Rich } from './components/Rich'
export * from './components/icons'
