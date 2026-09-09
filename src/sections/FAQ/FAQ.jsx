import { useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { gsap, useGSAP } from '../../components/gsapConfig'

const FAQS = [
  {
    q: 'How is ApnaCart priced?',
    a: 'ApnaCart uses simple subscription pricing based on your store size and order volume — no hidden fees and no per-order commissions. You get a detailed quote during your demo.',
  },
  {
    q: 'What does implementation involve?',
    a: 'Our team sets up your store, imports your catalog, and configures payments and delivery zones for you. Most stores are fully implemented without writing a single line of code.',
  },
  {
    q: 'What kind of support do you provide?',
    a: 'You get dedicated onboarding support followed by ongoing assistance via phone, WhatsApp, and email — with priority response for operational issues.',
  },
  {
    q: 'Can ApnaCart be customized for my business?',
    a: 'Yes. Catalog structure, pricing rules, delivery zones, branding, and workflows are all configurable to match how your store already operates.',
  },
  {
    q: 'Do you train our staff?',
    a: 'Yes. Every plan includes hands-on training for your team, plus simple guides they can refer back to — most staff are comfortable within a day.',
  },
  {
    q: 'Is there a mobile app?',
    a: 'Yes. Your customers order through a mobile-friendly storefront, and your team manages orders, inventory, and deliveries from a dedicated app.',
  },
  {
    q: 'How does delivery tracking work?',
    a: 'Every order gets live status updates from packing to doorstep. You see all active deliveries on one screen, and customers receive real-time tracking automatically.',
  },
  {
    q: 'Who owns my business data?',
    a: 'You do — always. Your customer, order, and sales data belongs to your business, and you can export it at any time.',
  },
  {
    q: 'How quickly can I go live?',
    a: 'Most stores go live within a few days of onboarding. Setup, catalog import, and training are handled in parallel so launch is fast.',
  },
  {
    q: 'Will ApnaCart scale as I grow?',
    a: 'Yes. The same platform runs single neighbourhood stores and multi-branch supermarket chains — you add locations and volume without switching systems.',
  },
]

function FaqItem({ item, index, isOpen, onToggle, itemRef }) {
  const bodyRef = useRef(null)
  const iconRef = useRef(null)

  useGSAP(
    () => {
      const body = bodyRef.current
      if (!body) return
      if (isOpen) {
        gsap.to(body, { height: 'auto', duration: 0.5, ease: 'power2.inOut', overwrite: 'auto' })
        gsap.to(body, { autoAlpha: 1, duration: 0.4, delay: 0.08, overwrite: 'auto' })
        gsap.to(iconRef.current, { rotation: 45, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
      } else {
        gsap.to(body, { height: 0, autoAlpha: 0, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' })
        gsap.to(iconRef.current, { rotation: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
      }
    },
    { dependencies: [isOpen] },
  )

  return (
    <li ref={itemRef} className="border-b border-white/[0.07]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-body-${index}`}
        className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-[#ffffff] sm:py-7"
      >
        <span className="font-sans text-[clamp(0.98rem,1.5vw,1.15rem)] font-light tracking-[-0.015em] text-[#e8eaee]">
          {item.q}
        </span>
        <span
          ref={iconRef}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#9aa1ab]"
        >
          <Plus size={14} strokeWidth={1.8} aria-hidden />
        </span>
      </button>
      <div id={`faq-body-${index}`} ref={bodyRef} className="h-0 overflow-hidden opacity-0">
        <p className="max-w-[62ch] pb-7 font-sans text-[0.92rem] leading-relaxed text-[#a0a6b0]">
          {item.a}
        </p>
      </div>
    </li>
  )
}

export default function FAQ() {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const itemRefs = useRef([])
  const [openIndex, setOpenIndex] = useState(-1)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(
        headlineRef.current,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 76%', once: true },
        },
      )
      gsap.fromTo(
        itemRefs.current.filter(Boolean),
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 64%', once: true },
        },
      )
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="faq-headline"
      className="relative overflow-hidden px-5 py-[clamp(5rem,12vh,8rem)] sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0a0a0a_0%,#070707_100%)]" />

      <h2
        id="faq-headline"
        ref={headlineRef}
        className="mx-auto mb-12 max-w-[16ch] text-center font-sans text-[clamp(2rem,4.6vw,3.9rem)] font-light leading-[1.06] tracking-[-0.045em] text-[#f8f8f8] md:mb-16"
      >
        Frequently Asked Questions
      </h2>

      <ul className="mx-auto w-full max-w-[46rem] border-t border-white/[0.07]">
        {FAQS.map((item, i) => (
          <FaqItem
            key={item.q}
            item={item}
            index={i}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex((cur) => (cur === i ? -1 : i))}
            itemRef={(el) => {
              itemRefs.current[i] = el
            }}
          />
        ))}
      </ul>
    </section>
  )
}
