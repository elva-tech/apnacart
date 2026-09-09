import { lazy, Suspense, useState } from 'react'
import { gsap, useGSAP } from '../../components/gsapConfig'

const JourneyScene = lazy(() => import('../../components/journey3d/JourneyScene'))

export default function HowItWorks() {
  const [sectionEl, setSectionEl] = useState(null)
  const [headlineEl, setHeadlineEl] = useState(null)

  useGSAP(
    () => {
      if (!sectionEl || !headlineEl) return
      gsap.set(headlineEl, { autoAlpha: 0, y: 28 })
      gsap.to(headlineEl, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 72%',
          once: true,
        },
      })
    },
    { dependencies: [sectionEl, headlineEl] },
  )

  return (
    <section
      ref={setSectionEl}
      aria-labelledby="how-it-works-headline"
      className="relative isolate flex min-h-screen min-h-[100dvh] flex-col overflow-hidden px-5 py-[clamp(4rem,9vh,6rem)] sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_48%_42%_at_50%_50%,rgba(255,255,255,0.04),transparent_62%),linear-gradient(180deg,#0a0a0a_0%,#050505_100%)]" />

      {/* Scene fills the whole section so bubbles/zoom use all the space */}
      <div className="absolute inset-0">
        <Suspense fallback={<div className="h-full w-full" />}>
          <JourneyScene sectionEl={sectionEl} className="h-full w-full" />
        </Suspense>
      </div>

      <h2
        id="how-it-works-headline"
        ref={setHeadlineEl}
        className="pointer-events-none relative z-10 mx-auto max-w-[16ch] shrink-0 text-center font-sans text-[clamp(2.25rem,5vw,4.25rem)] font-light leading-[1.04] tracking-[-0.045em] text-[#f8f8f8]"
      >
        How It Works
      </h2>
    </section>
  )
}
