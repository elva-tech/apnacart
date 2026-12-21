import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap, ScrollTrigger, useGSAP } from '../gsapConfig'
import useVisibleFrameloop from '../../hooks/useVisibleFrameloop'
import { canvasDpr, canvasGl, layoutBucket } from '../../utils/perf'
import OrderingPillar from './OrderingPillar'
import OperationsPillar from './OperationsPillar'
import DeliveryPillar from './DeliveryPillar'

function getLayout(bucket) {
  // iPad / small laptop: desktop scene mounts at ≥1024 but wide ±2.75 spacing
  // clips the side pillars — pull in + camera back so all three read cleanly.
  if (bucket === 'laptop') {
    return {
      operations: { position: [0, -0.55, 0.12], scale: 1.05 },
      ordering: { position: [-1.9, -0.75, 0], scale: 0.9 },
      delivery: { position: [1.9, -0.7, 0], scale: 0.92 },
      camera: [0, 0.4, 9.4],
    }
  }
  if (bucket !== 'desktop') {
    return {
      operations: { position: [0, 0.1, 0], scale: 0.78 },
      ordering: { position: [-1.55, -0.65, 0.08], scale: 0.64 },
      delivery: { position: [1.55, -0.6, 0.08], scale: 0.64 },
      camera: [0, 0.45, 7.8],
    }
  }
  // Sit in the middle band so headline/labels never collide
  return {
    operations: { position: [0, -0.7, 0.15], scale: 1.22 },
    ordering: { position: [-2.75, -0.9, 0], scale: 1.02 },
    delivery: { position: [2.75, -0.8, 0], scale: 1.05 },
    camera: [0, 0.45, 8.6],
  }
}

/** Fast opacity updates using materials cached on the cloned pillar root. */
function setOpacity(obj, value) {
  let mats = obj.userData?.fadeMats
  if (!mats) {
    // Fallback: walk once and cache (covers group → primitive nesting)
    mats = []
    obj.traverse((child) => {
      if (child.userData?.fadeMats) {
        child.userData.fadeMats.forEach((m) => {
          if (!mats.includes(m)) mats.push(m)
        })
        return
      }
      if (!child.isMesh || !child.material) return
      const list = Array.isArray(child.material) ? child.material : [child.material]
      list.forEach((m) => {
        if (m && !mats.includes(m)) mats.push(m)
      })
    })
    obj.userData.fadeMats = mats
  }
  const depthWrite = value > 0.92
  for (let i = 0; i < mats.length; i++) {
    const m = mats[i]
    m.transparent = true
    m.opacity = value
    m.depthWrite = depthWrite
  }
}

function Ground() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[6.5, 40]} />
        <meshStandardMaterial color="#0a0708" roughness={0.92} metalness={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[3.1, 28]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.48} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
        <ringGeometry args={[2.6, 2.78, 56]} />
        <meshStandardMaterial
          color="#3a1814"
          emissive="#ff5a3c"
          emissiveIntensity={0.4}
          roughness={0.4}
          metalness={0.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

/**
 * Single useFrame for camera parallax + pillar lean — avoids two R3F
 * subscriptions fighting the same tick.
 */
function EcosystemMotion({ mouse, targetPos, pillarRefs }) {
  const { camera } = useThree()
  const base = useRef(new THREE.Vector3(...targetPos))
  const look = useRef(new THREE.Vector3(0, 0.55, 0))

  useEffect(() => {
    base.current.set(targetPos[0], targetPos[1], targetPos[2])
  }, [targetPos])

  useFrame(() => {
    const mx = mouse.current.x
    const my = mouse.current.y

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, base.current.x + mx * 0.55, 0.06)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, base.current.y + my * 0.22, 0.06)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, base.current.z, 0.06)
    look.current.x = THREE.MathUtils.lerp(look.current.x, mx * 0.35, 0.06)
    look.current.y = THREE.MathUtils.lerp(look.current.y, 0.55 + my * 0.12, 0.06)
    camera.lookAt(look.current.x, look.current.y, 0)

    const refs = pillarRefs.current
    for (let i = 0; i < refs.length; i++) {
      const g = refs[i]
      if (!g) continue
      const bias = i === 0 ? -0.08 : i === 2 ? 0.08 : 0
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, mx * 0.12 + bias, 0.05)
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -my * 0.06, 0.05)
    }
  })

  return null
}

