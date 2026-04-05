import { Hero } from '@/components/home/Hero'
import { StatsCounter } from '@/components/home/StatsCounter'
import { QuickIntro } from '@/components/home/QuickIntro'

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsCounter />
      <QuickIntro />
    </>
  )
}
