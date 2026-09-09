import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsapConfig'

export default function SmoothScroll({ children }) {
  useEffect(() => {
    // Always land on Hero after refresh — never restore mid-page scroll.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    // Mobile URL-bar resizes retrigger full ScrollTrigger refreshes mid-scroll.
    ScrollTrigger.config({ ignoreMobileResize: true })

    // Native scroll on touch / low-RAM machines — Lenis' rAF loop fights paint.
    const lowEnd =
      window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4)
    if (lowEnd) return

    // Shorter lerp + lagSmoothing restored — long Lenis duration felt sticky
    // on PC while 3D sections were compositing.
    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
      wheelMultiplier: 0.95,
    })

    lenis.scrollTo(0, { immediate: true })
    lenis.on('scroll', ScrollTrigger.update)

    const tickerCallback = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tickerCallback)
    // Keep lagSmoothing off so Lenis stays locked to ScrollTrigger scrub.
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tickerCallback)
      lenis.destroy()
    }
  }, [])

  return children
}
