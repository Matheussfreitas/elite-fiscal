import { useState } from 'react'
import { Badge, Button, Card, Heading, Text, cn } from '../../design-system'
import { CTA_URL } from '../../data/content'
import { PROMO, promoText as t } from '../../data/blackFriday'

const vars = { coupon: PROMO.coupon }

/** Abas (sem/com material) + cartões de planos. */
export default function Plans() {
  const [tab, setTab] = useState(t.plans.tabs[0]!.id)
  const current = t.plans.tabs.find((x) => x.id === tab)

  return (
    <div className="mt-14 flex flex-col items-center text-center">
      <Heading align="center" caps={false}>
        {t.plans.title}
      </Heading>
      <Text className="mb-3.5 mt-3">{t.plans.choose}</Text>

      <div className="mb-3 grid w-full max-w-[640px] grid-cols-2 gap-2.5" role="tablist">
        {t.plans.tabs.map((x) => {
          const on = x.id === tab
          return (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(x.id)}
              className={cn(
                'cursor-pointer rounded-md border px-3 py-3.5 text-white transition-colors',
                on ? 'border-gold-500 bg-gold-500/15' : 'border-navy-600 bg-navy-800/50 hover:border-line-strong',
              )}
            >
              <b className={cn('block text-lg font-semibold', on && 'text-gold-500')}>{x.label}</b>
              <small className="mt-0.5 block text-note font-light text-fg-muted">{x.hint}</small>
            </button>
          )
        })}
      </div>
      <Text variant="small" className="mb-7">
        {current?.sub}
      </Text>

      <div className="grid w-full items-stretch gap-[18px] text-left lg:grid-cols-3">
        {t.plans.items[tab].map((p) => (
          <Card
            key={p.name}
            tone={p.featured ? 'featured' : 'raised'}
            padding="none"
            className="flex flex-col gap-1 px-6 pb-6 pt-7"
          >
            {p.featured && (
              <Badge variant="solid" className="absolute -top-3 left-1/2 -translate-x-1/2">
                {t.plans.badge}
              </Badge>
            )}
            <div className="flex items-start justify-between gap-2.5">
              <Heading size={3} as="h3" caps={false} className="text-[22px] font-semibold">
                {p.name}
              </Heading>
              <Badge>{p.off}</Badge>
            </div>
            <div className="mb-2.5 text-base font-light text-fg-muted">{p.access}</div>
            <div className="text-base font-light text-fg-muted">
              de <s className="opacity-80">{p.list}</s>
            </div>
            <div className="text-base font-light text-fg-muted">por 12x de</div>
            <div className="text-[44px] font-semibold leading-[1.1]">
              <small className="mr-1 text-lg font-light">R$</small>
              {p.installment}
            </div>
            <div>
              <Badge className="mb-3 mt-1 normal-case tracking-normal">{p.perDay}</Badge>
            </div>
            <ul className="m-0 mb-[18px] list-none p-0">
              <li className="flex justify-between border-t border-white/10 py-2 font-light text-fg-muted">
                <span>À vista</span>
                <span>{p.cash}</span>
              </li>
              <li className="flex justify-between border-t border-white/10 py-2 font-light text-fg-muted">
                <span>No PIX</span>
                <b className="font-semibold text-gold-500">{p.pix}</b>
              </li>
            </ul>
            <Button href={p.checkoutUrl || CTA_URL} external block className="mt-auto">
              {t.plans.buy}
            </Button>
          </Card>
        ))}
      </div>

      <Text variant="note" className="mt-6" html={t.plans.footnote[PROMO.phase]} vars={vars} />
    </div>
  )
}
