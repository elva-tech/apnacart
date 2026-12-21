import { lazy, Suspense, useRef, useState } from 'react'
import { gsap, useGSAP } from '../../components/gsapConfig'
import { INDUSTRIES, PHASES } from './industriesData'

const PortalScene = lazy(() => import('../../components/portal3d/PortalScene'))

const SCENE_SPAN = (PHASES.worldEnd - PHASES.worldStart) / INDUSTRIES.length

/** Keep WebGL alive a hair past dollyEnd so the fade handoff stays smooth. */
const PORTAL_LIVE_UNTIL = PHASES.dollyEnd + 0.02

/**
 * Section 7 — cinematic portal.
 * A closed MacBook opens, boots, the camera dollies through the display,
 * and the user travels through six industry "worlds" of the software.
 * One scrubbed timeline (0..1) drives the DOM; the canvas reads the same
 * progress ref per-frame, so the 3D and DOM never drift apart.
 */
export default function Industries() {
  const containerRef = useRef(null)
  const canvasWrapRef = useRef(null)
  const introRef = useRef(null)
  const hintRef = useRef(null)
  const veilRef = useRef(null)
  const worldRef = useRef(null)
  const closingRef = useRef(null)
  const layerRefs = useRef([])
  const progressRef = useRef(0)
  const invalidatePortalRef = useRef(null)
  const portalLiveRef = useRef(true)
  const [portalLive, setPortalLive] = useState(true)

  useGSAP(
    () => {
      const container = containerRef.current
      const layers = layerRefs.current.filter(Boolean)
      if (!container || layers.length < INDUSTRIES.length) return

      // Initial states
      gsap.set(introRef.current, { autoAlpha: 1, y: 0 })
      gsap.set(hintRef.current, { autoAlpha: 1 })
      gsap.set(veilRef.current, { autoAlpha: 0, scale: 0.6 })
      gsap.set(worldRef.current, { autoAlpha: 0 })
      gsap.set(canvasWrapRef.current, { autoAlpha: 1 })
      gsap.set(closingRef.current, { autoAlpha: 0, y: 26 })
      layers.forEach((layer) => {
        gsap.set(layer, { autoAlpha: 0, y: 54, scale: 1.015 })
      })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            progressRef.current = self.progress
            invalidatePortalRef.current?.()
            const live = self.progress < PORTAL_LIVE_UNTIL
            if (live !== portalLiveRef.current) {
              portalLiveRef.current = live
              setPortalLive(live)
            }
          },
        },
      })

      // Intro copy leaves as the lid begins to open
      tl.to(introRef.current, { autoAlpha: 0, y: -34, duration: 0.06, ease: 'power2.in' }, 0.05)
      tl.to(hintRef.current, { autoAlpha: 0, duration: 0.04, ease: 'power1.in' }, 0.04)

      // Scene 5 — portal veil: the display becomes a doorway
      tl.to(
        veilRef.current,
        { autoAlpha: 1, scale: 1.4, duration: 0.055, ease: 'power2.in' },
        PHASES.dollyEnd - 0.055,
      )
      tl.to(
        veilRef.current,
        { autoAlpha: 0, scale: 2.2, duration: 0.05, ease: 'power2.out' },
        PHASES.dollyEnd,
      )

      // MacBook world hands off to the software world behind the veil
      tl.to(canvasWrapRef.current, { autoAlpha: 0, duration: 0.025 }, PHASES.dollyEnd - 0.005)
      tl.to(worldRef.current, { autoAlpha: 1, duration: 0.03 }, PHASES.dollyEnd - 0.005)

      // Scene 6 — travel through the six industries
      layers.forEach((layer, i) => {
        const start = PHASES.worldStart + i * SCENE_SPAN
        const end = start + SCENE_SPAN
        const isFirst = i === 0
        const isLast = i === INDUSTRIES.length - 1

        tl.to(
          layer,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: isFirst ? 0.045 : 0.034,
            ease: 'power2.out',
          },
          isFirst ? start + 0.004 : start - 0.012,
        )

        tl.to(
          layer,
          {
            autoAlpha: 0,
            y: -54,
            scale: 0.99,
            duration: isLast ? 0.035 : 0.03,
            ease: 'power2.in',
          },
          isLast ? PHASES.worldEnd : end - 0.016,
        )

        // Slow interior drift — the "moving through the app" depth cue
        layer.querySelectorAll('[data-drift]').forEach((el, d) => {
          tl.fromTo(
            el,
            { y: 22 + d * 10 },
            { y: -(22 + d * 10), duration: SCENE_SPAN, ease: 'none' },
            start,
          )
        })
      })

      // Ending — quiet close, then the page continues naturally
      tl.to(
        closingRef.current,
        { autoAlpha: 1, y: 0, duration: 0.04, ease: 'power2.out' },
        PHASES.worldEnd + 0.015,
      )

      // Anchor the timeline's total duration to exactly 1 so every position
      // above maps 1:1 onto scroll progress (0..1).
      tl.to({}, { duration: 0.001 }, 0.999)

      return () => {
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    },
    { scope: containerRef },
  )

  return (
    <section
      id="solutions"
      ref={containerRef}
      aria-label="ApnaCart across industries"
      className="relative"
      style={{ height: '1000vh' }}
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-[#050505]">
        {/* Dark studio backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_44%_36%_at_50%_46%,rgba(190,205,235,0.06),transparent_65%),linear-gradient(180deg,#0a0a0a_0%,#040404_100%)]" />

        {/* Scenes 1–5: the MacBook (section itself is lazy + deferred, so this
            chunk only loads when the user nears Section 7) */}
        <div ref={canvasWrapRef} className="absolute inset-0">
          <Suspense fallback={null}>
            <PortalScene
              progressRef={progressRef}
              invalidateRef={invalidatePortalRef}
              portalLive={portalLive}
              className="h-full w-full"
            />
          </Suspense>
        </div>

        {/* Intro copy */}
        <div
          ref={introRef}
          className="pointer-events-none absolute inset-x-0 top-[10%] z-10 px-6 text-center"
        >
          <p className="mb-3 font-sans text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#7c8798]">
            Inside the product
          </p>
          <h2 className="mx-auto max-w-[16ch] font-sans text-[clamp(2rem,4.6vw,3.9rem)] font-light leading-[1.06] tracking-[-0.045em] text-[#f8f8f8]">
            One Platform, Every Kind of Store
          </h2>
        </div>

        <div
          ref={hintRef}
          className="pointer-events-none absolute inset-x-0 bottom-[5%] z-10 text-center"
        >
          <p className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-[#6b7280]">
            Scroll to open
          </p>
        </div>

        {/* Scene 5: the display becomes a portal */}
        <div
          ref={veilRef}
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
        >
          <div className="h-[70vmin] w-[92vmin] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(228,238,255,0.95)_0%,rgba(150,185,245,0.4)_42%,transparent_70%)] blur-md md:blur-2xl" />
        </div>

        {/* Scene 6: inside the ApnaCart ecosystem */}
        <div ref={worldRef} className="absolute inset-0 z-10">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#060607_0%,#040405_100%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_42%,transparent_40%,rgba(0,0,0,0.55)_100%)]" />

          {INDUSTRIES.map((industry, i) => (
            <IndustryScene
              key={industry.id}
              industry={industry}
              index={i}
              layerRef={(el) => {
                layerRefs.current[i] = el
              }}
            />
          ))}

          {/* Ending — settles before the page moves on */}
          <div
            ref={closingRef}
            className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-6 text-center"
          >
            <p className="mb-3 font-sans text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#7c8798]">
              And beyond
            </p>
            <p className="mx-auto max-w-[22ch] font-sans text-[clamp(1.6rem,3.4vw,2.9rem)] font-light leading-[1.12] tracking-[-0.04em] text-[#f8f8f8]">
              Every neighbourhood store, one operating system.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Full-viewport industry world — app chrome + adaptive software UI, no cards. */
function IndustryScene({ industry, index, layerRef }) {
  return (
    <div
      ref={layerRef}
      className="pointer-events-none absolute inset-0 flex flex-col opacity-0"
      aria-hidden={false}
    >
      {/* Environment tint — subtly shifts per business */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 62% 54% at 50% 40%, ${industry.tint}, transparent 70%)`,
        }}
      />

      {/* App chrome */}
      <header className="relative flex shrink-0 items-center justify-between border-b border-white/[0.07] px-6 py-4 sm:px-10 lg:px-14">
        <div className="flex items-center gap-3">
          <img
            src="/apnacart-logo.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-md bg-white object-contain p-0.5"
          />
          <span className="font-sans text-[0.95rem] font-medium tracking-[-0.02em] text-[#f8f8f8]">
            ApnaCart
          </span>
          <span className="h-4 w-px bg-white/15" />
          <span className="font-sans text-[0.8rem] text-[#9aa1ab]">
            {industry.name} workspace
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: industry.accent, boxShadow: `0 0 10px ${industry.accent}` }}
          />
          <span className="font-sans text-[0.62rem] uppercase tracking-[0.22em] text-[#8a8a8a]">
            Live
          </span>
        </div>
      </header>

      {/* Immersive body */}
      <div className="relative grid flex-1 items-center gap-10 px-6 py-8 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-14">
        <div data-drift>
          <p
            className="mb-4 font-sans text-[0.68rem] font-medium uppercase tracking-[0.28em]"
            style={{ color: industry.accent }}
          >
            {industry.number} — {industry.tagline}
          </p>
          <h3 className="max-w-[12ch] font-sans text-[clamp(2.4rem,5.4vw,4.6rem)] font-light leading-[1.02] tracking-[-0.045em] text-[#f8f8f8]">
            {industry.name}
          </h3>
          <p className="mt-5 max-w-[38ch] font-sans text-[clamp(0.95rem,1.3vw,1.08rem)] leading-relaxed text-[#a7adb8]">
            {industry.description}
          </p>
        </div>

        {/* The software, adapted to this business — list surface, not a card */}
        <div data-drift className="hidden sm:block">
          <p className="mb-2 font-sans text-[0.62rem] font-medium uppercase tracking-[0.25em] text-[#6b7280]">
            Today in your store
          </p>
          <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {industry.rows.map((row) => (
              <li key={row.label} className="flex items-center justify-between gap-6 py-5">
                <div>
                  <p className="font-sans text-[0.66rem] uppercase tracking-[0.18em] text-[#78808c]">
                    {row.label}
                  </p>
                  <p className="mt-1 font-sans text-[0.94rem] tracking-[-0.01em] text-[#dde0e5]">
                    {row.value}
                  </p>
                </div>
                <span
                  className="shrink-0 rounded-full border px-3 py-1 font-sans text-[0.64rem] uppercase tracking-[0.14em]"
                  style={{ color: industry.accent, borderColor: `${industry.accent}55` }}
                >
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Journey rail */}
      <footer className="relative flex shrink-0 items-center gap-4 px-6 pb-7 sm:px-10 lg:px-14">
        <div className="flex flex-1 items-center gap-1.5">
          {INDUSTRIES.map((entry, j) => (
            <span
              key={entry.id}
              className="h-px flex-1 rounded-full transition-none"
              style={{
                background: j === index ? industry.accent : 'rgba(255,255,255,0.12)',
                height: j === index ? 2 : 1,
              }}
            />
          ))}
        </div>
        <span className="font-sans text-[0.66rem] tracking-[0.2em] text-[#78808c]">
          {industry.number} / 06
        </span>
      </footer>
    </div>
  )
}
