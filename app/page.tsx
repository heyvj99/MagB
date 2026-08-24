import { Nav }                from '@/components/portfolio/Nav'
import { HeroSection }         from '@/components/portfolio/HeroSection'
import { AboutSection }        from '@/components/portfolio/AboutSection'
import { PlaygroundSection }   from '@/components/portfolio/PlaygroundSection'
import { CaseStudiesSection }  from '@/components/portfolio/CaseStudiesSection'
import { TestimonialsSection } from '@/components/portfolio/TestimonialsSection'
import { SiteFooter }          from '@/components/portfolio/SiteFooter'
import { FloatingChat }        from '@/components/chat/FloatingChat'

export default function Home() {
  return (
    <div className="bg-paper text-ink">
      <Nav />
      {/* pb-24 keeps the footer content clear of the fixed floating chat bar */}
      <main className="pb-24">
        <HeroSection />
        <AboutSection />
        <PlaygroundSection />
        <CaseStudiesSection />
        <TestimonialsSection />
      </main>
      <SiteFooter />
      <FloatingChat />
    </div>
  )
}
