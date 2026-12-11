import { Countdown } from '../../design-system'
import { bf, EVENT } from '../../data/blackFriday'
import { useCountdown } from '../../hooks/useCountdown'

/** Faixa dourada no topo com a contagem para a abertura. */
export default function CountdownBar() {
  const { d, h, m, s } = useCountdown(EVENT.opening)
  return (
    <div
      role="timer"
      className="relative z-[3] bg-gradient-gold px-3 py-2.5 text-center text-xs font-semibold leading-normal tracking-[0.02em] text-navy-900 md:py-3 md:text-sm"
    >
      {bf.bar.before}
      <Countdown
        variant="inline"
        units={[
          { value: d, label: 'D' },
          { value: h, label: 'H' },
          { value: m, label: 'M' },
          { value: s, label: 'S' },
        ]}
      />
      {bf.bar.after}
    </div>
  )
}
