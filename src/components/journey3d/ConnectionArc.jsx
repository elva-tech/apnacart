import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { arcCurveSegments, arcRadialSegments } from '../../utils/perf'

/**
 * Elegant curved (non-straight) glowing link from the sphere core to a bubble.
 * Tube tessellation dials down on low-end — same thickness, same look.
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
    return new THREE.TubeGeometry(curve, arcCurveSegments, 0.01, arcRadialSegments, false)
  }, [to])

  useEffect(() => () => geometry.dispose(), [geometry])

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
