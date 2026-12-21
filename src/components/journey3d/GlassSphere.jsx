import { SPHERE_RADIUS } from './steps'
import { glassSegments, glassTransmission } from '../../utils/perf'

/**
 * Big glass sphere — keep segments high enough to stay round;
 * cheaper via lower transmission + no clearcoat (not segment cuts).
 */
export default function GlassSphere({ groupRef, meshRef }) {
  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[SPHERE_RADIUS, glassSegments, glassSegments]} />
        <meshPhysicalMaterial
          color="#e4f0ff"
          transmission={glassTransmission}
          thickness={0.7}
          roughness={0.06}
          metalness={0.02}
          transparent
          opacity={0}
          ior={1.25}
          envMapIntensity={0.75}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
