import { Accent, Badge, Card, Heading, Reveal, Section } from '../../design-system'
import { PillarIcon1, PillarIcon2, PillarIcon3 } from '../../design-system'
import { pillars } from '../../data/content'
import CtaButton from './CtaButton'

const ICONS = [PillarIcon1, PillarIcon2, PillarIcon3]

export default function Pillars() {
  const { title, items } = pillars
  return (
    <Section tone="glow" bordered containerClassName="flex flex-col items-center gap-12">
      <Heading align="center" className="max-w-[45rem]">
        {title.before}
        <Accent>{title.highlight}</Accent>
      </Heading>

      <div className="grid w-full gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {items.map((item, i) => {
          const Icon = ICONS[i]!
          return (
            <Reveal key={item.title} as={Card} padding="lg" className="flex flex-col gap-5">
              <Badge variant="solid" className="absolute -top-3 left-6">
                Pilar {i + 1}
              </Badge>
              <Icon aria-hidden="true" className="size-20 max-md:self-center" />
              <Heading size={3} as="h3">
                {item.title}
              </Heading>
              <p className="m-0 text-lg font-light leading-normal text-fg-muted">{item.text}</p>
            </Reveal>
          )
        })}
      </div>

      <CtaButton />
    </Section>
  )
}
