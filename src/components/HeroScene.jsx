import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function FacetedShape({ active, pointer, reducedMotion }) {
  const group = useRef(null)
  const elapsed = useRef(0)
  const invalidate = useThree((state) => state.invalidate)

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.32, 1), [])
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry])

  useEffect(
    () => () => {
      geometry.dispose()
      edges.dispose()
    },
    [geometry, edges],
  )

  useEffect(() => {
    invalidate()
  }, [active, reducedMotion, invalidate])

  useFrame((_, delta) => {
    if (!active || reducedMotion || !group.current) return

    // Time only advances while the shape is visible, so it never jumps
    // when the user scrolls back to the hero.
    elapsed.current += Math.min(delta, 0.05)
    const time = elapsed.current
    const input = pointer.current
    const step = Math.min(delta, 0.05)

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      0.55 + time * 0.16 + input.x * 0.5,
      2.2,
      step,
    )
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -0.12 + input.y * 0.3,
      2.2,
      step,
    )
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      input.x * -0.08,
      2.2,
      step,
    )
    group.current.position.y = Math.sin(time * 0.85) * 0.09

    invalidate()
  })

  return (
    <group ref={group} rotation={[0.16, 0.55, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#2f6fea"
          emissive="#12327a"
          emissiveIntensity={0.75}
          metalness={0.2}
          roughness={0.3}
          flatShading
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#bfdbfe" transparent opacity={0.58} />
      </lineSegments>
    </group>
  )
}

export default function HeroScene({ active = true, pointer, reducedMotion = false }) {
  const fallbackPointer = useRef({ x: 0, y: 0 })
  const pointerRef = pointer ?? fallbackPointer

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      performance={{ min: 0.5 }}
      style={{ touchAction: 'pan-y' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
      }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-5, -2, 3]} intensity={1.6} color="#60a5fa" />
      <pointLight position={[0, 0, 3]} intensity={22} distance={9} color="#3b82f6" />
      <FacetedShape active={active} pointer={pointerRef} reducedMotion={reducedMotion} />
    </Canvas>
  )
}
