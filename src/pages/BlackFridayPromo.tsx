import { useEffect, useState } from 'react'
import Plans from '../components/promo/Plans'
import { CouponBox, FixedBar, StripeTape, VideoThumb } from '../components/promo/Pieces'
import SiteFooter from '../components/SiteFooter'
import {
  Badge,
  Button,
  Card,
  Countdown,
  Eyebrow,
  Heading,
  IconCircle,
  Img,
  LineIcon,
  Logo,
  Reveal,
  Rich,
  Section,
  Stack,
  Stat,
  Text,
  WhatsappIcon,
} from '../design-system'
import { PROMO, promoText as t } from '../data/blackFriday'
import { images, proofPrints, proofVideos } from '../data/images'
import { useCountdown } from '../hooks/useCountdown'

const phase = PROMO.phase // 'cupom' | 'lote'
const isCoupon = phase === 'cupom'
const vars = {
  coupon: PROMO.coupon,
  couponEnds: PROMO.couponEndsLabel,
  lotEnds: PROMO.lotEndsLabel,
}
const target = isCoupon ? PROMO.couponEnds : PROMO.lotEnds

export default function BlackFridayPromo() {
  const { d, h, m, s, totalHours } = useCountdown(target)
  const [showFixed, setShowFixed] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowFixed(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const steps = t.steps[phase]
  const whatsappHref = PROMO.whatsapp
    ? `https://wa.me/${PROMO.whatsapp}?text=${encodeURIComponent(PROMO.whatsappText)}`
    : null

  return (
    <main className="overflow-clip pb-[72px]">
      <StripeTape />

      {/* ───── Barra ───── */}
      <div className="bg-navy-950 px-4 py-2.5 text-center text-sm leading-snug text-fg-muted lg:text-base">
        <span className="font-semibold text-gold-500">{t.barBrand}</span> · Lote especial até {PROMO.lotEndsLabel}
        <small className="mt-0.5 block text-caption text-fg-subtle">
          {isCoupon ? `Condição de hoje · Cupom ${PROMO.coupon}` : 'Lote especial, sem cupom'}
        </small>
      </div>

      {/* ───── Hero + card de oferta ───── */}
      <Section tone="ground" spacing="sm" containerClassName="grid items-center gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <Stack className="items-start">
          <Logo className="h-14 lg:h-20" />
          <Badge variant="outline">{t.chip}</Badge>
          <Heading size="hero" caps={false}>
            {t.heroTitle.before}
            <span className="text-gradient-gold">{t.heroTitle.accent}</span>
          </Heading>
          <Text variant="lead" emphasis="accent">
            Mentoria Elite Fiscal com <b>até {PROMO.discountMax} de desconto</b> e <b>mais {PROMO.pixDiscount} no PIX</b>. Um
            plano de estudos individual, encontros quinzenais com o Wyllo e acompanhamento até a aprovação.
          </Text>
        </Stack>

        <Card padding="none" className="px-6 py-7 text-center">
          <Eyebrow>{t.offerLabel}</Eyebrow>
          <Text variant="small" align="center" className="mt-2">
            {t.from}
          </Text>
          <div className="text-[44px] font-semibold leading-[1.1] sm:text-[52px]">
            <small className="mr-1.5 text-lg font-light">{t.offerInstallment}</small>
            {t.offerValue[phase]}
          </div>
          <Text variant="small" align="center" className="mb-4 mt-1">
            {t.offerPerDay[phase]}
          </Text>

          {isCoupon && <CouponBox />}

          <div className="mb-[18px]">
            <Text variant="small" align="center" className="mb-2">
              {isCoupon ? 'O cupom acaba em' : 'O lote especial acaba em'}
            </Text>
            <Countdown
              units={[
                { value: totalHours, label: 'Horas' },
                { value: m, label: 'Min' },
                { value: s, label: 'Seg' },
              ]}
            />
          </div>

          <Button href="#planos" block>
            {t.seePlans} <span aria-hidden="true">↓</span>
          </Button>
        </Card>
      </Section>

      <StripeTape />

      {/* ───── Aviso ───── */}
      <div className="bg-gradient-gold py-3.5 text-navy-900">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-x-3.5 gap-y-2.5 px-gutter">
          <Badge variant="dark">{t.notice.tag[phase]}</Badge>
          <Rich as="p" className="m-0 text-center leading-snug [&_b]:font-semibold" html={t.notice[phase]} vars={vars} />
        </div>
      </div>
      <StripeTape />

      {/* ───── Premiação (somente no dia do cupom) ───── */}
      {isCoupon && (
        <Section containerClassName="flex flex-col items-center gap-3 text-center">
          <Heading align="center" caps={false}>
            {t.prizes.title}
          </Heading>
          <Text align="center" className="mb-4 max-w-[640px]">
            {t.prizes.sub}
          </Text>
          <div className="grid w-full gap-3 md:grid-cols-3">
            {t.prizes.items.map((p) => (
              <Card key={p.range} className="text-center">
                <span className="block font-light text-fg-muted">{p.range}</span>
                <b className="mt-1 block text-2xl font-semibold text-gold-500">{p.value}</b>
              </Card>
            ))}
          </div>
          <Text variant="small" align="center" className="mt-4">
            {t.prizes.note}
          </Text>
        </Section>
      )}

      {/* ───── O que você tem na mentoria ───── */}
      <Section tone="deep" bordered containerClassName="flex flex-col gap-6">
        <Heading align="center" caps={false}>
          {t.features.title}
        </Heading>
        <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f) => (
            <Reveal key={f.title} as={Card} tone="subtle" className="flex gap-4">
              <IconCircle>
                <LineIcon name={f.icon} />
              </IconCircle>
              <div>
                <b className="block text-xl font-semibold leading-tight">{f.title}</b>
                <Text variant="small" className="mt-1.5">
                  {f.text}
                </Text>
              </div>
            </Reveal>
          ))}
        </div>
        <Text variant="small" align="center">
          {t.features.note}
        </Text>
      </Section>

      {/* ───── Passos + planos ───── */}
      <Section tone="glow" bordered id="planos" className="scroll-mt-4">
        <Heading align="center" caps={false}>
          {t.steps.title}
        </Heading>
        <div className={`mt-6 grid gap-3 ${isCoupon ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {steps.map((step, i) => (
            <Card
              key={step}
              tone="subtle"
              className="flex items-start gap-3.5 text-[17px] font-light leading-[1.45] text-fg-muted [&_b]:font-semibold [&_b]:text-fg [&_code]:rounded-sm [&_code]:bg-gold-500/20 [&_code]:px-2 [&_code]:font-semibold [&_code]:text-gold-500"
            >
              <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-gradient-gold font-bold text-navy-900">
                {i + 1}
              </span>
              <Rich html={step} vars={vars} />
            </Card>
          ))}
        </div>
        {isCoupon && (
          <Text variant="small" align="center" className="mt-5">
            {t.steps.couponNote}
          </Text>
        )}

        <Plans />
      </Section>

      {/* ───── Como funciona (vídeo) ───── */}
      <Section tone="light" container="narrow" containerClassName="flex flex-col gap-3">
        <Heading align="center" caps={false}>
          {t.how.title}
        </Heading>
        <Text align="center" className="mx-auto mb-4 max-w-[640px]">
          {t.how.sub}
        </Text>
        <VideoThumb image={images.promoVideo} light />
      </Section>

      {/* ───── Depoimentos ───── */}
      <Section tone="deep" containerClassName="flex flex-col gap-3">
        <Heading align="center" caps={false}>
          {t.proof.title}
        </Heading>
        <Text align="center" className="mx-auto mb-4 max-w-[640px]">
          {t.proof.sub}
        </Text>
        <div className="grid gap-4 md:grid-cols-3">
          {proofVideos.map((v) => (
            <VideoThumb
              key={v.name}
              image={v}
              caption={
                <>
                  <b>{v.name}</b>
                  {v.role}
                </>
              }
            />
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {proofPrints.map((p, i) => (
            <Img key={i} image={p} className="h-auto w-full rounded-md" />
          ))}
        </div>
      </Section>

      {/* ───── Mentor ───── */}
      <Section tone="ground" bordered containerClassName="grid items-center gap-7 lg:grid-cols-[340px_1fr] lg:gap-14">
        <Img image={images.mentor} className="mx-auto h-auto w-full max-w-[360px] rounded-md" />
        <Stack>
          <Eyebrow>{t.mentor.eyebrow}</Eyebrow>
          <Heading caps={false}>{t.mentor.name}</Heading>
          {t.mentor.paragraphs.map((p) => (
            <Text key={p} html={p} emphasis="accent" />
          ))}
          <div className="mt-2 grid gap-2.5 md:grid-cols-3">
            {t.mentor.stats.map((st) => (
              <Card key={st.value} tone="subtle" padding="sm">
                <Stat value={st.value} label={st.label} labelPosition="bottom" size="md" />
              </Card>
            ))}
          </div>
        </Stack>
      </Section>

      {/* ───── Garantia ───── */}
      <Section tone="deep" spacing="sm" container="narrow">
        <Card tone="featured" className="flex items-center gap-6 max-sm:flex-col max-sm:text-center">
          <div className="grid size-[92px] shrink-0 place-content-center rounded-full bg-gradient-gold text-center text-sm font-semibold uppercase leading-none text-navy-900">
            <b className="block text-[40px] font-bold leading-none">{t.guarantee.seal}</b>
            {t.guarantee.sealLabel}
          </div>
          <div>
            <Heading size={3} as="h3" caps={false} className="mb-1 text-2xl font-semibold">
              {t.guarantee.title}
            </Heading>
            <Text>{t.guarantee.text}</Text>
          </div>
        </Card>
      </Section>

      {/* ───── CTA final ───── */}
      <Section tone="raised" bordered container="narrow" containerClassName="flex flex-col items-center gap-6 text-center">
        <Heading align="center" caps={false}>
          {t.final.title}
        </Heading>
        <Text align="center" emphasis="accent" className="max-w-[640px]" html={t.final[phase]} vars={vars} />
        <Button href="#planos" size="lg" className="w-full max-w-[420px]">
          {t.final.cta}
        </Button>
      </Section>

      <StripeTape />

      <SiteFooter />

      {/* ───── Elementos flutuantes ───── */}
      {whatsappHref && (
        <a
          className="fixed bottom-[84px] right-4 z-20 grid size-[54px] place-items-center rounded-full bg-whatsapp text-white shadow-lift"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
        >
          <WhatsappIcon className="size-[30px]" />
        </a>
      )}

      <FixedBar
        visible={showFixed}
        label={isCoupon ? `CUPOM ${PROMO.coupon}` : 'LOTE ESPECIAL'}
        time={`${d}d ${h}:${m}:${s}`}
      />
    </main>
  )
}
