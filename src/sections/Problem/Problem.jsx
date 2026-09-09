import { useRef } from 'react'
import {
  MessageSquare,
  Users,
  RefreshCw,
  Truck,
  EyeOff,
  ShoppingBag,
  UserRound,
  MapPinned,
  BarChart3,
} from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '../../components/gsapConfig'
import { cn } from '../../components/cn'

const CHAOS_CARDS = [
  {
    id: 'whatsapp',
    text: 'Orders scattered across WhatsApp',
    icon: MessageSquare,
    rotate: -11,
    className: 'lg:left-[2%] lg:top-[8%]',
  },
  {
    id: 'database',
    text: 'No customer database',
    icon: Users,
    rotate: 10,
    className: 'lg:left-[34%] lg:top-[20%]',
  },
  {
    id: 'repeat',
    text: 'No repeat customer strategy',
    icon: RefreshCw,
    rotate: 5,
    className: 'lg:left-[6%] lg:top-[44%]',
  },
  {
    id: 'delivery',
    text: 'Manual delivery coordination',
    icon: Truck,
    rotate: -7,
    className: 'lg:left-[30%] lg:top-[56%]',
  },
  {
    id: 'visibility',
    text: 'No business visibility',
    icon: EyeOff,
    rotate: 12,
    className: 'lg:left-[12%] lg:bottom-[6%] lg:top-auto',
  },
]

const AFTER_CARDS = [
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'customers', label: 'Customers', icon: UserRound },
  { id: 'delivery', label: 'Delivery', icon: MapPinned },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

