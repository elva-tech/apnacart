import { Billboard, Text } from '@react-three/drei'
import * as THREE from 'three'
import { isLowEnd } from '../../utils/perf'

const FONT_REGULAR = '/fonts/inter-latin-400.woff'
const FONT_MEDIUM = '/fonts/inter-latin-500.woff'

// Shared across all 4 bubbles — one GPU allocation each (was ×4).
const SPHERE_SEGS = isLowEnd ? 16 : 28
const bodyGeometry = new THREE.SphereGeometry(0.4, SPHERE_SEGS, SPHERE_SEGS)
const ringGeometry = new THREE.TorusGeometry(
  0.46,
  0.035,
  isLowEnd ? 8 : 10,
  isLowEnd ? 24 : 40,
)

/**
 * Small procedural glass bubble — clearcoat only (no transmission).
 * Geometry is module-shared to avoid duplicating buffers per step.
 */
export default function StepBubble({ step, groupRef, ringRef, bodyRef, labelRef, onSelect }) {
  const handleClick = (e) => {
    e.stopPropagation()
    e.nativeEvent?.stopPropagation()
    onSelect?.()
  }

  const handleOver = (e) => {
    e.stopPropagation()
    document.body.style.cursor = 'pointer'
  }

  const handleOut = (e) => {
    e.stopPropagation()
    document.body.style.cursor = 'auto'
  }

  return (
    <group
      ref={groupRef}
      position={step.position}
      onClick={handleClick}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
    >
      <mesh ref={bodyRef} geometry={bodyGeometry}>
        <meshPhysicalMaterial
          color="#f2f6fb"
          transmission={0}
          roughness={0.15}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.16}
          envMapIntensity={0.9}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh ref={ringRef} geometry={ringGeometry} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#f4f8ff" transparent opacity={0.3} depthWrite={false} />
      </mesh>

      <Billboard follow ref={labelRef}>
        <Text
          font={FONT_MEDIUM}
          fontSize={0.155}
          color="#fafafa"
          anchorX="center"
          anchorY="middle"
          position={[0, 0.08, 0.42]}
          letterSpacing={0.01}
        >
          {step.number}
        </Text>
        <Text
          font={FONT_REGULAR}
          fontSize={0.095}
          letterSpacing={0.02}
          color="#aab0ba"
          anchorX="center"
          anchorY="middle"
          position={[0, -0.14, 0.42]}
          maxWidth={1.2}
        >
          {step.title.toUpperCase()}
        </Text>
      </Billboard>
    </group>
  )
}
