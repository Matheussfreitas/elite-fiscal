import { useEffect, useRef, type MouseEvent } from 'react'
import SiteFooter from '../components/SiteFooter'
import {
  Accent,
  BrandMark,
  Button,
  Card,
  Container,
  DateBadge,
  Eyebrow,
  Heading,
  Img,
  LeadForm,
  Logo,
  NumberedList,
  Section,
  Seta,
  Stack,
  Stat,
  Text,
} from '../design-system'
import { sendLeadToSheet, trackLead } from '../lib/leads'
import { LIVE, lancamento as c } from '../data/lancamento'
import { images } from '../data/images'

export default function Lancamento() {
  const nameRef = useRef<HTMLInputElement>(null)
  const { hero, form, agenda, contest, seats, mentor, final } = c

  useEffect(() => {
    const previous = document.title
    document.title = 'Receita de Elite! · Inscrição na live'
    return () => {
      document.title = previous
    }
  }, [])

  /** CTA final: volta ao topo (header visível) e foca o formulário. */
  function goToForm(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 600)
  }

  return (
    <main className="overflow-clip">
      {/* ===== HERO ===== */}
      <Section tone="ground" spacing="none" container={false} className="overflow-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[20%] left-[38%] h-[140%] w-[34%] -skew-x-[22deg] bg-linear-to-b from-navy-700/35 to-navy-950/0"
        />
        <Seta solid className="pointer-events-none absolute -right-[8%] top-[8%] h-auto w-[46%] opacity-[0.06]" />

        <header className="relative mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-gutter pt-7">
          <BrandMark className="text-[26px]" />
          <span className="flex items-center gap-2.5 text-note tracking-[0.04em] text-fg-muted">
            Uma Mentoria <Logo className="h-[26px]" />
          </span>
        </header>

        <div
          id="inscricao"
          className="relative mx-auto flex max-w-page flex-wrap items-center gap-x-[clamp(40px,6vw,96px)] gap-y-10 px-gutter pb-[clamp(56px,7vw,104px)] pt-[clamp(40px,6vw,88px)]"
        >
          <Stack className="flex-[1_1_520px] gap-6">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <Heading size="hero">
              {hero.title.before}
              <Accent>{hero.title.accent}</Accent>
            </Heading>
            <Text variant="lead" className="max-w-[560px]">
              {hero.lead.before}
              <strong className="font-semibold text-fg">{hero.lead.strong}</strong>
              {hero.lead.after}
            </Text>
            <DateBadge
              day={LIVE.day}
              month={LIVE.month}
              title={LIVE.weekdayTime}
              note={`Horário de Brasília · ao vivo no ${LIVE.platform}`}
            />
          </Stack>

          <Card padding="none" className="flex min-w-0 max-w-[480px] flex-[1_1_380px] flex-col gap-5 p-[clamp(24px,3vw,40px)]">
            <span className="text-[22px] font-bold uppercase tracking-[0.02em]">{form.title}</span>
            <LeadForm
              fields={['name', 'email', 'whatsapp']}
              text={form}
              endpoint={null}
              send={(lead) => sendLeadToSheet(LIVE.sheetUrl, lead)}
              onLead={() => trackLead('lead_lancamento')}
              thanksUrl={LIVE.thanksUrl}
              redirectDelay={400}
              firstFieldRef={nameRef}
            />
          </Card>
        </div>
      </Section>

      {/* ===== O QUE VOCÊ VAI VER ===== */}
      <Section containerClassName="flex flex-wrap gap-x-16 gap-y-10">
        <Stack className="flex-[1_1_320px]">
          <Eyebrow>{agenda.eyebrow}</Eyebrow>
          <Heading>{agenda.title}</Heading>
          <Text className="leading-[1.55]">{agenda.text}</Text>
        </Stack>
        <NumberedList items={agenda.items} className="flex-[2_1_520px]" />
      </Section>

      {/* ===== O CONCURSO ===== */}
      <Section tone="deep" bordered containerClassName="flex flex-col gap-8">
        <Stack className="max-w-[720px]">
          <Eyebrow>{contest.eyebrow}</Eyebrow>
          <Heading>{contest.title}</Heading>
        </Stack>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
          {contest.cargos.map((cargo) => (
            <Card key={cargo.name} className="flex flex-col gap-3.5">
              <Heading size={3} as="h3">
                {cargo.name}
              </Heading>
              <div className="flex flex-wrap gap-6">
                <Stat label="Ganhos iniciais" prefix={cargo.prefix} value={cargo.pay} />
                <Stat label="Vagas no concurso" value={cargo.seats} />
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* ===== 40 VAGAS ===== */}
      <Section containerClassName="flex flex-wrap items-center gap-x-14 gap-y-6">
        <span aria-hidden="true" className="text-number font-extrabold text-gold-500">
          {seats.number}
        </span>
        <Stack className="flex-[1_1_380px]">
          <Eyebrow>{seats.eyebrow}</Eyebrow>
          <Heading>{seats.title}</Heading>
          <Text className="max-w-[560px]">{seats.text}</Text>
        </Stack>
      </Section>

      {/* ===== MENTOR ===== */}
      <Section tone="ground" bordered containerClassName="flex flex-wrap items-center gap-x-16 gap-y-10">
        <Img image={images.mentorRound} round className="h-auto w-[clamp(200px,22vw,300px)] flex-none" />
        <Stack className="flex-[1_1_420px]">
          <Eyebrow>{mentor.eyebrow}</Eyebrow>
          <Heading size={1} caps={false}>
            {mentor.first} <Accent>{mentor.last}</Accent>
          </Heading>
          <p className="m-0 text-[15px] font-semibold uppercase tracking-[0.06em] text-fg-muted">{mentor.role}</p>
          <Text className="max-w-[620px]">{mentor.text}</Text>
        </Stack>
      </Section>

      {/* ===== CTA FINAL ===== */}
      <Section tone="raised" bordered container={false} className="overflow-clip">
        <Seta solid className="pointer-events-none absolute -bottom-[30%] -left-[10%] h-auto w-[40%] opacity-[0.06]" />
        <Container size="narrow" className="flex flex-col items-center gap-7 text-center">
          <Heading size={1} align="center">
            {final.title.before}
            <Accent>{final.title.accent}</Accent>
          </Heading>
          <DateBadge day={LIVE.day} month={LIVE.month} title={LIVE.weekdayTime} note={final.dateNote} className="self-center" />
          <Button href="#inscricao" onClick={goToForm}>
            {final.cta}
          </Button>
        </Container>
      </Section>

      <SiteFooter />
    </main>
  )
}