function ChaosCard({ text, icon: Icon, className, cardRef }) {
  return (
    <article
      ref={cardRef}
      className={cn(
        'relative w-full rounded-md border border-white/[0.07] bg-[#151515] px-4 py-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.5)] lg:absolute lg:w-[min(100%,15.5rem)]',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white/[0.04] text-[#7a7a7a]">
          <Icon size={15} strokeWidth={1.5} />
        </span>
        <p className="font-sans text-[0.875rem] font-medium leading-snug tracking-[-0.015em] text-[#9a9a9a]">
          {text}
        </p>
      </div>
    </article>
  )
}

function AfterCard({ label, icon: Icon, cardRef }) {
  return (
    <article
      ref={cardRef}
      className="rounded-xl border border-white/[0.12] bg-white/[0.045] px-4 py-4 shadow-[0_24px_60px_rgba(0,0,0,0.4)] sm:px-5 sm:py-5 lg:backdrop-blur-md"
    >
      <div className="flex items-center gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.07] text-[#f8f8f8]">
          <Icon size={18} strokeWidth={1.5} />
        </span>
        <p className="font-sans text-[1rem] font-medium tracking-[-0.025em] text-[#f8f8f8]">
          {label}
        </p>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
      </div>
    </article>
  )
}

export default function Problem() {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const chaosRefs = useRef([])
  const afterRefs = useRef([])
  const bridgeRefs = useRef([])

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const chaos = chaosRefs.current.filter(Boolean)
      const after = afterRefs.current.filter(Boolean)
      const bridges = bridgeRefs.current.filter(Boolean)
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const mobileMq = window.matchMedia('(max-width: 1023px)')

      const resetScene = () => {
        gsap.set(headlineRef.current, { autoAlpha: 0, y: 36 })
        chaos.forEach((el, i) => {
          gsap.set(el, {
            autoAlpha: 0,
            y: 32,
            x: 0,
            scale: 0.94,
            rotation: CHAOS_CARDS[i].rotate,
          })
        })
        gsap.set(after, { autoAlpha: 0, y: 28, scale: 0.92 })
        gsap.set(bridges, { autoAlpha: 0 })
      }

      resetScene()

      // Mobile: the cards are a readable stacked list, so skip the
      // chaos→order morph (it faded cards out and collapsed the space).
      if (mobileMq.matches && !prefersReduced) {
        gsap.set(chaos, { autoAlpha: 0, y: 16, scale: 1, rotation: 0 })
        gsap.set(after, { autoAlpha: 0, y: 14, scale: 1 })
        gsap.set(bridges, { autoAlpha: 0 })

        gsap
          .timeline({
            scrollTrigger: { trigger: section, start: 'top 80%', once: true },
          })
          .to(headlineRef.current, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' })
          .to(
            chaos,
            { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out' },
            '-=0.3',
          )
          .to(
            after,
            { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out' },
            '-=0.2',
          )

        return
      }

      if (prefersReduced) {
        gsap.set(headlineRef.current, { autoAlpha: 1, y: 0 })
        chaos.forEach((el, i) => {
          gsap.set(el, {
            autoAlpha: 1,
            y: 0,
            x: 0,
            scale: 1,
            rotation: CHAOS_CARDS[i].rotate,
          })
        })
        gsap.set(after, { autoAlpha: 1, y: 0, scale: 1 })
        gsap.set(bridges, { autoAlpha: 1 })
        return
      }

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
      })

      tl.to(headlineRef.current, { autoAlpha: 1, y: 0, duration: 1.1 })
        .to(
          chaos,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1,
            stagger: 0.28,
            ease: 'power2.out',
          },
          '-=0.35',
        )
        // Hold — enough time to read every chaos card
        .to({}, { duration: 2.8 })
        // Cards straighten and recede but stay put — fading them out left
        // the whole left column as dead empty space.
        .to(
          chaos,
          {
            rotation: 0,
            x: 0,
            y: 0,
            autoAlpha: 0.3,
            scale: 0.96,
            duration: 1.6,
            stagger: 0.12,
            ease: 'power2.inOut',
          },
          'morph',
        )
        .to(
          after,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1.25,
            stagger: 0.18,
            ease: 'power3.out',
          },
          'morph+=0.45',
        )
        .to(
          bridges,
          {
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power1.out',
          },
          'morph+=0.8',
        )

      const playScene = () => {
        tl.pause(0)
        resetScene()
        tl.play(0)
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        end: 'bottom 20%',
        onEnter: playScene,
        onEnterBack: playScene,
        onLeave: () => {
          tl.pause(0)
          resetScene()
        },
        onLeaveBack: () => {
          tl.pause(0)
          resetScene()
        },
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="problem-headline"
      className="relative isolate flex items-center overflow-hidden px-5 py-[clamp(3rem,7vh,5rem)] sm:px-8 lg:min-h-[100dvh] lg:px-12 lg:py-[clamp(4rem,10vh,7rem)] xl:px-16"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_45%_at_18%_52%,rgba(255,255,255,0.028),transparent_60%),radial-gradient(ellipse_48%_42%_at_82%_48%,rgba(255,255,255,0.04),transparent_58%),linear-gradient(180deg,#0a0a0a_0%,#050505_100%)]" />

      <div className="mx-auto flex w-full max-w-[78rem] flex-col gap-8 lg:gap-16">
        <h2
          id="problem-headline"
          ref={headlineRef}
          className="mx-auto max-w-[18ch] text-center font-sans text-[clamp(1.9rem,6vw,4.25rem)] font-light leading-[1.06] tracking-[-0.04em] text-[#f8f8f8]"
        >
          Local Businesses Are Losing Control
        </h2>

        <div className="grid grid-cols-1 gap-5 md:gap-8 lg:grid-cols-2 lg:gap-8 xl:gap-14">
          <div className="relative grid grid-cols-1 gap-3 rounded-2xl border border-white/[0.045] bg-[#0b0b0b] p-4 sm:grid-cols-2 lg:block lg:min-h-[28rem] lg:overflow-hidden lg:p-0">
            {CHAOS_CARDS.map((card, i) => (
              <ChaosCard
                key={card.id}
                text={card.text}
                icon={card.icon}
                className={card.className}
                cardRef={(el) => {
                  chaosRefs.current[i] = el
                }}
              />
            ))}
          </div>

          <div className="relative flex flex-col justify-center rounded-2xl border border-white/[0.1] bg-gradient-to-br from-white/[0.055] via-white/[0.02] to-transparent p-4 md:p-7 lg:min-h-[28rem] lg:p-8 lg:backdrop-blur-sm">
            <div className="relative grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              {AFTER_CARDS.map((card, i) => (
                <div key={card.id} className="relative">
                  <AfterCard
                    label={card.label}
                    icon={card.icon}
                    cardRef={(el) => {
                      afterRefs.current[i] = el
                    }}
                  />
                  {i < AFTER_CARDS.length - 1 && (
                    <span
                      ref={(el) => {
                        bridgeRefs.current[i] = el
                      }}
                      className={cn(
                        'pointer-events-none absolute z-10 hidden bg-gradient-to-r from-white/25 to-white/5 sm:block',
                        i % 2 === 0
                          ? 'top-1/2 right-[-0.5rem] h-px w-4 -translate-y-1/2'
                          : 'right-1/2 bottom-[-0.5rem] h-4 w-px translate-x-1/2 bg-gradient-to-b from-white/25 to-white/5',
                      )}
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
