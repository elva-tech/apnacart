import { useRef } from 'react'
import { Check, X, Minus } from 'lucide-react'
import { gsap, useGSAP } from '../../components/gsapConfig'

/** value: 'yes' | 'partial' | 'no' */
const ROWS = [
  { feature: 'Customer Database', apnacart: 'yes', whatsapp: 'no', manual: 'no' },
  { feature: 'Analytics', apnacart: 'yes', whatsapp: 'no', manual: 'no' },
  { feature: 'Delivery Tracking', apnacart: 'yes', whatsapp: 'no', manual: 'no' },
  { feature: 'Order History', apnacart: 'yes', whatsapp: 'partial', manual: 'partial' },
  { feature: 'Customer Insights', apnacart: 'yes', whatsapp: 'no', manual: 'no' },
  { feature: 'Operational Visibility', apnacart: 'yes', whatsapp: 'no', manual: 'no' },
]

function Cell({ value, highlighted }) {
  if (value === 'yes') {
    return (
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
          highlighted
            ? 'bg-[#f8f8f8] text-[#0a0a0a] shadow-[0_0_18px_rgba(255,255,255,0.25)]'
            : 'text-[#8a8a8a]'
        }`}
      >
        <Check size={15} strokeWidth={2.2} aria-label="Included" />
      </span>
    )
  }
  if (value === 'partial') {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center text-[#6f6f6f]">
        <Minus size={15} strokeWidth={2} aria-label="Limited" />
      </span>
    )
  }
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center text-[#4a4a4a]">
      <X size={14} strokeWidth={2} aria-label="Not available" />
    </span>
  )
}

export default function WhyApnaCart() {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const tableRef = useRef(null)
  const rowRefs = useRef([])

  useGSAP(
    () => {
      const section = sectionRef.current
      const rows = rowRefs.current.filter(Boolean)
      if (!section || rows.length < ROWS.length) return

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReduced) return

      gsap.set(headlineRef.current, { autoAlpha: 0, y: 30 })
      gsap.set(tableRef.current, { autoAlpha: 0, y: 24 })
      gsap.set(rows, { autoAlpha: 0, y: 18 })

      // Story transition — the section breathes in, no hard cut
      gsap.to(headlineRef.current, {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 74%', once: true },
      })
      gsap.to(tableRef.current, {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 62%', once: true },
      })

      // Rows appear one by one while scrolling
      rows.forEach((row, i) => {
        gsap.to(row, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: `top ${56 - i * 5}%`,
            once: true,
          },
        })
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-apnacart-headline"
      className="relative isolate flex min-h-[100dvh] flex-col justify-center overflow-hidden px-5 py-[clamp(4rem,10vh,7rem)] sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_46%_38%_at_50%_42%,rgba(255,255,255,0.035),transparent_65%),linear-gradient(180deg,#050505_0%,#0a0a0a_100%)]" />

      <h2
        id="why-apnacart-headline"
        ref={headlineRef}
        className="mx-auto mb-12 max-w-[14ch] text-center font-sans text-[clamp(2.25rem,5vw,4.25rem)] font-light leading-[1.04] tracking-[-0.045em] text-[#f8f8f8] md:mb-16"
      >
        Why ApnaCart
      </h2>

      {/* Subtle glass table */}
      <div
        ref={tableRef}
        className="mx-auto w-full max-w-[54rem] overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        role="table"
        aria-label="ApnaCart compared with WhatsApp and manual processes"
      >
        {/* Header */}
        <div
          role="row"
          className="grid grid-cols-[1.4fr_1fr_1fr_1fr] items-center border-b border-white/[0.08] px-4 py-4 sm:px-8 sm:py-5"
        >
          <span role="columnheader" className="font-sans text-[0.66rem] uppercase tracking-[0.22em] text-[#6b7280]">
            Feature
          </span>
          <span
            role="columnheader"
            className="text-center font-sans text-[0.78rem] font-medium tracking-[-0.01em] text-[#f8f8f8] sm:text-[0.9rem]"
          >
            ApnaCart
          </span>
          <span role="columnheader" className="text-center font-sans text-[0.72rem] text-[#6f6f6f] sm:text-[0.82rem]">
            WhatsApp
          </span>
          <span role="columnheader" className="text-center font-sans text-[0.72rem] text-[#6f6f6f] sm:text-[0.82rem]">
            Manual Process
          </span>
        </div>

        {/* Rows */}
        <div className="relative">
          {/* ApnaCart column highlight */}
          <div className="pointer-events-none absolute inset-y-0 left-[35%] w-[21.66%] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))]" />

          {ROWS.map((row, i) => (
            <div
              key={row.feature}
              role="row"
              ref={(el) => {
                rowRefs.current[i] = el
              }}
              className="grid grid-cols-[1.4fr_1fr_1fr_1fr] items-center border-b border-white/[0.06] px-4 py-4 transition-colors duration-300 last:border-b-0 hover:bg-white/[0.03] sm:px-8 sm:py-5"
            >
              <span role="cell" className="pr-3 font-sans text-[0.82rem] tracking-[-0.01em] text-[#c9cdd4] sm:text-[0.95rem]">
                {row.feature}
              </span>
              <span role="cell" className="text-center">
                <Cell value={row.apnacart} highlighted />
              </span>
              <span role="cell" className="text-center">
                <Cell value={row.whatsapp} />
              </span>
              <span role="cell" className="text-center">
                <Cell value={row.manual} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
