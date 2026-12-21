/**
 * Runtime performance profile — one source of truth for Canvas/GLB cost knobs.
 * Adapts workload by device capability without changing visible quality.
 */
const hasWindow = typeof window !== 'undefined'

const coarse =
  hasWindow && window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches

const mem = typeof navigator !== 'undefined' ? navigator.deviceMemory || 8 : 8
const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 8 : 8
const rawDpr = hasWindow ? window.devicePixelRatio || 1 : 1

/** Phones, tablets, or machines with ≤4GB / ≤4 cores */
export const isLowEnd = coarse || mem <= 4 || cores <= 4

/** Touch / narrow viewports — used for layout-safe mobile fixes only */
export const isCoarsePointer = coarse

/**
 * Sensible DPR caps: keep retina sharpness (avoids blurry canvases) while
 * preventing 2×/3× fill-rate blowups on high-DPI screens.
 * R3F accepts [min, max].
 */
export const canvasDpr = isLowEnd ? [1, 1.25] : [1, Math.min(1.5, rawDpr)]

/** Portal/MacBook only — slightly tighter DPR (textures unchanged) */
export const portalDpr = isLowEnd ? 1 : [1, 1.25]

/** Skip HDR env maps site-wide — reflections stay slightly flatter, same look. */
export const useHdrEnv = false

/** Lower transmission for FPS; segments stay high so the sphere stays round */
export const glassTransmission = isLowEnd ? 0.35 : 0.55
export const glassSegments = isLowEnd ? 24 : 28

/** Tube tessellation for thin connection arcs — visually identical at this radius */
export const arcCurveSegments = isLowEnd ? 16 : 28
export const arcRadialSegments = isLowEnd ? 4 : 6

/** Shared R3F Canvas GL flags — no shadow maps anywhere in this site */
export const canvasGl = {
  antialias: !isLowEnd,
  alpha: true,
  powerPreference: 'high-performance',
  stencil: false,
  depth: true,
  preserveDrawingBuffer: false,
}

/**
 * Breakpoint bucket so resize (mobile URL bar, etc.) doesn't rebuild
 * layout memos / GSAP timelines on every pixel change.
 * `laptop` = iPad landscape / small laptops — needs tighter pillar framing.
 */
export function layoutBucket(width) {
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  if (width < 1440) return 'laptop'
  return 'desktop'
}
