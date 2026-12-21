import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import * as THREE from 'three'
import useVisibleFrameloop from '../../hooks/useVisibleFrameloop'
import { portalDpr, useHdrEnv, canvasGl, layoutBucket } from '../../utils/perf'
import MacBookModel, { LID_CLOSED_ANGLE, LID_OPEN_ANGLE } from './MacBookModel'
import { PHASES } from '../../sections/Industries/industriesData'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const phaseT = (p, start, end) => easeInOut(clamp01((p - start) / (end - start)))

function getLayout(bucket) {
  if (bucket === 'mobile') return { scale: 0.58, camera: [0, 0.5, 6.6], fov: 36 }
  if (bucket === 'tablet') return { scale: 0.74, camera: [0, 0.55, 6.0], fov: 36 }
  return { scale: 0.88, camera: [0, 0.6, 5.5], fov: 36 }
}

/** Exposes R3F invalidate to the parent scroll scrubber. */
function InvalidateBridge({ invalidateRef }) {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    invalidateRef.current = invalidate
    return () => {
      invalidateRef.current = null
    }
  }, [invalidate, invalidateRef])
  return null
}

function PortalRig({ progressRef, layout }) {
  const { camera, gl, invalidate } = useThree()
  const laptopRef = useRef(null)
  const lidRef = useRef(null)
  const screenMatRef = useRef(null)
  const glowMatRef = useRef(null)
  const bootTextRef = useRef(null)
  const settled = useRef(false)
  const lastP = useRef(-1)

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

  useEffect(() => {
    const onResize = () => {
      const w = gl.domElement.clientWidth
      const h = gl.domElement.clientHeight
      if (w > 0 && h > 0) {
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        invalidate()
      }
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [camera, gl, invalidate])

  useEffect(() => {
    camera.fov = layout.fov
    camera.position.set(...layout.camera)
    camera.updateProjectionMatrix()
    settled.current = false
    invalidate()
  }, [camera, layout, invalidate])

  useFrame(() => {
    const p = progressRef.current
    const v = vectors

    if (p >= PHASES.dollyEnd) {
      if (!settled.current) {
        if (lidRef.current) lidRef.current.rotation.x = LID_OPEN_ANGLE
        if (screenMatRef.current) screenMatRef.current.color.copy(v.screenOn)
        if (glowMatRef.current) glowMatRef.current.opacity = 1
        if (bootTextRef.current) bootTextRef.current.fillOpacity = 0
        if (laptopRef.current) laptopRef.current.position.y = -0.55
        camera.position.copy(v.endPos)
        camera.lookAt(v.endLook)
        settled.current = true
      }
      return
    }
    settled.current = false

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

    // Planted — no continuous float (was burning GPU while scrubbing)
    if (laptopRef.current) {
      laptopRef.current.position.y = -0.55
      laptopRef.current.rotation.x = 0
      laptopRef.current.rotation.z = 0
    }

    v.camTarget.lerpVectors(v.basePos, v.endPos, dolly)
    v.lookTarget.lerpVectors(v.baseLook, v.endLook, dolly)
    camera.position.lerp(v.camTarget, 0.14)
    v.smoothedLook.lerp(v.lookTarget, 0.14)
    camera.lookAt(v.smoothedLook)

    // Keep demand-loop alive until camera catches the scrub target
    if (camera.position.distanceToSquared(v.camTarget) > 0.00004 || Math.abs(p - lastP.current) > 0.00001) {
      lastP.current = p
      invalidate()
    }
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
        <circleGeometry args={[2.2, 12]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.38} depthWrite={false} />
      </mesh>
    </>
  )
}

/**
 * MacBook portal canvas — demand frameloop (paint only on scroll/invalidate).
 * Textures untouched; cheaper via no idle float + lower DPR cap.
 */
export default function PortalScene({
  progressRef,
  invalidateRef,
  portalLive = true,
  className = '',
}) {
  const [bucket, setBucket] = useState(() =>
    layoutBucket(typeof window !== 'undefined' ? window.innerWidth : 1280),
  )

  useEffect(() => {
    const onResize = () => {
      const next = layoutBucket(window.innerWidth)
      setBucket((prev) => (prev === next ? prev : next))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const layout = useMemo(() => getLayout(bucket), [bucket])
  const [wrapRef, visibleLoop] = useVisibleFrameloop('100px 0px', portalLive)
  // Demand while live: scroll scrubber calls invalidate. Never when gated off.
  const frameloop = visibleLoop === 'always' ? 'demand' : 'never'
  const [envReady, setEnvReady] = useState(false)

  useEffect(() => {
    if (frameloop !== 'never' && useHdrEnv) setEnvReady(true)
  }, [frameloop])

  return (
    <div ref={wrapRef} className={className}>
      <Canvas
        frameloop={frameloop}
        dpr={portalDpr}
        gl={canvasGl}
        shadows={false}
        camera={{ position: layout.camera, fov: layout.fov, near: 0.1, far: 40 }}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <fog attach="fog" args={['#050505', 14, 24]} />
        <ambientLight intensity={0.62} />
        <directionalLight position={[4, 7, 5]} intensity={1.55} color="#f5f7fb" />
        <directionalLight position={[-4, 2, -2]} intensity={0.35} color="#a8c0e0" />

        <Suspense fallback={null}>
          {invalidateRef ? <InvalidateBridge invalidateRef={invalidateRef} /> : null}
          <PortalRig progressRef={progressRef} layout={layout} />
          {envReady && (
            <Environment preset="city" environmentIntensity={0.3} resolution={32} />
          )}
        </Suspense>
      </Canvas>
    </div>
  )
}
