import { lazy, Suspense, useEffect, useState } from 'react'
import { ShoppingBag, Store, Truck } from 'lucide-react'
import { gsap, useGSAP } from '../../components/gsapConfig'

const PillarScene = lazy(() => import('../../components/pillars3d/PillarScene'))

const PILLARS = [
  { id: 'ordering', label: 'Customer Ordering', icon: ShoppingBag },
  { id: 'operations', label: 'Store Operations', icon: Store },
  { id: 'delivery', label: 'Delivery Management', icon: Truck },
]

export default function Platform() {
  const [sectionEl, setSectionEl] = useState(null)
  const [headlineEl, setHeadlineEl] = useState(null)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useGSAP(
    () => {
      if (!sectionEl || !headlineEl) return
      gsap.fromTo(
        headlineEl,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionEl, start: 'top 80%', once: true },
        },
      )
    },
    { dependencies: [sectionEl, headlineEl], revertOnUpdate: true },
  )

  return (
    <section
      ref={setSectionEl}
      aria-labelledby="platform-headline"
      className="relative isolate flex flex-col overflow-hidden px-5 py-[clamp(3.5rem,8vh,5.5rem)] sm:px-8 lg:h-dvh lg:min-h-dvh lg:px-12 lg:py-0"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_45%_at_50%_58%,rgba(255,90,60,0.07),transparent_62%),linear-gradient(180deg,#0c0809_0%,#030303_100%)]" />

      {isDesktop ? (
        <>
          <h2
            id="platform-headline"
            ref={setHeadlineEl}
            className="relative z-20 mx-auto mt-[clamp(1.75rem,4vh,3rem)] max-w-[18ch] shrink-0 text-center font-sans text-[clamp(1.75rem,4.6vw,3.5rem)] font-light leading-[1.06] tracking-[-0.045em] text-[#f8f8f8]"
          >
            Everything You Need To Run Digital Commerce
          </h2>

          <div className="relative z-0 mx-auto min-h-0 w-full max-w-[88rem] flex-1">
            <Suspense fallback={<div className="h-full w-full" />}>
              <PillarScene sectionEl={sectionEl} className="h-full w-full" />
            </Suspense>
          </div>

          <ul className="relative z-20 mx-auto mb-[clamp(1.5rem,3.5vh,2.75rem)] grid w-full max-w-[58rem] shrink-0 grid-cols-3 gap-10">
            {PILLARS.map((p) => (
              <li key={p.id} className="px-2 text-center">
                <p className="font-sans text-[clamp(1.05rem,1.6vw,1.25rem)] font-medium leading-snug tracking-[-0.02em] text-white [text-shadow:0_1px_18px_rgba(0,0,0,0.85)]">
                  {p.label}
                </p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="mx-auto flex w-full max-w-[78rem] flex-col">
          <h2
            id="platform-headline"
            ref={setHeadlineEl}
            className="mx-auto max-w-[18ch] text-center font-sans text-[clamp(1.9rem,6vw,4.25rem)] font-light leading-[1.06] tracking-[-0.045em] text-[#f8f8f8]"
          >
            Everything You Need To Run Digital Commerce
          </h2>
          <ul className="mx-auto mt-8 grid w-full max-w-[34rem] gap-3">
            {PILLARS.map((p) => {
              const Icon = p.icon
              return (
                <li
                  key={p.id}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/3 px-4 py-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/6 text-[#ececec]">
                    <Icon size={19} strokeWidth={1.4} aria-hidden />
                  </span>
                  <p className="font-sans text-[1rem] font-medium tracking-[-0.02em] text-[#f2f2f2]">
                    {p.label}
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}
