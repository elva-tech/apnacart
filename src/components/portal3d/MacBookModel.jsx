import { useMemo } from 'react'
import { Text, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import macUrl from '../../assets/models/macbook.glb?url'

const FONT_MEDIUM = '/fonts/inter-latin-500.woff'

/**
 * Textured MacBook GLB — closed → opens on scroll (same UX as old procedural lid).
 *
 * Lid: rotation.x lerps LID_CLOSED_ANGLE → LID_OPEN_ANGLE.
 * Closed sits past π/2 (folded onto the base); open settles at π/2
 * so the screen lifts from the front toward the camera — not from behind.
 */
export const LID_CLOSED_ANGLE = Math.PI 
export const LID_OPEN_ANGLE = Math.PI / 2 + 0.1

/** GLB is ~31 units wide; normalize to ~3 units. */
const MODEL_SCALE = 0.1

function meshList(node) {
  if (!node) return []
  if (node.isMesh) return [node]
  const out = []
  node.traverse((c) => {
    if (c.isMesh) out.push(c)
  })
  return out
}

export default function MacBookModel({
  groupRef,
  lidRef,
  screenMatRef,
  glowMatRef,
  bootTextRef,
  scale = 1,
}) {
  const { scene } = useGLTF(macUrl, true)

  const parts = useMemo(() => {
    const root = scene.clone(true)
    root.traverse((obj) => {
      if (!obj.isMesh) return
      obj.castShadow = false
      obj.receiveShadow = false
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      mats.forEach((m) => {
        if (!m) return
        // Drop expensive maps — aluminium still reads fine with lit color only
        if (m.normalMap) {
          m.normalMap.dispose?.()
          m.normalMap = null
        }
        if (m.roughnessMap) {
          m.roughnessMap.dispose?.()
          m.roughnessMap = null
        }
        if (m.metalnessMap) {
          m.metalnessMap.dispose?.()
          m.metalnessMap = null
        }
        if (m.aoMap) {
          m.aoMap.dispose?.()
          m.aoMap = null
        }
        m.envMapIntensity = 0.5
        m.needsUpdate = true
      })
    })

    const screen = root.getObjectByName('screen')
    const back = root.getObjectByName('back')
    const matte = root.getObjectByName('matte')
    const body = root.getObjectByName('body')

    return {
      screenPos: screen ? [screen.position.x, screen.position.y, screen.position.z] : [0, -0.413, -11.346],
      lidMeshes: meshList(back),
      matte,
      bodyMeshes: meshList(body),
    }
  }, [scene])

  return (
    <group ref={groupRef} scale={scale * MODEL_SCALE} dispose={null}>
      <group ref={lidRef} position={parts.screenPos} rotation={[LID_CLOSED_ANGLE, 0, 0]}>
        {parts.lidMeshes.map((mesh) => (
          <mesh key={mesh.uuid} geometry={mesh.geometry} material={mesh.material} />
        ))}

        {parts.matte ? (
          <mesh geometry={parts.matte.geometry} material={parts.matte.material} />
        ) : null}

        {parts.matte ? (
          <mesh geometry={parts.matte.geometry} position={[0, -0.012, 0]}>
            <meshBasicMaterial ref={screenMatRef} color="#000000" toneMapped={false} />
          </mesh>
        ) : null}

        {parts.matte ? (
          <mesh geometry={parts.matte.geometry} position={[0, -0.02, 0]}>
            <meshBasicMaterial
              ref={glowMatRef}
              color="#c9dcff"
              transparent
              opacity={0}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        ) : null}

        <Text
          ref={bootTextRef}
          font={FONT_MEDIUM}
          fontSize={1.9}
          letterSpacing={0.08}
          color="#0d1118"
          anchorX="center"
          anchorY="middle"
          position={[0, -0.04, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fillOpacity={0}
          frustumCulled
        >
          ApnaCart
        </Text>
      </group>

      {parts.bodyMeshes.map((mesh) => (
        <mesh key={mesh.uuid} geometry={mesh.geometry} material={mesh.material} />
      ))}
    </group>
  )
}
