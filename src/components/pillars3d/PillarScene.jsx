import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap, ScrollTrigger, useGSAP } from '../gsapConfig'
import useVisibleFrameloop from '../../hooks/useVisibleFrameloop'
import { canvasDpr, canvasGl } from '../../utils/perf'
import OrderingPillar from './OrderingPillar'
import OperationsPillar from './OperationsPillar'
import DeliveryPillar from './DeliveryPillar'

function getLayout(width) {
  if (width < 1024) {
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

function setOpacity(obj, value) {
  obj.traverse((child) => {
    if (!child.isMesh || !child.material) return
    const mats = Array.isArray(child.material) ? child.material : [child.material]
    mats.forEach((m) => {
      m.transparent = true
      m.opacity = value
      m.depthWrite = value > 0.92
    })
  })
}

function CameraRig({ mouse, targetPos }) {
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
  })

  return null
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

function Ecosystem({ sectionEl, layout }) {
  const orderingRef = useRef(null)
  const operationsRef = useRef(null)
  const deliveryRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const floats = useRef([])
  const [ready, setReady] = useState(false)

  // Refs attach asynchronously in R3F — don't depend on frameloop for this
  useEffect(() => {
    let id = 0
    const tick = () => {
      if (orderingRef.current && operationsRef.current && deliveryRef.current) {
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

  // Subtle cursor lean on each pillar
  useFrame(() => {
    const mx = mouse.current.x
    const my = mouse.current.y
    ;[orderingRef, operationsRef, deliveryRef].forEach((r, i) => {
      const g = r.current
      if (!g) return
      const bias = i === 0 ? -0.08 : i === 2 ? 0.08 : 0
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, mx * 0.12 + bias, 0.05)
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -my * 0.06, 0.05)
    })
  })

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
      }

      if (prefersReduced) {
        setOpacity(operations, 1)
        setOpacity(ordering, 1)
        setOpacity(delivery, 1)
        startFloat()
        return
      }

      operations.position.y = L.operations.position[1] - 0.85
      ordering.position.y = L.ordering.position[1] - 1.0
      delivery.position.y = L.delivery.position[1] - 1.0
      setOpacity(operations, 0)
      setOpacity(ordering, 0)
      setOpacity(delivery, 0)

      const proxy = { operations: 0, ordering: 0, delivery: 0 }
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 88%',
          once: true,
        },
        onComplete: startFloat,
      })

      tl.to(
        proxy,
        { operations: 1, duration: 1.15, onUpdate: () => setOpacity(operations, proxy.operations) },
        0,
      )
      tl.to(operations.position, { y: L.operations.position[1], duration: 1.3 }, 0)
      tl.to(
        proxy,
        { ordering: 1, duration: 1, onUpdate: () => setOpacity(ordering, proxy.ordering) },
        tOrdering,
      )
      tl.to(ordering.position, { y: L.ordering.position[1], duration: 1.25 }, tOrdering)
      tl.to(
        proxy,
        { delivery: 1, duration: 1, onUpdate: () => setOpacity(delivery, proxy.delivery) },
        tDelivery,
      )
      tl.to(delivery.position, { y: L.delivery.position[1], duration: 1.25 }, tDelivery)

      const floatGate = ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          floats.current.forEach((t) => (self.isActive ? t.resume() : t.pause()))
        },
      })

      let raf = requestAnimationFrame(() => {
        ScrollTrigger.refresh()
        const st = tl.scrollTrigger
        if (st && sectionEl.getBoundingClientRect().top < window.innerHeight * 0.9) {
          tl.play(0)
        }
      })

      return () => {
        cancelAnimationFrame(raf)
        floats.current.forEach((t) => t.kill())
        floats.current = []
        floatGate.kill()
        tl.scrollTrigger?.kill()
        tl.kill()
      }
    },
    { dependencies: [sectionEl, layout, ready], revertOnUpdate: true },
  )

  return (
    <>
      <CameraRig mouse={mouse} targetPos={layout.camera} />
      <Ground />
      <OperationsPillar groupRef={operationsRef} scale={layout.operations.scale} />
      <OrderingPillar groupRef={orderingRef} scale={layout.ordering.scale} />
      <DeliveryPillar groupRef={deliveryRef} scale={layout.delivery.scale} />
    </>
  )
}

export default function PillarScene({ sectionEl, className = '' }) {
  const [width, setWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  )

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const layout = useMemo(() => getLayout(width), [width])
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
