import { Suspense, useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from './gsapConfig'

/**
 * Defers mounting (and therefore the lazy-chunk fetch + any GLB/asset
 * loading) of a below-the-fold section until it's about to scroll into
 * view. Without this, React.lazy() sections all start fetching/parsing
 * immediately on initial page load — including heavy assets like the
 * Platform section's GLB models — which is what caused the page-wide
 * jank/hang right after Hero paints.
 */
export default function DeferredSection({ children, rootMargin = '200px 0px' }) {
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

  if (shouldRender) {
    return <Suspense fallback={null}>{children}</Suspense>
  }

  return <div ref={placeholderRef} style={{ minHeight: '100vh' }} />
}
