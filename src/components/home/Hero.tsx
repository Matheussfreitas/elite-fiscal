import type { CSSProperties } from 'react'
import { Heading, Logo, Text } from '../../design-system'
import { hero } from '../../data/content'
import { images } from '../../data/images'
import CtaButton from './CtaButton'

export default function Hero() {
  const { heroBgDesktop, heroBgMobile } = images
  const style = {
    '--hero-d': heroBgDesktop.src ? `url("${heroBgDesktop.src}")` : 'none',
    '--hero-m': heroBgMobile.src ? `url("${heroBgMobile.src}")` : 'none',
  } as CSSProperties

  return (
    <section
      style={style}
      className={[
        'tone-dark relative flex flex-col items-center justify-center bg-black bg-no-repeat',
        'bg-(image:--hero-m) bg-top bg-size-[100%_auto] px-gutter pb-[10%] pt-[110vw]',
        'lg:min-h-[900px] lg:bg-(image:--hero-d) lg:bg-position-[80%_bottom] lg:bg-size-[auto_100%] lg:py-[90px]',
      ].join(' ')}
    >
      <div className="flex w-full max-w-page flex-col items-center gap-5 text-center lg:items-start lg:text-left">
        <Logo className="h-[70px] lg:h-[104px]" />
        <Heading size={1} as="h1" caps={false} className="max-w-[48rem] text-[22px] leading-[1.2] lg:text-[54px] lg:leading-[1.15]">
          {hero.title}
        </Heading>
        <Text variant="lead" className="max-w-[43rem] font-extralight text-white/90 max-lg:text-base lg:text-2xl">
          {hero.subtitle}
        </Text>
        <Text variant="small" className="pt-2 font-extralight text-white/75 max-lg:text-sm">
          {hero.hint}
        </Text>
        <CtaButton />
      </div>
    </section>
  )
}
