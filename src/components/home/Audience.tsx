import { Accent, Card, Heading, Reveal, Section } from '../../design-system'
import { AudienceIcon1, AudienceIcon2, AudienceIcon3, AudienceIcon4, AudienceIcon5, ScrollIcon } from '../../design-system'
import { audience } from '../../data/content'
import CtaButton from './CtaButton'

const ICONS = [AudienceIcon1, AudienceIcon2, AudienceIcon3, AudienceIcon4, AudienceIcon5]

export default function Audience() {
  const { title, items } = audience
  return (
    <Section containerClassName="flex flex-col items-center gap-10">
      <ScrollIcon aria-hidden="true" className="h-16 w-auto animate-nudge motion-reduce:animate-none" />
      <Heading align="center">
        {title.before}
        <Accent>{title.highlight}</Accent>
        {title.after}
      </Heading>

      <div className="flex w-full flex-wrap justify-center gap-5">
        {items.map((text, i) => {
          const Icon = ICONS[i]!
          return (
            <Reveal
              key={text}
              as={Card}
              tone="subtle"
              padding="lg"
              className="flex w-full flex-col gap-6 md:w-[calc(50%-10px)] lg:w-[calc((100%-40px)/3)]"
            >
              <Icon aria-hidden="true" className="size-16" />
              <h3 className="m-0 text-xl font-light leading-[1.35] text-fg">{text}</h3>
            </Reveal>
          )
        })}
      </div>

      <CtaButton />
    </Section>
  )
}
