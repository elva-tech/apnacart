import { useMemo } from 'react'
import * as THREE from 'three'
import { SPHERE_RADIUS } from './steps'
import { glassSegments, glassTransmission } from '../../utils/perf'

/**
 * Large procedural glass sphere — no GLB.
 * Transmission/segments dial down on low-end via perf.js (still glassy).
 */
export default function GlassSphere({ groupRef, meshRef }) {
  const geometry = useMemo(
    () => new THREE.SphereGeometry(SPHERE_RADIUS, glassSegments, glassSegments),
    [],
  )

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhysicalMaterial
          color="#e4f0ff"
          transmission={glassTransmission}
          thickness={0.9}
          roughness={0.04}
          metalness={0.02}
          clearcoat={1}
          clearcoatRoughness={0.06}
          transparent
          opacity={0}
          ior={1.3}
          envMapIntensity={1}
          attenuationColor="#b0d0ec"
          attenuationDistance={3.2}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}
