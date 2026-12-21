import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import * as THREE from 'three'
import { gsap, ScrollTrigger, useGSAP } from '../gsapConfig'
import useVisibleFrameloop from '../../hooks/useVisibleFrameloop'
import { canvasDpr, useHdrEnv, canvasGl, layoutBucket } from '../../utils/perf'
import { STEPS, getSceneLayout } from './steps'
import GlassSphere from './GlassSphere'
import StepBubble from './StepBubble'
import ConnectionArc from './ConnectionArc'

function CameraRig({ mouse, target, focus, sectionEl }) {
  const { camera } = useThree()
  const base = useRef(new THREE.Vector3(...target))
  const drift = useRef({ x: 0, y: 0 })
  const driftTl = useRef(null)

  useEffect(() => {
    base.current.set(target[0], target[1], target[2])
  }, [target])

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } })
    tl.to(drift.current, { x: 0.22, y: 0.12, duration: 9 })
    driftTl.current = tl

    const onVis = () => {
      if (document.hidden) tl.pause()
      else tl.resume()
    }
    document.addEventListener('visibilitychange', onVis)

    let gate
    if (sectionEl) {
      gate = ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          if (document.hidden) return
          self.isActive ? tl.resume() : tl.pause()
        },
      })
      if (!gate.isActive) tl.pause()
    }

    return () => {
      document.removeEventListener('visibilitychange', onVis)
      gate?.kill()
      tl.kill()
      driftTl.current = null
    }
  }, [sectionEl])

  useFrame(() => {
    if (focus) {
      camera.position.lerp(focus.position, 0.09)
      camera.lookAt(focus.lookAt)
      return
    }

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      base.current.x + drift.current.x + mouse.current.x * 0.16,
      0.035,
    )
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      base.current.y + drift.current.y + mouse.current.y * 0.09,
      0.035,
    )
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, base.current.z, 0.035)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function JourneyWorld({ sectionEl, layout, selectedIndex, onSelectBubble, onIntroDone }) {
  const sphereGroupRef = useRef(null)
  const sphereMeshRef = useRef(null)
  const bubbleGroups = useRef([])
  const bubbleBodies = useRef([])
  const bubbleRings = useRef([])
  const bubbleLabels = useRef([])
  const arcMats = useRef([])
  const played = useRef(false)
  const ambientTweens = useRef([])
  const focusTweens = useRef([])
  const focusLightRef = useRef(null)

  const activateStep = (index) => {
    bubbleGroups.current.forEach((group, i) => {
      if (!group) return
      const isActive = i === index
      gsap.to(group.scale, {
        x: isActive ? 1.18 : 1,
        y: isActive ? 1.18 : 1,
        z: isActive ? 1.18 : 1,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })

    bubbleRings.current.forEach((ring, i) => {
      if (!ring?.material) return
      const isActive = i === index
      gsap.to(ring.material, {
        opacity: isActive ? 0.8 : 0.28,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })

    arcMats.current.forEach((mat, i) => {
      if (!mat) return
      const isActive = i === index
      gsap.to(mat, {
        opacity: isActive ? 0.5 : 0.13,
        duration: 0.85,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })
  }

  const startAmbient = () => {
    ambientTweens.current.forEach((t) => t.kill())
    ambientTweens.current = []

    if (sphereGroupRef.current) {
      ambientTweens.current.push(
        gsap.to(sphereGroupRef.current.rotation, {
          y: `+=${Math.PI * 2}`,
          duration: 90,
          repeat: -1,
          ease: 'none',
        }),
      )
    }

    STEPS.forEach((_, i) => {
      const group = bubbleGroups.current[i]
      if (!group) return
      ambientTweens.current.push(
        gsap.to(group.position, {
          x: `+=${0.07 + i * 0.01}`,
          y: `+=${0.09 + i * 0.012}`,
          duration: 3.2 + i * 0.4,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
          delay: i * 0.2,
        }),
      )
    })

    arcMats.current.forEach((mat, i) => {
      if (!mat) return
      ambientTweens.current.push(
        gsap.to(mat, {
          opacity: i === STEPS.length - 1 ? 0.45 : 0.18,
          duration: 2.6 + i * 0.25,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
          delay: i * 0.3,
        }),
      )
    })

    onIntroDone?.()
  }

  useGSAP(
    () => {
      if (!sectionEl || !sphereMeshRef.current) return

      const sphereMat = sphereMeshRef.current.material
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      gsap.set(sphereMat, { opacity: 0 })
      if (sphereGroupRef.current) {
        gsap.set(sphereGroupRef.current.scale, { x: 0.86, y: 0.86, z: 0.86 })
      }
      bubbleGroups.current.forEach((g) => g && gsap.set(g.scale, { x: 0.6, y: 0.6, z: 0.6 }))
      arcMats.current.forEach((m) => m && gsap.set(m, { opacity: 0 }))

      if (prefersReduced) {
        gsap.set(sphereMat, { opacity: 0.22 })
        if (sphereGroupRef.current) gsap.set(sphereGroupRef.current.scale, { x: 1, y: 1, z: 1 })
        bubbleGroups.current.forEach((g) => g && gsap.set(g.scale, { x: 1, y: 1, z: 1 }))
        activateStep(STEPS.length - 1)
        onIntroDone?.()
        return
      }

      const tl = gsap.timeline({ paused: true })

      tl.to(sphereMat, { opacity: 0.22, duration: 1.7, ease: 'power2.out' })
        .to(
          sphereGroupRef.current?.scale,
          { x: 1, y: 1, z: 1, duration: 1.5, ease: 'power3.out' },
          0,
        )

      STEPS.forEach((_, i) => {
        tl.call(() => activateStep(i), null, i === 0 ? '+=0.5' : '+=1')
      })

      tl.call(() => startAmbient())

      const playOnce = () => {
        if (played.current) return
        played.current = true
        tl.play(0)
      }

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 55%',
        once: true,
        onEnter: playOnce,
      })

      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          ambientTweens.current.forEach((t) => (self.isActive ? t.resume() : t.pause()))
        },
      })

      return () => {
        tl.kill()
        ambientTweens.current.forEach((t) => t.kill())
      }
    },
    { dependencies: [sectionEl] },
  )

  // Focus/dim reaction when a bubble is selected — independent of the
  // one-time entrance timeline so it can be toggled any time after.
  useEffect(() => {
    focusTweens.current.forEach((t) => t.kill())
    focusTweens.current = []

    const sphereMat = sphereMeshRef.current?.material

    STEPS.forEach((_, i) => {
      const group = bubbleGroups.current[i]
      const ring = bubbleRings.current[i]
      if (!group) return
      const isSelected = i === selectedIndex
      const isDimmed = selectedIndex >= 0 && !isSelected

      focusTweens.current.push(
        gsap.to(group.scale, {
          x: isSelected ? 1.5 : isDimmed ? 0.72 : 1,
          y: isSelected ? 1.5 : isDimmed ? 0.72 : 1,
          z: isSelected ? 1.5 : isDimmed ? 0.72 : 1,
          duration: 0.7,
          ease: 'power2.out',
          overwrite: 'auto',
        }),
      )

      if (ring?.material) {
        focusTweens.current.push(
          gsap.to(ring.material, {
            opacity: isSelected ? 0.95 : isDimmed ? 0.13 : 0.28,
            duration: 0.7,
            ease: 'power2.out',
            overwrite: 'auto',
          }),
        )
      }

      // The zoomed-in bubble's own 3D label would sit right on top of the
      // detail panel text — hide it so the two don't overlap/duplicate.
      const label = bubbleLabels.current[i]
      if (label) label.visible = !isSelected
    })

    arcMats.current.forEach((mat) => {
      if (!mat) return
      focusTweens.current.push(
        gsap.to(mat, {
          opacity: selectedIndex >= 0 ? 0.09 : 0.16,
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto',
        }),
      )
    })

    if (sphereMat) {
      focusTweens.current.push(
        gsap.to(sphereMat, {
          opacity: selectedIndex >= 0 ? 0.15 : 0.22,
          duration: 0.7,
          ease: 'power2.out',
          overwrite: 'auto',
        }),
      )
    }

    if (focusLightRef.current) {
      const light = focusLightRef.current
      if (selectedIndex >= 0) {
        light.position.set(...STEPS[selectedIndex].position)
      }
      focusTweens.current.push(
        gsap.to(light, {
          intensity: selectedIndex >= 0 ? 2.2 : 0,
          duration: 0.8,
          ease: 'power2.out',
          overwrite: 'auto',
        }),
      )
    }

    return () => focusTweens.current.forEach((t) => t.kill())
  }, [selectedIndex])

  return (
    <group scale={layout.scale}>
      <pointLight ref={focusLightRef} intensity={0} distance={2.6} decay={2} color="#cfe4ff" />
      <GlassSphere groupRef={sphereGroupRef} meshRef={sphereMeshRef} />

      {STEPS.map((step, i) => (
        <ConnectionArc
          key={`arc-${step.id}`}
          to={step.position}
          materialRef={(el) => {
            arcMats.current[i] = el
          }}
        />
      ))}

      {STEPS.map((step, i) => (
        <StepBubble
          key={step.id}
          step={step}
          groupRef={(el) => {
            bubbleGroups.current[i] = el
          }}
          bodyRef={(el) => {
            bubbleBodies.current[i] = el
          }}
          ringRef={(el) => {
            bubbleRings.current[i] = el
          }}
          labelRef={(el) => {
            bubbleLabels.current[i] = el
          }}
          onSelect={() => onSelectBubble(i)}
        />
      ))}
    </group>
  )
}

function SceneContent({ sectionEl, layout, selectedIndex, onSelectBubble, onIntroDone }) {
  const mouse = useRef({ x: 0, y: 0 })

  const focus = useMemo(() => {
    if (selectedIndex < 0) return null
    const step = STEPS[selectedIndex]
    const bubbleWorld = new THREE.Vector3(...step.position).multiplyScalar(layout.scale)
    const baseCam = new THREE.Vector3(...layout.camera)
    const toCam = baseCam.clone().sub(bubbleWorld)
    if (toCam.lengthSq() < 0.0001) toCam.set(0, 0, 1)
    toCam.normalize().multiplyScalar(1.3)
    return { position: bubbleWorld.clone().add(toCam), lookAt: bubbleWorld }
  }, [selectedIndex, layout])

  useEffect(() => {
    if (!sectionEl) return
    const onMove = (e) => {
      const r = sectionEl.getBoundingClientRect()
      mouse.current.x = ((e.clientX - r.left) / r.width - 0.5) * 2
      mouse.current.y = -((e.clientY - r.top) / r.height - 0.5) * 2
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

  return (
    <>
      <CameraRig mouse={mouse} target={layout.camera} focus={focus} sectionEl={sectionEl} />
      {sectionEl && (
        <JourneyWorld
          sectionEl={sectionEl}
          layout={layout}
          selectedIndex={selectedIndex}
          onSelectBubble={onSelectBubble}
          onIntroDone={onIntroDone}
        />
      )}
    </>
  )
}

function StepDetailOverlay({ step }) {
  const panelRef = useRef(null)
  const hintRef = useRef(null)
  const [displayStep, setDisplayStep] = useState(null)

  useGSAP(
    () => {
      if (!panelRef.current || !hintRef.current) return
      if (step) {
        setDisplayStep(step)
        gsap.to(hintRef.current, { autoAlpha: 0, duration: 0.3, overwrite: 'auto' })
        gsap.fromTo(
          panelRef.current,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' },
        )
      } else {
        gsap.to(panelRef.current, {
          autoAlpha: 0,
          y: 10,
          duration: 0.35,
          ease: 'power2.in',
          overwrite: 'auto',
          onComplete: () => setDisplayStep(null),
        })
        gsap.to(hintRef.current, { autoAlpha: 1, duration: 0.5, delay: 0.15, overwrite: 'auto' })
      }
    },
    { dependencies: [step] },
  )

  return (
    <>
      <div
        ref={hintRef}
        className="pointer-events-none absolute inset-x-0 bottom-[4%] z-10 text-center opacity-0 sm:bottom-[6%]"
      >
        <p className="font-sans text-[0.75rem] uppercase tracking-[0.25em] text-[#aab2bf] sm:text-[0.8rem]">
          Click a bubble to explore each step
        </p>
      </div>

      <div
        ref={panelRef}
        className="pointer-events-none absolute inset-x-0 bottom-[4%] z-10 mx-auto max-w-[24rem] px-6 text-center opacity-0 sm:bottom-[6%]"
      >
        {displayStep && (
          <>
            <p className="mb-1.5 font-sans text-[0.65rem] font-medium uppercase tracking-[0.25em] text-[#7c8798]">
              Step {displayStep.number}
            </p>
            <h3 className="mb-2 font-sans text-[clamp(1.25rem,2.4vw,1.7rem)] font-light tracking-[-0.02em] text-[#f8f8f8]">
              {displayStep.title}
            </h3>
            <p className="font-sans text-[0.9rem] leading-relaxed text-[#b8bdc7]">
              {displayStep.description}
            </p>
            <p className="mt-3 font-sans text-[0.72rem] uppercase tracking-[0.2em] text-[#9aa2ae]">
              Tap anywhere to go back
            </p>
          </>
        )}
      </div>
    </>
  )
}

export default function JourneyScene({ sectionEl, className = '' }) {
  const [bucket, setBucket] = useState(() =>
    layoutBucket(typeof window !== 'undefined' ? window.innerWidth : 1280),
  )
  const [selectedIndex, setSelectedIndex] = useState(-1)

  useEffect(() => {
    const onResize = () => {
      const next = layoutBucket(window.innerWidth)
      setBucket((prev) => (prev === next ? prev : next))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // "Click anywhere on the page" to return — not just inside the canvas.
  useEffect(() => {
    if (selectedIndex < 0) return
    const onDocClick = () => setSelectedIndex(-1)
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [selectedIndex])

  const layout = useMemo(() => {
    const width =
      bucket === 'mobile' ? 480 : bucket === 'tablet' ? 900 : bucket === 'laptop' ? 1200 : 1440
    return getSceneLayout(width)
  }, [bucket])
  const [wrapRef, frameloop] = useVisibleFrameloop()
  const [envReady, setEnvReady] = useState(false)
  const selectedStep = selectedIndex >= 0 ? STEPS[selectedIndex] : null

  useEffect(() => {
    if (frameloop === 'always' && useHdrEnv) setEnvReady(true)
  }, [frameloop])

  const handleSelectBubble = (index) => {
    setSelectedIndex((current) => (current === index ? -1 : index))
  }

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <Canvas
        frameloop={frameloop}
        dpr={canvasDpr}
        gl={canvasGl}
        shadows={false}
        camera={{ position: layout.camera, fov: layout.fov, near: 0.1, far: 45 }}
        onPointerMissed={() => setSelectedIndex(-1)}
      >
        <fog attach="fog" args={['#050505', 10, 22]} />

        <ambientLight intensity={0.26} />
        <directionalLight position={[5, 8, 6]} intensity={0.95} color="#f8f8f8" />
        <directionalLight position={[-5, 3, -4]} intensity={0.2} color="#b8d4ee" />
        <pointLight position={[0, 2, 4]} intensity={0.5} color="#ffffff" />

        <Suspense fallback={null}>
          <SceneContent
            sectionEl={sectionEl}
            layout={layout}
            selectedIndex={selectedIndex}
            onSelectBubble={handleSelectBubble}
          />
          {envReady && (
            <Environment preset="city" environmentIntensity={0.3} resolution={32} />
          )}
        </Suspense>
      </Canvas>

      <StepDetailOverlay step={selectedStep} />
    </div>
  )
}
