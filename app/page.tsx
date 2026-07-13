import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { FeatureStrip } from '@/components/feature-strip'
import { PopularDoramas } from '@/components/popular-doramas'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Devices } from '@/components/devices'
import { Statistics } from '@/components/statistics'
import { Plans } from '@/components/plans'
import { Testimonials } from '@/components/testimonials'
import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="relative min-h-svh bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <FeatureStrip />
        <PopularDoramas />
        <WhyChooseUs />
        <Devices />
        <Statistics />
        <Plans />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  )
}
