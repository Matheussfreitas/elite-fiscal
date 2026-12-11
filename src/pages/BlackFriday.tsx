import { useRef, type MouseEvent } from 'react'
import CountdownBar from '../components/black-friday/CountdownBar'
import Tapes from '../components/black-friday/Tapes'
import SiteFooter from '../components/SiteFooter'
import {
  Accent,
  Button,
  Card,
  CheckList,
  DateBadge,
  Heading,
  Img,
  LeadForm,
  Logo,
  Reveal,
  Rich,
  Section,
  Stack,
  Text,
  WhatsappIcon,
} from '../design-system'
import { bf, EVENT } from '../data/blackFriday'
import { testimonials } from '../data/content'
import { images } from '../data/images'

export default function BlackFriday() {
  const emailRef = useRef<HTMLInputElement>(null)
  const { hero, agenda, approved, bio, final } = bf

  /** Botões "inscreva-se" levam ao formulário do topo. */
  function goToForm(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => emailRef.current?.focus({ preventScroll: true }), 600)
  }

  return (
    <main className="overflow-clip">
      <CountdownBar />

      {/* ───── Hero com formulário ───── */}
      <Section tone="ground" spacing="sm" id="bf-topo" containerClassName="grid items-center gap-10 md:grid-cols-[minmax(0,540px)_1fr]">
        <Stack className="gap-5">
          <Logo className="h-14 self-start md:h-20" />
          <DateBadge day={EVENT.day} month={EVENT.month} title={EVENT.weekday} note={EVENT.channel} />
          <Heading size="hero" caps={false}>
            {hero.title.before}
            <span className="text-gradient-gold">{hero.title.accent}</span>
          </Heading>
          <Text variant="lead">
            <strong className="font-normal text-fg">
              {hero.subtitle.strong}
              <b className="font-semibold text-accent">{hero.subtitle.highlight}</b>
              {hero.subtitle.end}
            </strong>
            {hero.subtitle.rest}
          </Text>
          <LeadForm
            fields={['email', 'whatsapp']}
            text={hero.form}
            endpoint={EVENT.leadEndpoint}
            thanksUrl={EVENT.thanksUrl}
            hideLabels
            icon={<WhatsappIcon />}
            firstFieldRef={emailRef}
          />
        </Stack>

        <Img
          image={images.bfPhoto}
          className="mx-auto aspect-[4/5] h-auto w-full max-w-[440px] rounded-2xl object-cover object-top md:mr-0"
        />
      </Section>

      <Tapes />

      {/* ───── O que você vai ver ───── */}
      <Section container="text" containerClassName="flex flex-col gap-4">
        <Heading caps={false}>
          {agenda.title} <Accent>{EVENT.longDate}</Accent>
        </Heading>
        {agenda.paragraphs.map((p) => (
          <Text key={p} html={p} />
        ))}
        <CheckList
          className="my-4"
          items={agenda.items.map((item) =>
            typeof item === 'object'
              ? { content: <Rich html={item.text} />, highlight: true }
              : { content: <Rich html={item} /> },
          )}
        />
        <Button href="#bf-topo" onClick={goToForm} size="lg" className="self-center">
          {agenda.cta}
        </Button>
      </Section>

      {/* ───── Aprovados ───── */}
      <Section tone="light" containerClassName="flex flex-col gap-8">
        <Heading align="center" caps={false}>
          {approved.title.before}
          <Accent>{approved.title.accent}</Accent>
        </Heading>
        <div className="grid gap-3 md:grid-cols-3">
          {testimonials.map((t) => (
            <Reveal
              key={t.name}
              as={Card}
              tone="light"
              className="flex items-center gap-4 md:flex-col md:justify-center md:px-5 md:py-7 md:text-center"
            >
              <Img image={images[t.image]} light round className="w-[72px] shrink-0" />
              <div>
                <strong className="block text-xl font-semibold leading-tight text-fg">{t.name}</strong>
                <span className="mt-0.5 block text-[17px] font-light text-fg-subtle">{t.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ───── Quem sou eu ───── */}
      <Section tone="ground" bordered containerClassName="grid items-center gap-12 md:grid-cols-[380px_1fr]">
        <Img image={images.mentor} className="mx-auto h-auto w-full max-w-[360px] rounded-md" />
        <Stack>
          <Heading caps={false}>
            {bio.title.before}
            <Accent>{bio.title.accent}</Accent>
          </Heading>
          {bio.paragraphs.map((p) => (
            <Text key={p} html={p} />
          ))}
        </Stack>
      </Section>

      {/* ───── CTA final ───── */}
      <Section tone="deep" bordered container="narrow" containerClassName="flex flex-col items-center gap-6 text-center">
        <Heading align="center" caps={false}>
          {final.title.before}
          <Accent>{final.title.accent}</Accent>
        </Heading>
        <Text>{EVENT.whenLabel}</Text>
        <Button href="#bf-topo" onClick={goToForm} size="lg">
          {final.cta}
        </Button>
      </Section>

      <SiteFooter />
    </main>
  )
}
