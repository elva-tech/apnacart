import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import * as THREE from 'three'
import useVisibleFrameloop from '../../hooks/useVisibleFrameloop'
import { canvasDpr, useHdrEnv, canvasGl } from '../../utils/perf'
import MacBookModel, { LID_CLOSED_ANGLE, LID_OPEN_ANGLE } from './MacBookModel'
import { PHASES } from '../../sections/Industries/industriesData'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Normalized position of `p` inside a phase window, eased. */
const phaseT = (p, start, end) => easeInOut(clamp01((p - start) / (end - start)))

function getLayout(width) {
  if (width < 768) {
    return { scale: 0.58, camera: [0, 0.5, 6.6] }
  }
  if (width < 1024) {
    return { scale: 0.74, camera: [0, 0.55, 6.0] }
  }
  return { scale: 0.88, camera: [0, 0.6, 5.5] }
}

function PortalRig({ progressRef, layout }) {
  const { camera } = useThree()
  const laptopRef = useRef(null)
  const lidRef = useRef(null)
  const screenMatRef = useRef(null)
  const glowMatRef = useRef(null)
  const bootTextRef = useRef(null)

  const vectors = useMemo(() => {
    const s = layout.scale
    return {
      basePos: new THREE.Vector3(...layout.camera),
      endPos: new THREE.Vector3(0, -0.55 + 1.1 * s, -0.55 - 0.75 * s),
      baseLook: new THREE.Vector3(0, 0.1, 0),
      endLook: new THREE.Vector3(0, -0.55 + 1.1 * s, -4),
      camTarget: new THREE.Vector3(...layout.camera),
      lookTarget: new THREE.Vector3(0, 0.1, 0),
      smoothedLook: new THREE.Vector3(0, 0.1, 0),
      screenOff: new THREE.Color('#000000'),
      screenOn: new THREE.Color('#dfe9ff'),
      screenColor: new THREE.Color('#000000'),
    }
  }, [layout])

  useFrame(({ clock }) => {
    const p = progressRef.current
    const v = vectors

    // Closed → open (same direction as the old procedural MacBook)
    if (lidRef.current) {
      const t = phaseT(p, PHASES.lidStart, PHASES.lidEnd)
      lidRef.current.rotation.x =
        LID_CLOSED_ANGLE + (LID_OPEN_ANGLE - LID_CLOSED_ANGLE) * t
    }

    const boot = phaseT(p, PHASES.bootStart, PHASES.bootEnd)
    const dolly = phaseT(p, PHASES.dollyStart, PHASES.dollyEnd)
    if (screenMatRef.current) {
      v.screenColor.lerpColors(v.screenOff, v.screenOn, boot * 0.55 + dolly * 0.45)
      screenMatRef.current.color.copy(v.screenColor)
    }
    if (glowMatRef.current) {
      glowMatRef.current.opacity = Math.min(1, boot * 0.65 + dolly * 0.45)
    }
    if (bootTextRef.current) {
      bootTextRef.current.fillOpacity = boot * (1 - dolly)
    }

    // Keep laptop planted — no continuous float (was burning GPU on laptop scroll)
    if (laptopRef.current) {
      laptopRef.current.position.y =
        -0.55 + Math.sin(clock.elapsedTime * 1.2) * 0.035
    
      laptopRef.current.rotation.x = 0
      laptopRef.current.rotation.z = 0
    }
    v.camTarget.lerpVectors(v.basePos, v.endPos, dolly)
    v.lookTarget.lerpVectors(v.baseLook, v.endLook, dolly)
    camera.position.lerp(v.camTarget, 0.11)
    v.smoothedLook.lerp(v.lookTarget, 0.11)
    camera.lookAt(v.smoothedLook)
  })

  return (
    <>
      <MacBookModel
        groupRef={laptopRef}
        lidRef={lidRef}
        screenMatRef={screenMatRef}
        glowMatRef={glowMatRef}
        bootTextRef={bootTextRef}
        scale={layout.scale}
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.66, 0]}>
        <circleGeometry args={[2.2, 16]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.38} depthWrite={false} />
      </mesh>
    </>
  )
}

/**
 * Canvas for scenes 1–5 (closed MacBook → open → boot → dolly through).
 * Reads scroll progress from `progressRef` every frame — no React re-renders.
 */
export default function PortalScene({ progressRef, className = '' }) {
  const [width, setWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  )

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const layout = useMemo(() => getLayout(width), [width])
  const [wrapRef, frameloop] = useVisibleFrameloop()
  const [envReady, setEnvReady] = useState(false)

  useEffect(() => {
    if (frameloop === 'always' && useHdrEnv) setEnvReady(true)
  }, [frameloop])

  return (
    <div ref={wrapRef} className={className}>
      <Canvas
        frameloop={frameloop}
        dpr={canvasDpr}
        gl={canvasGl}
        shadows={false}
        camera={{ position: layout.camera, fov: 36, near: 0.1, far: 40 }}
      >
        <fog attach="fog" args={['#050505', 14, 24]} />

        <ambientLight intensity={0.62} />
        <directionalLight position={[4, 7, 5]} intensity={1.55} color="#f5f7fb" />
        <directionalLight position={[-4, 2, -2]} intensity={0.35} color="#a8c0e0" />

        <Suspense fallback={null}>
          <PortalRig progressRef={progressRef} layout={layout} />
          {envReady && (
            <Environment preset="city" environmentIntensity={0.3} resolution={32} />
          )}
        </Suspense>
      </Canvas>
    </div>
  )
}