function Ecosystem({ sectionEl, layout }) {
  const orderingRef = useRef(null)
  const operationsRef = useRef(null)
  const deliveryRef = useRef(null)
  const pillarRefs = useRef([null, null, null])
  const mouse = useRef({ x: 0, y: 0 })
  const floats = useRef([])
  const sectionInView = useRef(true)
  const [ready, setReady] = useState(false)

  // Keep a stable array for the merged useFrame without reallocating
  pillarRefs.current[0] = orderingRef.current
  pillarRefs.current[1] = operationsRef.current
  pillarRefs.current[2] = deliveryRef.current

  // Refs attach asynchronously in R3F — don't depend on frameloop for this
  useEffect(() => {
    let id = 0
    const tick = () => {
      if (orderingRef.current && operationsRef.current && deliveryRef.current) {
        pillarRefs.current[0] = orderingRef.current
        pillarRefs.current[1] = operationsRef.current
        pillarRefs.current[2] = deliveryRef.current
        setReady(true)
        return
      }
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [sectionEl])

  useEffect(() => {
    if (!sectionEl) return
    const onMove = (e) => {
      const rect = sectionEl.getBoundingClientRect()
      mouse.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      mouse.current.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    const onLeave = () => {
      mouse.current.x = 0
      mouse.current.y = 0
    }
    sectionEl.addEventListener('pointermove', onMove, { passive: true })
    sectionEl.addEventListener('pointerleave', onLeave, { passive: true })
    return () => {
      sectionEl.removeEventListener('pointermove', onMove)
      sectionEl.removeEventListener('pointerleave', onLeave)
    }
  }, [sectionEl])

  useGSAP(
    () => {
      if (!ready || !sectionEl) return
      const ordering = orderingRef.current
      const operations = operationsRef.current
      const delivery = deliveryRef.current
      if (!ordering || !operations || !delivery) return

      const L = layout
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const together = window.matchMedia('(max-width: 767px)').matches
      const tOrdering = together ? 0 : 0.4
      const tDelivery = together ? 0 : 0.7

      operations.position.set(...L.operations.position)
      ordering.position.set(...L.ordering.position)
      delivery.position.set(...L.delivery.position)
      operations.scale.setScalar(L.operations.scale)
      ordering.scale.setScalar(L.ordering.scale)
      delivery.scale.setScalar(L.delivery.scale)

      const startFloat = () => {
        floats.current.forEach((t) => t.kill())
        floats.current = [
          gsap.to(operations.position, {
            y: L.operations.position[1] + 0.16,
            duration: 3.4,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          }),
          gsap.to(ordering.position, {
            y: L.ordering.position[1] + 0.2,
            duration: 4.0,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: 0.35,
          }),
          gsap.to(delivery.position, {
            y: L.delivery.position[1] + 0.18,
            duration: 3.7,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: 0.65,
          }),
        ]
        // Honour current viewport gate immediately (don't float offscreen)
        if (!sectionInView.current) {
          floats.current.forEach((t) => t.pause())
        }
      }

      let introTl = null

      if (prefersReduced) {
        setOpacity(operations, 1)
        setOpacity(ordering, 1)
        setOpacity(delivery, 1)
        startFloat()
      } else {
        operations.position.y = L.operations.position[1] - 0.85
        ordering.position.y = L.ordering.position[1] - 1.0
        delivery.position.y = L.delivery.position[1] - 1.0
        setOpacity(operations, 0)
        setOpacity(ordering, 0)
        setOpacity(delivery, 0)

        const proxy = { operations: 0, ordering: 0, delivery: 0 }
        introTl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 88%',
            once: true,
          },
          onComplete: startFloat,
        })

        introTl.to(
          proxy,
          { operations: 1, duration: 1.15, onUpdate: () => setOpacity(operations, proxy.operations) },
          0,
        )
        introTl.to(operations.position, { y: L.operations.position[1], duration: 1.3 }, 0)
        introTl.to(
          proxy,
          { ordering: 1, duration: 1, onUpdate: () => setOpacity(ordering, proxy.ordering) },
          tOrdering,
        )
        introTl.to(ordering.position, { y: L.ordering.position[1], duration: 1.25 }, tOrdering)
        introTl.to(
          proxy,
          { delivery: 1, duration: 1, onUpdate: () => setOpacity(delivery, proxy.delivery) },
          tDelivery,
        )
        introTl.to(delivery.position, { y: L.delivery.position[1], duration: 1.25 }, tDelivery)
      }

      const floatGate = ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          sectionInView.current = self.isActive
          floats.current.forEach((t) => (self.isActive ? t.resume() : t.pause()))
        },
        onRefresh: (self) => {
          sectionInView.current = self.isActive
        },
      })
      sectionInView.current = floatGate.isActive

      let raf = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
        if (introTl) {
          const st = introTl.scrollTrigger
          if (st && sectionEl.getBoundingClientRect().top < window.innerHeight * 0.9) {
            introTl.play(0)
          }
        }
      })

      return () => {
        cancelAnimationFrame(raf)
        floats.current.forEach((t) => t.kill())
        floats.current = []
        floatGate.kill()
        if (introTl) {
          introTl.scrollTrigger?.kill()
          introTl.kill()
        }
      }
    },
    { dependencies: [sectionEl, layout, ready], revertOnUpdate: true },
  )

  return (
    <>
      <EcosystemMotion mouse={mouse} targetPos={layout.camera} pillarRefs={pillarRefs} />
      <Ground />
      <OperationsPillar groupRef={operationsRef} scale={layout.operations.scale} />
      <OrderingPillar groupRef={orderingRef} scale={layout.ordering.scale} />
      <DeliveryPillar groupRef={deliveryRef} scale={layout.delivery.scale} />
    </>
  )
}

export default function PillarScene({ sectionEl, className = '' }) {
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
  const [wrapRef, frameloop] = useVisibleFrameloop('220px 0px')

  return (
    <div ref={wrapRef} className={className}>
      <Canvas
        // Demand while offscreen; always once visible so GSAP opacity/float paint
        frameloop={frameloop}
        dpr={canvasDpr}
        gl={canvasGl}
        shadows={false}
        camera={{ position: layout.camera, fov: 34, near: 0.1, far: 50 }}
      >
        <color attach="background" args={['#080506']} />
        <fog attach="fog" args={['#080506', 11, 22]} />
        <ambientLight intensity={0.32} color="#c8a898" />
        <directionalLight position={[5, 9, 4]} intensity={1.25} color="#ffe8dc" />
        <directionalLight position={[-6, 2.5, -4]} intensity={0.5} color="#ff7a5c" />
        <spotLight position={[0, 10, 2.5]} angle={0.4} penumbra={0.85} intensity={1.2} color="#ffd8c8" />
        <pointLight position={[0, 2, 1]} intensity={0.55} color="#ff6b52" distance={9} />
        <Suspense fallback={null}>
          {sectionEl && <Ecosystem sectionEl={sectionEl} layout={layout} />}
        </Suspense>
      </Canvas>
    </div>
  )
}
