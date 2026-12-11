import { Card, Img, QuoteIcon, Reveal, Section } from '../../design-system'
import { testimonials } from '../../data/content'
import { images } from '../../data/images'

export default function Testimonials() {
  return (
    <Section tone="deep" bordered containerClassName="grid gap-5 lg:grid-cols-3">
      {testimonials.map((t) => (
        <Reveal key={t.name} as={Card} tone="light" padding="lg" className="flex flex-col gap-5">
          <QuoteIcon aria-hidden="true" className="size-12 fill-navy-900" />
          <p className="m-0 flex-1 text-lg font-light leading-[1.4] text-fg-muted">{t.text}</p>
          <div className="flex items-center gap-4">
            <Img image={images[t.image]} light round className="w-20 shrink-0 lg:w-24" />
            <div>
              <h3 className="m-0 mb-1 text-xl font-semibold leading-tight text-fg">{t.name}</h3>
              <p className="m-0 text-lg font-light text-fg-subtle">{t.role}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </Section>
  )
}
