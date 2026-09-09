import { lazy } from 'react'
import SmoothScroll from './components/SmoothScroll'
import DeferredSection from './components/DeferredSection'
import Hero from './sections/Hero/Hero'
import Problem from './sections/Problem/Problem'
// Tiny DOM-only sections — not worth lazy chunks
import AboutElva from './sections/AboutElva/AboutElva'
import Footer from './sections/Footer/Footer'

// Below-the-fold sections: code-split AND deferred (via DeferredSection) so
// their chunks — and any heavy assets like Platform's GLB pillar models —
// only start fetching once the user scrolls near them, not on initial load.
const Platform = lazy(() => import('./sections/Platform/Platform'))
const Features = lazy(() => import('./sections/Features/Features'))
const Outcomes = lazy(() => import('./sections/Outcomes/Outcomes'))
const HowItWorks = lazy(() => import('./sections/HowItWorks/HowItWorks'))
const Industries = lazy(() => import('./sections/Industries/Industries'))
const WhyApnaCart = lazy(() => import('./sections/WhyApnaCart/WhyApnaCart'))
const FAQ = lazy(() => import('./sections/FAQ/FAQ'))
const FinalCTA = lazy(() => import('./sections/FinalCTA/FinalCTA'))

export default function App() {
  return (
    <SmoothScroll>
      <main>
        <Hero />
        <Problem />
        <DeferredSection>
          <Platform />
        </DeferredSection>
        <DeferredSection>
          <Features />
        </DeferredSection>
        <DeferredSection>
          <Outcomes />
        </DeferredSection>
        <DeferredSection>
          <HowItWorks />
        </DeferredSection>
        <DeferredSection>
          <Industries />
        </DeferredSection>
        <DeferredSection>
          <WhyApnaCart />
        </DeferredSection>
        <AboutElva />
        <DeferredSection>
          <FAQ />
        </DeferredSection>
        <DeferredSection>
          <FinalCTA />
        </DeferredSection>
        <Footer />
      </main>
    </SmoothScroll>
  )
}
