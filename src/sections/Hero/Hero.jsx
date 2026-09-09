import { useRef } from 'react'
import { gsap, useGSAP } from '../../components/gsapConfig'
import ProductShowcase from './ProductShowcase'

export default function Hero() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const headlineRef = useRef(null)
  const subheadlineRef = useRef(null)
  const actionsRef = useRef(null)
  const showcaseWrapRef = useRef(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      const showcaseWrap = showcaseWrapRef.current
      if (!section || !showcaseWrap) return

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const isMobile = window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches
      const copyEls = [headlineRef.current, subheadlineRef.current, actionsRef.current]
      const spinners = Array.from(showcaseWrap.querySelectorAll('[data-spin-in]'))

      gsap.set([bgRef.current, ...copyEls], { autoAlpha: 0 })
      gsap.set(headlineRef.current, { y: 36 })
      gsap.set(subheadlineRef.current, { y: 24 })
      gsap.set(actionsRef.current, { y: 20 })
      gsap.set(showcaseWrap, { autoAlpha: 1 })

      if (prefersReduced) {
        gsap.set([bgRef.current, ...copyEls], { autoAlpha: 1, y: 0 })
        gsap.set(spinners, { autoAlpha: 1, clearProps: 'transform' })
        return
      }

      // Already scrolled away (e.g. refresh mid-page) — skip fixed overlay intro
      if (window.scrollY > 40) {
        gsap.set([bgRef.current, ...copyEls], { autoAlpha: 1, y: 0 })
        gsap.set(spinners, { autoAlpha: 1, clearProps: 'transform' })
        return
      }

      // Rest at final layout, measure resting slots, then hoist into a
      // body-level overlay. (position:fixed inside the showcase is trapped
      // by perspective/transform and only covers the right column.)
      gsap.set(spinners, {
        x: 0,
        y: 0,
        z: 0,
        scale: 1,
        rotateY: 0,
        rotateX: 0,
        autoAlpha: 0,
      })

      const finals = spinners.map((el) => {
        const slot = el.parentElement
        const r = el.getBoundingClientRect()
        if (slot) gsap.set(slot, { width: r.width, height: r.height })
        return { el, slot, r }
      })

      const overlay = document.createElement('div')
      overlay.setAttribute('data-hero-intro', '')
      overlay.style.cssText =
        'position:fixed;inset:0;z-index:80;pointer-events:none;perspective:1400px;overflow:hidden;'
      document.body.appendChild(overlay)

      const vw = window.innerWidth
      const vh = window.innerHeight
      const fill = Math.min(vw * (isMobile ? 0.86 : 0.72), vh * (isMobile ? 0.55 : 0.62))

      const startScales = finals.map(({ r }) =>
        Math.min(isMobile ? 3.6 : 5, fill / Math.max(r.width, 1)),
      )

      finals.forEach(({ el, r }) => {
        overlay.appendChild(el)
        // Do NOT set rotateY:360 here — browsers normalize it to 0 in the
        // matrix, so a later tween to 0 skips the spin on first paint.
        gsap.set(el, {
          position: 'absolute',
          left: vw / 2,
          top: vh / 2,
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          z: 0,
          width: r.width,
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
      const teardownIntro = () => {
        if (introDone) return
        introDone = true
        intro.kill()

        // Seamless handoff: keep visual position when moving nodes back into slots
        // so the rest pose never snaps.
        const handoffs = finals.map(({ el, slot }) => {
          const from = el.getBoundingClientRect()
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
          const to = el.getBoundingClientRect()
          const dx = from.left + from.width / 2 - (to.left + to.width / 2)
          const dy = from.top + from.height / 2 - (to.top + to.height / 2)
          return { el, slot, dx, dy }
        })

        overlay.remove()

        handoffs.forEach(({ el, slot, dx, dy }) => {
          if (slot) gsap.set(slot, { clearProps: 'width,height' })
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

      // Abort fixed overlay if user scrolls away mid-intro
      const abortOnScroll = () => {
        if (introDone || window.scrollY <= 24) return
        gsap.set([bgRef.current, ...copyEls], { autoAlpha: 1, y: 0 })
        teardownIntro()
      }
      window.addEventListener('scroll', abortOnScroll, { passive: true })

      intro.to(bgRef.current, { autoAlpha: 1, duration: 0.55 })

      // Fullscreen 3D spin → soft decelerate into live slot centers
      // fromTo keeps a real 360° delta in GSAP's cache (set→0 was a no-op).
      ;['laptop', 'phone', 'tablet'].forEach((key, i) => {
        const item = finals.find(({ el }) => el.getAttribute('data-spin') === key)
        if (!item) return
        const { el, slot } = item
        const idx = finals.indexOf(item)
        const start = i === 0 ? 0.12 : 0.12 + i * (isMobile ? 0.2 : 0.24)
        const tilt = isMobile ? 10 : 18

        intro.fromTo(
          el,
          {
            autoAlpha: 0,
            left: vw / 2,
            top: vh / 2,
            scale: startScales[idx],
            rotateY: 360,
            rotateX: tilt,
          },
          {
            autoAlpha: 1,
            left: () => {
              const s = slot.getBoundingClientRect()
              return s.left + s.width / 2
            },
            top: () => {
              const s = slot.getBoundingClientRect()
              return s.top + s.height / 2
            },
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

      // Copy fades in while devices are settling
      intro.to(headlineRef.current, { autoAlpha: 1, y: 0, duration: 0.85 }, isMobile ? 0.7 : 0.85)
      intro.to(subheadlineRef.current, { autoAlpha: 1, y: 0, duration: 0.75 }, '-=0.5')
      intro.to(actionsRef.current, { autoAlpha: 1, y: 0, duration: 0.7 }, '-=0.45')

      // Brief hold at rest before handoff so the settle reads cleanly
      intro.to({}, { duration: 0.12 })
      intro.add(teardownIntro)

      // Start after layout settles (fonts / first paint) so slot rects are real.
      const startIntro = () => {
        if (introDone || window.scrollY > 40) {
          gsap.set([bgRef.current, ...copyEls], { autoAlpha: 1, y: 0 })
          teardownIntro()
          return
        }
        intro.play(0)
      }
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => requestAnimationFrame(startIntro))
      } else {
        requestAnimationFrame(() => requestAnimationFrame(startIntro))
      }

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
      className="relative isolate flex min-h-screen min-h-[100dvh] items-center overflow-hidden px-5 py-[clamp(3.5rem,8vh,6rem)] sm:px-8 lg:px-12 xl:px-16"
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
    </section>
  )
}
