import { memo, useRef, useState } from 'react'
import {
  Smartphone,
  LayoutDashboard,
  Truck,
  Database,
  BarChart3,
  MapPinned,
  Bell,
  Boxes,
} from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '../../components/gsapConfig'
import { cn } from '../../components/cn'
import { FeaturePreview } from '../../components/feature-preview/FeaturePreview'

const FEATURES = [
  {
    id: 'customer-app',
    title: 'Customer App',
    description: 'Customer ordering',
    icon: Smartphone,
    preview: 'phone',
    previewSrc: null,
  },
  {
    id: 'store-dashboard',
    title: 'Store Dashboard',
    description: 'Store operations',
    icon: LayoutDashboard,
    preview: 'dashboard',
    previewSrc: null,
  },
  {
    id: 'delivery-management',
    title: 'Delivery Management',
    description: 'Delivery coordination',
    icon: Truck,
    preview: 'tablet',
    previewSrc: null,
  },
  {
    id: 'customer-database',
    title: 'Customer Database',
    description: 'Customer records',
    icon: Database,
    preview: 'dashboard',
    previewSrc: null,
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description: 'Performance view',
    icon: BarChart3,
    preview: 'dashboard',
    previewSrc: null,
  },
  {
    id: 'order-tracking',
    title: 'Order Tracking',
    description: 'Order status',
    icon: MapPinned,
    preview: 'phone',
    previewSrc: null,
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Alerts and updates',
    icon: Bell,
    preview: 'phone',
    previewSrc: null,
  },
  {
    id: 'inventory-visibility',
    title: 'Inventory Visibility',
    description: 'Stock overview',
    icon: Boxes,
    preview: 'dashboard',
    previewSrc: null,
  },
]

const FeatureItem = memo(function FeatureItem({ feature, index, active, itemRef }) {
  const Icon = feature.icon
  const num = String(index + 1).padStart(2, '0')

  return (
    <article
      ref={itemRef}
      className={cn(
        'relative grid grid-cols-[2.5rem_1fr] gap-4 py-5',
        active ? 'opacity-100' : 'opacity-40',
      )}
    >
      <span
        className={cn(
          'pt-1 font-sans text-[0.7rem] font-medium tracking-[0.12em]',
          active ? 'text-[#f8f8f8]' : 'text-[#5a5a5a]',
        )}
      >
        {num}
      </span>

      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border',
              active
                ? 'border-white/20 bg-white/[0.08] text-[#f8f8f8]'
                : 'border-white/[0.06] text-[#5a5a5a]',
            )}
          >
            <Icon size={16} strokeWidth={1.5} />
          </span>
          <h3
            className={cn(
              'font-sans text-[1.05rem] font-medium tracking-[-0.03em] sm:text-[1.15rem]',
              active ? 'text-[#f8f8f8]' : 'text-[#7a7a7a]',
            )}
          >
            {feature.title}
          </h3>
        </div>
        <p
          className={cn(
            'mt-2 pl-12 font-sans text-[0.875rem] leading-relaxed tracking-[-0.01em]',
            active ? 'text-[#9a9a9a]' : 'text-[#4a4a4a]',
          )}
        >
          {feature.description}
        </p>
      </div>

      {active && (
        <span
          className="absolute top-5 bottom-5 left-0 w-px bg-gradient-to-b from-transparent via-white/50 to-transparent"
          aria-hidden="true"
        />
      )}
    </article>
  )
})

