import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

/**
 * Fullscreen demo overlay — video centered in the viewport.
 * Desktop: close button top-right of the video. Mobile: large close button below it (thumb reach).
 * Video only mounts while open (nothing downloads until Watch Demo is clicked).
 */
export default function DemoModal({ open, onClose }) {
  const closeRef = useRef(null)
  const videoRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      videoRef.current?.pause()
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ApnaCart demo video"
      data-lenis-prevent
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-[72rem] flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Desktop / tablet close — top-right, outside the video */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close demo"
          className="absolute -top-12 right-0 hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-sans text-[0.72rem] font-medium tracking-[0.08em] text-white uppercase transition-colors hover:bg-white/20 sm:flex"
        >
          <X size={14} strokeWidth={2} aria-hidden />
          Close demo
        </button>

        <video
          ref={videoRef}
          src="/apnacart-demo.mp4"
          controls
          autoPlay
          playsInline
          preload="auto"
          className="max-h-[70dvh] w-full rounded-xl bg-black object-contain shadow-[0_30px_90px_rgba(0,0,0,0.7)] sm:max-h-[78dvh]"
        />

        {/* Mobile close — big, below the video */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close demo"
          className="flex w-full max-w-[18rem] items-center justify-center gap-2 rounded-[2px] bg-[#f8f8f8] px-6 py-3.5 font-sans text-[0.8125rem] font-medium tracking-[0.06em] text-[#0a0a0a] uppercase sm:hidden"
        >
          <X size={16} strokeWidth={2} aria-hidden />
          Close demo
        </button>
      </div>
    </div>,
    document.body,
  )
}
