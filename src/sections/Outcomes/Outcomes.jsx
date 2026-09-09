import { useRef } from 'react'
import {
  HeartHandshake,
  Gauge,
  ClipboardList,
  Eye,
  Smile,
} from 'lucide-react'
import { gsap, useGSAP } from '../../components/gsapConfig'
import OutcomeCard from '../../components/outcomes/OutcomeCard'

const OUTCOMES = [
  {
    id: 'retention',
    title: 'Increase Customer Retention',
    icon: HeartHandshake,
  },
  {
    id: 'efficiency',
    title: 'Improve Operational Efficiency',
    icon: Gauge,
  },
  {
    id: 'orders',
    title: 'Reduce Order Management Effort',
    icon: ClipboardList,
  },
  {
    id: 'delivery',
    title: 'Better Delivery Visibility',
    icon: Eye,
  },
  {
    id: 'satisfaction',
    title: 'Higher Customer Satisfaction',
    icon: Smile,
    // Odd card out on the 2-up mobile grid — center it across both columns.
    className:
      'col-span-2 mx-auto w-full max-w-[15rem] lg:col-span-1 lg:mx-0 lg:max-w-none',
  },
]

export default function Outcomes() {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const cardRefs = useRef([])

  useGSAP(
    () => {
      const section = sectionRef.current
      const headline = headlineRef.current
      const cards = cardRefs.current.filter(Boolean)
      if (!section || !headline || !cards.length) return

      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      if (prefersReduced) {
        gsap.set([headline, ...cards], { autoAlpha: 1, y: 0 })
        return
      }

      gsap.set(headline, { autoAlpha: 0, y: 24 })
      gsap.set(cards, { autoAlpha: 0, y: 16 })

      gsap
        .timeline({
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        })
        .to(headline, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' })
        .to(
          cards,
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power2.out' },
          '-=0.35',
        )
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="outcomes-headline"
      className="relative isolate flex flex-col justify-center overflow-hidden px-5 py-[clamp(3.5rem,8vh,5.5rem)] sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#060608_0%,#050505_55%,#050505_100%)]" />

      <h2
        id="outcomes-headline"
        ref={headlineRef}
        className="relative mx-auto mb-8 max-w-[18ch] shrink-0 text-center font-sans text-[clamp(1.9rem,6vw,4.25rem)] font-light leading-[1.06] tracking-[-0.045em] text-[#f8f8f8] lg:mb-12"
      >
        Technology That Drives Growth
      </h2>

      <div className="mx-auto grid w-full max-w-[34rem] grid-cols-2 gap-3 sm:gap-4 lg:max-w-[68rem] lg:grid-cols-5">
        {OUTCOMES.map((outcome, i) => (
          <OutcomeCard
            key={outcome.id}
            title={outcome.title}
            icon={outcome.icon}
            className={outcome.className}
            cardRef={(el) => {
              cardRefs.current[i] = el
            }}
          />
        ))}
      </div>
    </section>
  )
}
