import SiteFooter from '../components/SiteFooter'
import Audience from '../components/home/Audience'
import Benefits from '../components/home/Benefits'
import Hero from '../components/home/Hero'
import Mentor from '../components/home/Mentor'
import Pillars from '../components/home/Pillars'
import Testimonials from '../components/home/Testimonials'

export default function Home() {
  return (
    <main className="overflow-clip">
      <Hero />
      <Audience />
      <Pillars />
      <Benefits />
      <Mentor />
      <Testimonials />
      <SiteFooter />
    </main>
  )
}
