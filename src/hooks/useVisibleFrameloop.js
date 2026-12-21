import { useEffect, useRef, useState } from 'react'

/**
 * Pauses R3F `frameloop` while the canvas is off-screen (and optionally
 * while an external `active` gate is false — e.g. MacBook faded out but
 * still sticky-intersecting).
 *
 * Starts as `never` so DeferredSection mounts don't spin the GPU early.
 *
 * Usage: const [wrapRef, frameloop] = useVisibleFrameloop()
 *        const [wrapRef, frameloop] = useVisibleFrameloop('220px 0px', portalLive)
 */
export default function useVisibleFrameloop(rootMargin = '100px 0px', active = true) {
  const wrapRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return

    let isVisible = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        const next = entry.isIntersecting
        if (next === isVisible) return
        isVisible = next
        setVisible(next)
      },
      { rootMargin, threshold: 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  const frameloop = visible && active ? 'always' : 'never'
  return [wrapRef, frameloop]
}
