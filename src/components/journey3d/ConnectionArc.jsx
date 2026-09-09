import { useMemo } from 'react'
import * as THREE from 'three'

/**
 * Elegant curved (non-straight) glowing link from the sphere core to a bubble.
 */
export default function ConnectionArc({ to, materialRef }) {
  const geometry = useMemo(() => {
    const end = new THREE.Vector3(...to)
    const mid = end
      .clone()
      .multiplyScalar(0.55)
      .add(new THREE.Vector3(end.y * 0.18, -end.x * 0.18, end.z * 0.22))
    const curve = new THREE.CatmullRomCurve3(
      [new THREE.Vector3(0, 0, 0), mid, end],
      false,
      'centripetal',
    )
    return new THREE.TubeGeometry(curve, 28, 0.01, 6, false)
  }, [to])

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial
        ref={materialRef}
        color="#d8ecff"
        transparent
        opacity={0.16}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}
