import { useMemo, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/** Normalized pillar height so layout scales stay meaningful across assets. */
const TARGET_HEIGHT = 2.85

/** Warm copper bias — matches the original GLB’s reddish metal flavor. */
const WARM_METAL = new THREE.Color('#c4785a')

/**
 * Collect materials once so fade tweens don't traverse the tree every tick.
 */
function cacheFadeMaterials(root) {
  const mats = []
  root.traverse((child) => {
    if (!child.isMesh || !child.material) return
    const list = Array.isArray(child.material) ? child.material : [child.material]
    list.forEach((m) => {
      if (m && !mats.includes(m)) mats.push(m)
    })
  })
  root.userData.fadeMats = mats
}

/**
 * Sci-fi pillar GLB — clones scene + materials so three instances can share
 * one URL with independent opacity fades. Keeps original neon + reddish metal.
 */
export default function PillarModel({
  modelUrl,
  groupRef,
  glow = false,
  glowColor = '#ff6b52',
  ...props
}) {
  const { scene } = useGLTF(modelUrl)
  const localRef = useRef(null)
  const ref = groupRef || localRef

  const root = useMemo(() => {
    const cloned = scene.clone(true)
    const matCache = new Map()

    cloned.traverse((child) => {
      if (!child.isMesh || !child.material) return
      // Geometry stays shared via Object3D.clone; only materials are unique.
      child.frustumCulled = true
      const mats = Array.isArray(child.material) ? child.material : [child.material]
      const next = mats.map((src) => {
        let mat = matCache.get(src)
        if (mat) return mat
        mat = src.clone()
        matCache.set(src, mat)

        const name = (src.name || '').toLowerCase()
        const isNeon = name.includes('neon') || name.includes('blue') || name.includes('emiss')
        if (isNeon) {
          // Keep baked cyan neon; only punch emissive for cinematic bloom-feel
          mat.emissiveIntensity = Math.max(mat.emissiveIntensity || 1, 2.6)
          mat.toneMapped = false
          mat.roughness = Math.min(mat.roughness ?? 0.6, 0.32)
        } else {
          // Bring back the reddish/copper flavor of the original metal maps
          if (mat.color) mat.color.lerp(WARM_METAL, 0.28)
          mat.metalness = Math.min(1, (mat.metalness ?? 0.85) + 0.05)
          mat.roughness = Math.max(0.28, Math.min(0.72, (mat.roughness ?? 1) * 0.62))
          mat.envMapIntensity = 1.05
        }
        return mat
      })
      child.material = Array.isArray(child.material) ? next : next[0]
    })

    cloned.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(cloned)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)
    const s = TARGET_HEIGHT / Math.max(size.y, 0.001)
    cloned.scale.setScalar(s)
    cloned.position.set(-center.x * s, -box.min.y * s, -center.z * s)

    cacheFadeMaterials(cloned)
    return cloned
  }, [scene])

  return (
    <group ref={ref} {...props}>
      <primitive object={root} />
      {glow && (
        <pointLight
          color={glowColor}
          intensity={1.15}
          distance={5.5}
          decay={2}
          position={[0, 1.55, 0.55]}
        />
      )}
    </group>
  )
}
