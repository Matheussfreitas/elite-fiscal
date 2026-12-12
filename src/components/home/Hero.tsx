import type { CSSProperties } from 'react'
import { Heading, Logo, Text } from '../../design-system'
import { hero } from '../../data/content'
import { images } from '../../data/images'
import CtaButton from './CtaButton'

export default function Hero() {
  const { heroBgDesktop, heroBgMobile, heroOffice } = images
  const style = {
    '--hero-m': heroBgMobile.src ? `url("${heroBgMobile.src}")` : 'none',
    '--hero-office': heroOffice.src ? `url("${heroOffice.src}")` : 'none',
  } as CSSProperties

  return (
    <section
      style={style}
      className={[
        'tone-dark relative flex flex-col items-center justify-center bg-navy-900 bg-no-repeat',
        'bg-[image:var(--hero-m),var(--hero-office)] bg-position-[center_-38vw,right_top] bg-size-[100%_auto,auto_120vw] px-gutter pb-12 pt-[68vw]',
        'lg:min-h-[900px] lg:bg-(image:--hero-office) lg:bg-position-[left_center] xl:bg-position-[right_center] lg:bg-cover lg:py-[90px]',
      ].join(' ')}
    >
      {/* Mobile: foto + escritório são backgrounds da seção; escurece atrás do texto, que sobe por cima do peito */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[32vw] bg-linear-to-b from-transparent via-navy-900/85 via-40% to-navy-900 lg:hidden"
      />

      {/* Desktop: escritório (bg da seção) → faixa dourada → foto ampliada → degradê cobrindo as pernas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-clip lg:block">
        <div className="absolute -top-[24%] left-[79%] aspect-[4/7] h-[128%] -translate-x-1/2 xl:-top-[30%] xl:left-[77%] xl:h-[138%]">
          <div className="absolute left-[31%] top-[14%] h-[34%] w-[40%] skew-x-[12deg] bg-gradient-gold opacity-90 blur-[2px] mask-b-from-75%" />
          {heroBgDesktop.src && <img src={heroBgDesktop.src} alt="" className="relative size-full object-contain" />}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[42%] bg-linear-to-t from-navy-900 from-15% via-navy-900/80 to-transparent backdrop-blur-[3px] mask-t-from-55%" />
      </div>
      <div className="relative flex w-full max-w-page flex-col items-center gap-4 text-center lg:items-start lg:gap-5 lg:text-left lg:max-xl:pr-[42%]">
        <Logo className="h-[70px] lg:h-[104px]" />
        <Heading size={1} as="h1" caps={false} className="max-w-[48rem] text-[22px] leading-[1.2] lg:text-[40px] xl:text-[54px] lg:leading-[1.15]">
          {hero.title}
        </Heading>
        <Text variant="lead" className="max-w-[43rem] font-medium text-white/90 max-lg:text-base lg:text-xl xl:text-2xl">
          {hero.subtitle}
        </Text>
        <Text variant="small" className="pt-2 font-medium text-white/75 max-lg:text-sm">
          {hero.hint}
        </Text>
        <CtaButton />
      </div>
    </section>
  )
}
