import { useEffect, useRef, useState } from 'react'

/**
 * Pauses R3F `frameloop` while the canvas is off-screen.
 * Starts as `never` so DeferredSection mounts don't spin the GPU early.
 *
 * Usage: const [wrapRef, frameloop] = useVisibleFrameloop()
 */
export default function useVisibleFrameloop(rootMargin = '100px 0px') {
  const wrapRef = useRef(null)
  const [frameloop, setFrameloop] = useState('never')

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return

    let visible = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        const next = entry.isIntersecting
        if (next === visible) return
        visible = next
        setFrameloop(next ? 'always' : 'never')
      },
      { rootMargin, threshold: 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return [wrapRef, frameloop]
}
