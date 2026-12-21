import { Suspense, useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from './gsapConfig'

/**
 * Defers mounting (and therefore the lazy-chunk fetch + any GLB/asset
 * loading) of a below-the-fold section until it's about to scroll into
 * view. Reserve `minHeight` so swapping placeholder → real section
 * doesn't blow CLS (esp. Industries at 1000vh).
 */
export default function DeferredSection({
  children,
  rootMargin = '200px 0px',
  minHeight = '100vh',
}) {
  const placeholderRef = useRef(null)
  const [shouldRender, setShouldRender] = useState(false)

  useEffect(() => {
    if (shouldRender) return
    const el = placeholderRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldRender, rootMargin])

  // Placeholder → real section changes document height; refresh ST once.
  useEffect(() => {
    if (!shouldRender) return
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [shouldRender])

  const spacer = <div style={{ minHeight }} aria-hidden />

  if (shouldRender) {
    return <Suspense fallback={spacer}>{children}</Suspense>
  }

  return (
    <div ref={placeholderRef} style={{ minHeight }}>
      {null}
    </div>
  )
}
