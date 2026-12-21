import { useCallback, useRef, useState } from 'react'
import { gsap, useGSAP } from '../../components/gsapConfig'
import DemoModal from '../../components/DemoModal'
import ProductShowcase from './ProductShowcase'

/**
 * Hero intro — measures once (reads batched, then writes), then animates
 * with transforms only (x/y/scale/rotate). Never animates left/top, which
 * forced GSAP to call getComputedStyle every tick (~50ms reflow in traces).
 */
export default function Hero() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const headlineRef = useRef(null)
  const subheadlineRef = useRef(null)
  const actionsRef = useRef(null)
  const showcaseWrapRef = useRef(null)
  const [demoOpen, setDemoOpen] = useState(false)
  const closeDemo = useCallback(() => setDemoOpen(false), [])

  useGSAP(
    () => {
      const section = sectionRef.current
      const showcaseWrap = showcaseWrapRef.current
      if (!section || !showcaseWrap) return

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const isMobile = window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches
      const fadeEls = [bgRef.current, subheadlineRef.current, actionsRef.current]
      const spinners = Array.from(showcaseWrap.querySelectorAll('[data-spin-in]'))

      gsap.set(fadeEls, { autoAlpha: 0 })
      gsap.set(headlineRef.current, { y: 20 })
      gsap.set(subheadlineRef.current, { y: 24 })
      gsap.set(actionsRef.current, { y: 20 })
      gsap.set(showcaseWrap, { autoAlpha: 1 })

      if (prefersReduced || window.scrollY > 40) {
        gsap.set(fadeEls, { autoAlpha: 1, y: 0 })
        gsap.set(headlineRef.current, { y: 0 })
        gsap.set(spinners, { autoAlpha: 1, clearProps: 'transform' })
        return
      }

      // --- READ phase (no DOM writes) ---
      const finals = spinners.map((el) => {
        const slot = el.parentElement
        const r = el.getBoundingClientRect()
        return {
          el,
          slot,
          w: r.width,
          h: r.height,
          endX: 0,
          endY: 0,
        }
      })

      const vw = window.innerWidth
      const vh = window.innerHeight
      const fill = Math.min(vw * (isMobile ? 0.86 : 0.72), vh * (isMobile ? 0.55 : 0.62))

      // --- WRITE phase ---
      finals.forEach(({ slot, w, h }) => {
        if (slot) gsap.set(slot, { width: w, height: h })
      })

      const overlay = document.createElement('div')
      overlay.setAttribute('data-hero-intro', '')
      overlay.style.cssText =
        'position:fixed;inset:0;z-index:80;pointer-events:none;perspective:1400px;overflow:hidden;'
      document.body.appendChild(overlay)

      finals.forEach(({ el, w }) => {
        overlay.appendChild(el)
        gsap.set(el, {
          position: 'absolute',
          left: 0,
          top: 0,
          x: vw / 2,
          y: vh / 2,
          xPercent: -50,
          yPercent: -50,
          width: w,
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          autoAlpha: 0,
          transformOrigin: '50% 50%',
          force3D: true,
          margin: 0,
        })
      })

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' }, paused: true })
      let introDone = false

      const cacheSlotCenters = () => {
        finals.forEach((f) => {
          if (!f.slot) return
          const s = f.slot.getBoundingClientRect()
          f.endX = s.left + s.width / 2
          f.endY = s.top + s.height / 2
        })
      }

      const teardownIntro = () => {
        if (introDone) return
        introDone = true
        intro.kill()

        // READ all overlay positions
        const froms = finals.map(({ el }) => el.getBoundingClientRect())

        // WRITE: move nodes back
        finals.forEach(({ el, slot }) => {
          if (slot && el.parentElement !== slot) slot.appendChild(el)
          gsap.set(el, {
            clearProps:
              'position,left,top,width,zIndex,xPercent,yPercent,margin,transform,transformOrigin',
            x: 0,
            y: 0,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            autoAlpha: 1,
          })
        })

        // READ all resting positions (one layout pass)
        const tos = finals.map(({ el }) => el.getBoundingClientRect())
        overlay.remove()

        finals.forEach(({ el, slot }, i) => {
          if (slot) gsap.set(slot, { clearProps: 'width,height' })
          const from = froms[i]
          const to = tos[i]
          const dx = from.left + from.width / 2 - (to.left + to.width / 2)
          const dy = from.top + from.height / 2 - (to.top + to.height / 2)
          if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
            el.style.willChange = 'auto'
            return
          }
          gsap.fromTo(
            el,
            { x: dx, y: dy, force3D: true },
            {
              x: 0,
              y: 0,
              duration: 0.5,
              ease: 'power3.out',
              force3D: true,
              onComplete: () => {
                el.style.willChange = 'auto'
              },
            },
          )
        })
      }

      const abortOnScroll = () => {
        if (introDone || window.scrollY <= 24) return
        gsap.set(fadeEls, { autoAlpha: 1, y: 0 })
        gsap.set(headlineRef.current, { y: 0 })
        teardownIntro()
      }
      window.addEventListener('scroll', abortOnScroll, { passive: true })

      intro.to(bgRef.current, { autoAlpha: 1, duration: 0.55 })

      ;['laptop', 'phone', 'tablet'].forEach((key, i) => {
        const item = finals.find(({ el }) => el.getAttribute('data-spin') === key)
        if (!item) return
        const start = i === 0 ? 0.12 : 0.12 + i * (isMobile ? 0.2 : 0.24)
        const tilt = isMobile ? 10 : 18
        const startScale = Math.min(isMobile ? 3.6 : 5, fill / Math.max(item.w, 1))

        // Transform-only targets — endX/endY filled in right before play()
        intro.fromTo(
          item.el,
          {
            autoAlpha: 0,
            x: vw / 2,
            y: vh / 2,
            scale: startScale,
            rotateY: 360,
            rotateX: tilt,
          },
          {
            autoAlpha: 1,
            x: () => item.endX,
            y: () => item.endY,
            scale: 1,
            rotateY: 0,
            rotateX: 0,
            duration: isMobile ? 1.35 : 1.7,
            ease: 'power2.out',
            force3D: true,
            immediateRender: false,
          },
          start,
        )
      })

      intro.to(headlineRef.current, { y: 0, duration: 0.85 }, isMobile ? 0.7 : 0.85)
      intro.to(subheadlineRef.current, { autoAlpha: 1, y: 0, duration: 0.75 }, '-=0.5')
      intro.to(actionsRef.current, { autoAlpha: 1, y: 0, duration: 0.7 }, '-=0.45')
      intro.to({}, { duration: 0.12 })
      intro.add(teardownIntro)

      const startIntro = () => {
        if (introDone || window.scrollY > 40) {
          gsap.set(fadeEls, { autoAlpha: 1, y: 0 })
          gsap.set(headlineRef.current, { y: 0 })
          teardownIntro()
          return
        }
        cacheSlotCenters()
        intro.play(0)
      }
      requestAnimationFrame(() => requestAnimationFrame(startIntro))

      gsap.to(showcaseWrap, {
        y: isMobile ? -24 : -48,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'bottom bottom',
          end: 'bottom top',
          scrub: 1.1,
        },
      })

      return () => {
        window.removeEventListener('scroll', abortOnScroll)
        intro.kill()
        if (!introDone) {
          finals.forEach(({ el, slot }) => {
            if (slot && el.parentElement !== slot) slot.appendChild(el)
            if (slot) gsap.set(slot, { clearProps: 'width,height' })
            gsap.set(el, {
              clearProps:
                'position,left,top,width,zIndex,xPercent,yPercent,margin,transform,transformOrigin',
              autoAlpha: 1,
            })
          })
          overlay.remove()
        }
      }
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-headline"
      className="relative isolate flex min-h-screen min-h-[100dvh] items-center overflow-hidden px-5 pt-[clamp(4.5rem,10vh,6.5rem)] pb-[clamp(3.5rem,8vh,6rem)] sm:px-8 lg:px-12 xl:px-16"
    >
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_50%_at_78%_40%,rgba(255,255,255,0.045),transparent_58%),radial-gradient(ellipse_45%_40%_at_10%_75%,rgba(255,255,255,0.025),transparent_55%),linear-gradient(180deg,#0a0a0a_0%,#000_100%)]"
      />

      <div className="mx-auto grid w-full max-w-[78rem] grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-10 xl:gap-16">
        <div className="mx-auto max-w-[36rem] text-center lg:mx-0 lg:text-left">
          <h1
            id="hero-headline"
            ref={headlineRef}
            className="font-sans text-[clamp(2.75rem,6.2vw,5.25rem)] font-light leading-[1.02] tracking-[-0.045em] text-[#f8f8f8]"
          >
            Your Store.
            <br />
            Your Customers.
            <br />
            Your Platform.
          </h1>

          <p
            ref={subheadlineRef}
            className="mx-auto mt-7 max-w-[28rem] font-sans text-[clamp(0.95rem,1.2vw,1.125rem)] font-normal leading-[1.7] tracking-[-0.01em] text-[#8a8a8a] lg:mx-0 lg:mt-8"
          >
            Launch your own digital ordering and delivery platform without relying on
            marketplaces or fragmented WhatsApp workflows.
          </p>

          <div
            ref={actionsRef}
            className="mt-10 flex w-full max-w-[18rem] flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:mt-12 lg:justify-start"
          >
            <a
              href="#book-demo"
              className="cursor-pointer rounded-[2px] bg-[#f8f8f8] px-7 py-[1.05rem] text-center font-sans text-[0.8125rem] font-medium tracking-[0.04em] text-[#0a0a0a] uppercase"
            >
              Book Demo
            </a>
            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="cursor-pointer rounded-[2px] border border-white/20 bg-transparent px-7 py-[1.05rem] font-sans text-[0.8125rem] font-medium tracking-[0.04em] text-[#f8f8f8] uppercase"
            >
              Watch Demo
            </button>
          </div>
        </div>

        <div
          ref={showcaseWrapRef}
          className="relative flex min-h-[clamp(12rem,42vh,28rem)] origin-center items-center justify-center"
        >
          <div className="w-full" style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}>
            <ProductShowcase />
          </div>
        </div>
      </div>
      <DemoModal open={demoOpen} onClose={closeDemo} />
    </section>
  )
}