export default function Features() {
  const sectionRef = useRef(null)
  const pinRef = useRef(null)
  const headlineRef = useRef(null)
  const listTrackRef = useRef(null)
  const previewStageRef = useRef(null)
  const mobileStageRef = useRef(null)
  const itemRefs = useRef([])
  const mobileBlockRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndexRef = useRef(0)

  // Mobile: tap a chip to swap the single preview stage, instead of
  // scrolling through one full-height block per feature.
  const selectMobile = (i) => {
    if (i === activeIndexRef.current) return
    activeIndexRef.current = i
    setActiveIndex(i)
    if (mobileStageRef.current) {
      gsap.fromTo(
        mobileStageRef.current,
        { autoAlpha: 0.5, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' },
      )
    }
  }

  // Stable ref callbacks (identity never changes) so memoized FeatureItem
  // only re-renders when its own `active` prop flips.
  const itemRefSetters = useRef(
    FEATURES.map((_, i) => (el) => {
      itemRefs.current[i] = el
    }),
  ).current
  const mobileRefSetters = useRef(
    FEATURES.map((_, i) => (el) => {
      mobileBlockRefs.current[i] = el
    }),
  ).current

  useGSAP(
    () => {
      const section = sectionRef.current
      const pin = pinRef.current
      if (!section || !pin) return

      const items = itemRefs.current.filter(Boolean)
      const mobileBlocks = mobileBlockRefs.current.filter(Boolean)
      const previewStage = previewStageRef.current
      const listTrack = listTrackRef.current
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      gsap.set(headlineRef.current, { autoAlpha: 0, y: 28 })
      gsap.set([...items, ...mobileBlocks], { autoAlpha: 0, y: 20 })
      if (previewStage) gsap.set(previewStage, { autoAlpha: 0, y: 14, scale: 0.98 })

      gsap
        .timeline({
          scrollTrigger: { trigger: section, start: 'top 70%', once: true },
        })
        .to(headlineRef.current, {
          autoAlpha: 1,
          y: 0,
          duration: prefersReduced ? 0.01 : 1.05,
          ease: 'power3.out',
        })
        .to(
          [...items, ...mobileBlocks],
          {
            autoAlpha: 1,
            y: 0,
            duration: prefersReduced ? 0.01 : 0.75,
            stagger: prefersReduced ? 0 : 0.05,
            ease: 'power2.out',
          },
          '-=0.45',
        )
        .to(
          previewStage,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: prefersReduced ? 0.01 : 0.9,
            ease: 'power2.out',
          },
          '-=0.4',
        )

      const centerActiveItem = (idx) => {
        if (!listTrack || !items[idx]) return
        const trackBox = listTrack.parentElement?.getBoundingClientRect()
        const itemBox = items[idx].getBoundingClientRect()
        if (!trackBox) return
        const trackCenter = trackBox.top + trackBox.height / 2
        const itemCenter = itemBox.top + itemBox.height / 2
        const currentY = gsap.getProperty(listTrack, 'y') || 0
        const delta = trackCenter - itemCenter
        gsap.to(listTrack, {
          y: currentY + delta,
          duration: 0.85,
          ease: 'power3.out',
          overwrite: 'auto',
        })
      }

      const setActive = (next) => {
        if (next === activeIndexRef.current) return
        activeIndexRef.current = next
        setActiveIndex(next)

        if (prefersReduced) return

        if (previewStage) {
          gsap.fromTo(
            previewStage,
            { autoAlpha: 0.45, y: 18, scale: 0.97 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: 'power3.out',
              overwrite: 'auto',
            },
          )
        }
      }

      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px)', () => {
        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: () => `+=${FEATURES.length * window.innerHeight * 0.85}`,
          pin,
          scrub: 1.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const raw = self.progress * (FEATURES.length - 0.0001)
            const idx = Math.min(FEATURES.length - 1, Math.floor(raw))
            if (idx !== activeIndexRef.current) {
              setActive(idx)
              centerActiveItem(idx)
            }
          },
          onRefresh: () => {
            centerActiveItem(activeIndexRef.current)
          },
        })

        // Initial center
        requestAnimationFrame(() => centerActiveItem(0))

        return () => st.kill()
      })

      // Mobile switches via taps, so no per-feature ScrollTriggers needed.
      mm.add('(max-width: 1023px)', () => {
        if (listTrack) gsap.set(listTrack, { y: 0 })
      })

      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  const active = FEATURES[activeIndex]

  return (
    <section
      id="features"
      ref={sectionRef}
      aria-labelledby="features-headline"
      className="relative isolate overflow-hidden bg-[#050505]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_45%_at_75%_45%,rgba(255,255,255,0.04),transparent_58%),linear-gradient(180deg,#0a0a0a_0%,#050505_100%)]" />

      <h2
        id="features-headline"
        ref={headlineRef}
        className="px-5 pt-[clamp(4rem,9vh,6rem)] text-center font-sans text-[clamp(2.35rem,5vw,4.25rem)] font-light tracking-[-0.045em] text-[#f8f8f8] sm:px-8 lg:px-12"
      >
        Product Features
      </h2>

      {/* Desktop — no list scrollbar; track slides via GSAP */}
      <div
        ref={pinRef}
        className="hidden min-h-[100dvh] px-5 pb-[clamp(3.5rem,8vh,5.5rem)] sm:px-8 lg:block lg:px-12"
      >
        <div className="mx-auto grid min-h-[calc(100dvh-9rem)] w-full max-w-[80rem] grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)] items-center gap-16 xl:gap-20">
          <div className="relative h-[min(62vh,32rem)] overflow-hidden">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#050505] to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#050505] to-transparent" />

            <div ref={listTrackRef} className="will-change-transform">
              {FEATURES.map((feature, i) => (
                <FeatureItem
                  key={feature.id}
                  feature={feature}
                  index={i}
                  active={i === activeIndex}
                  itemRef={itemRefSetters[i]}
                />
              ))}
            </div>
          </div>

          <div
            ref={previewStageRef}
            className="flex min-h-[30rem] items-center justify-center"
            aria-live="polite"
          >
            <FeaturePreview
              type={active.preview}
              variant={active.id}
              title={active.title}
              src={active.previewSrc}
            />
          </div>
        </div>
      </div>

      {/* Tablet / Mobile — tap to switch; one preview stage, no endless scroll */}
      <div className="mx-auto w-full max-w-[40rem] px-5 pt-8 pb-12 sm:px-8 lg:hidden">
        <p className="mb-3 text-center font-sans text-[0.75rem] tracking-[0.04em] text-[#8a8a8a]">
          Tap a feature to preview its screen
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon
            const isActive = i === activeIndex
            return (
              <button
                key={feature.id}
                ref={mobileRefSetters[i]}
                type="button"
                onClick={() => selectMobile(i)}
                aria-pressed={isActive}
                aria-label={`Preview ${feature.title}`}
                className={cn(
                  'relative flex items-center gap-2 rounded-lg border px-2.5 py-2.5 text-left transition-colors',
                  isActive
                    ? 'border-white/25 bg-white/[0.08] ring-1 ring-white/15'
                    : 'border-white/[0.07] bg-white/[0.02] active:bg-white/[0.05]',
                )}
              >
                <Icon
                  size={14}
                  strokeWidth={1.5}
                  className={isActive ? 'shrink-0 text-[#f8f8f8]' : 'shrink-0 text-[#6a6a6a]'}
                />
                <span
                  className={cn(
                    'min-w-0 flex-1 font-sans text-[0.72rem] font-medium leading-tight tracking-[-0.01em]',
                    isActive ? 'text-[#f8f8f8]' : 'text-[#8a8a8a]',
                  )}
                >
                  {feature.title}
                </span>
                {isActive ? (
                  <span className="absolute -top-1.5 -right-1.5 rounded bg-white px-1.5 py-[1px] font-sans text-[0.55rem] font-semibold tracking-wide text-black uppercase">
                    Live
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>

        <div
          ref={mobileStageRef}
          className="mt-9 flex items-center justify-center"
          aria-live="polite"
        >
          <FeaturePreview
            type={active.preview}
            variant={active.id}
            title={active.title}
            src={active.previewSrc}
          />
        </div>

        <p className="mt-6 text-center font-sans text-[0.85rem] leading-relaxed text-[#9a9a9a]">
          {active.description}
        </p>
      </div>
    </section>
  )
}
