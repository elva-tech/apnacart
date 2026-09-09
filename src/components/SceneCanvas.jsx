import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Preload } from '@react-three/drei'
import { canvasDpr, canvasGl, useHdrEnv } from '../utils/perf'

/**
 * Shared R3F canvas defaults for premium device / GLB scenes.
 * Unused by current sections (each has its own Canvas) — kept for future swaps.
 */
export default function SceneCanvas({
  children,
  className,
  camera = { position: [0, 0, 5], fov: 45, near: 0.1, far: 100 },
  ...props
}) {
  return (
    <div className={className}>
      <Canvas
        dpr={canvasDpr}
        gl={canvasGl}
        shadows={false}
        camera={camera}
        {...props}
      >
        <Suspense fallback={null}>
          {children}
          {useHdrEnv && <Environment preset="city" environmentIntensity={0.3} resolution={32} />}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  )
}
