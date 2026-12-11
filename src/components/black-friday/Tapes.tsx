import { cn } from '../../design-system'

/** Duas fitas cruzadas "BLACK FRIDAY" (decorativas). */
export default function Tapes() {
  const items = Array.from({ length: 14 })
  const tape = 'absolute -left-[10%] w-[120%] overflow-hidden whitespace-nowrap py-1.5 text-[22px] font-semibold italic uppercase tracking-[0.02em] md:text-[26px]'
  return (
    <div aria-hidden="true" className="relative h-[92px] overflow-hidden bg-navy-950 md:h-[110px]">
      {(['t1', 't2'] as const).map((t) => (
        <div
          key={t}
          className={cn(
            tape,
            t === 't1'
              ? 'top-3.5 -rotate-[2.2deg] border-y-2 border-gold-500 bg-navy-900 text-white'
              : 'top-[46px] rotate-[1.6deg] bg-paper text-navy-900',
          )}
        >
          {items.map((_, i) => (
            <b key={i} className="mr-6">
              BLACK{' '}
              <i
                className={cn(
                  'mr-1 text-transparent [-webkit-text-stroke-width:1.2px]',
                  t === 't1' ? '[-webkit-text-stroke-color:white]' : '[-webkit-text-stroke-color:var(--color-navy-900)]',
                )}
              >
                FRIDAY
              </i>
            </b>
          ))}
        </div>
      ))}
    </div>
  )
}
