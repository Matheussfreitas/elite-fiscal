import { Accent, Card, Eyebrow, Heading, Img, Section, Stack, Text } from '../../design-system'
import { mentor } from '../../data/content'
import { images } from '../../data/images'
import CtaButton from './CtaButton'

export default function Mentor() {
  const [first, ...rest] = mentor.name.split(' ')
  return (
    <Section tone="ground" bordered>
      <Card padding="none" className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:p-16">
        <Stack className="gap-5 max-lg:order-2">
          <Eyebrow>{mentor.eyebrow}</Eyebrow>
          <Heading size={1} caps={false}>
            {first} <Accent>{rest.join(' ')}</Accent>
          </Heading>
          <div className="flex flex-col gap-5">
            {mentor.bio.map((paragraph) => (
              <Text key={paragraph}>{paragraph}</Text>
            ))}
          </div>
          <CtaButton className="self-start max-sm:self-stretch" />
        </Stack>

        <Img
          image={images.mentor}
          className="mx-auto aspect-[4/5] h-auto w-full max-w-[30rem] rounded-md object-cover object-[50%_90%]"
        />
      </Card>
    </Section>
  )
}
