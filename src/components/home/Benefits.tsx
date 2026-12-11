import { Accent, Card, CheckIcon, Heading, Section, Text } from '../../design-system'
import { benefits } from '../../data/content'

export default function Benefits() {
  const { title, items, footnotes } = benefits
  return (
    <Section tone="light" containerClassName="flex flex-col items-center gap-10">
      <Heading align="center" className="max-w-[44rem]">
        {title.before}
        <Accent>{title.highlight}</Accent>
      </Heading>

      <div className="grid w-full gap-3 md:grid-cols-2 lg:grid-cols-3">
        {items.map((text) => (
          <Card key={text} className="flex flex-col gap-4">
            <CheckIcon aria-hidden="true" className="size-7 fill-gold-500" />
            <p className="m-0 text-lg font-light leading-[1.4] text-fg-muted">{text}</p>
          </Card>
        ))}
      </div>

      <Text variant="small" align="center" className="max-w-[44rem]">
        {footnotes.map((note, i) => (
          <span key={note}>
            {i > 0 && <br />}
            {note}
          </span>
        ))}
      </Text>
    </Section>
  )
}
