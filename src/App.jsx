import { lazy } from 'react'
import SmoothScroll from './components/SmoothScroll'
import DeferredSection from './components/DeferredSection'
import SiteHeader from './components/SiteHeader'
import Hero from './sections/Hero/Hero'
import Problem from './sections/Problem/Problem'
import AboutElva from './sections/AboutElva/AboutElva'
import Footer from './sections/Footer/Footer'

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
      <div id="top">
        <SiteHeader />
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
          <DeferredSection minHeight="1000vh">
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
      </div>
    </SmoothScroll>
  )
}
