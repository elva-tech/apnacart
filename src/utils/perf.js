/**
 * Runtime performance profile — one source of truth for Canvas/GLB cost knobs.
 * Desktop is capped close to the mobile profile so laptops stay smooth too.
 */
const hasWindow = typeof window !== 'undefined'

const coarse =
  hasWindow && window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches

const mem = typeof navigator !== 'undefined' ? navigator.deviceMemory || 8 : 8
const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 8 : 8
const dpr = hasWindow ? Math.min(window.devicePixelRatio || 1, 1.25) : 1

/** Phones, tablets, or machines with ≤4GB / ≤4 cores */
export const isLowEnd = coarse || mem <= 4 || cores <= 4

/**
 * Cap device pixel ratio so Retina/4K laptops don't multiply fill-rate.
 * Low-end: 1. Desktop: max 1.25 (was 1.5 — still too heavy on 2x screens).
 */
export const canvasDpr = 1

/** Skip HDR env maps site-wide — same smooth profile as mobile (reflections slightly flatter). */
export const useHdrEnv = false

/** Soften transmission cost on weak GPUs — still reads as glass */
export const glassTransmission = isLowEnd ? 0.55 : 0.85
export const glassSegments = isLowEnd ? 24 : 28

/** Shared R3F Canvas GL flags — no shadow maps anywhere in this site */
export const canvasGl = {
  antialias: !isLowEnd && dpr < 2,
  alpha: true,
  powerPreference: 'high-performance',
  stencil: false,
  depth: true,
  preserveDrawingBuffer: false,
}
