import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function Core({ mouse }) {
  const group = useRef()
  const outer = useRef()
  const ring1 = useRef()
  const ring2 = useRef()
  const ring3 = useRef()
  const ico = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      // smooth mouse parallax
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.current.x * 0.5 + t * 0.12, 0.03)
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouse.current.y * 0.25 + Math.sin(t * 0.3) * 0.05, 0.03)
      group.current.position.y = Math.sin(t * 0.8) * 0.12
    }
    if (outer.current) outer.current.rotation.y += delta * 0.15
    if (ico.current) {
      ico.current.rotation.x += delta * 0.2
      ico.current.rotation.z += delta * 0.12
    }
    if (ring1.current) { ring1.current.rotation.x += delta * 0.4; ring1.current.rotation.y += delta * 0.2 }
    if (ring2.current) { ring2.current.rotation.y -= delta * 0.25; ring2.current.rotation.z += delta * 0.15 }
    if (ring3.current) { ring3.current.rotation.x -= delta * 0.18; ring3.current.rotation.z -= delta * 0.22 }
  })

  const knotGeo = useMemo(() => new THREE.TorusKnotGeometry(0.72, 0.22, 220, 32), [])

  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        {/* Central metallic knot */}
        <mesh geometry={knotGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#8a9099"
            metalness={1}
            roughness={0.18}
            envMapIntensity={1.2}
          />
        </mesh>

        {/* Inner glowing core */}
        <mesh>
          <sphereGeometry args={[0.55, 64, 64]} />
          <MeshDistortMaterial
            color="#10B981"
            emissive="#10B981"
            emissiveIntensity={0.6}
            roughness={0.1}
            metalness={0.8}
            distort={0.25}
            speed={2}
            transparent
            opacity={0.25}
          />
        </mesh>

        {/* Wireframe icosahedron shell */}
        <mesh ref={ico}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshBasicMaterial color="#10B981" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Outer wireframe sphere */}
        <mesh ref={outer}>
          <sphereGeometry args={[1.9, 24, 24]} />
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.05} />
        </mesh>

        {/* Orbiting rings */}
        <mesh ref={ring1} rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[2.2, 0.008, 16, 120]} />
          <meshBasicMaterial color="#10B981" transparent opacity={0.7} />
        </mesh>
        <mesh ref={ring2} rotation={[Math.PI / 5, Math.PI / 4, 0]}>
          <torusGeometry args={[2.55, 0.006, 16, 120]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
        </mesh>
        <mesh ref={ring3} rotation={[Math.PI / 1.8, Math.PI / 6, 0.3]}>
          <torusGeometry args={[1.85, 0.005, 16, 120]} />
          <meshBasicMaterial color="#34D399" transparent opacity={0.35} />
        </mesh>

        {/* Accent nodes on a ring */}
        <OrbitNodes />
      </Float>

      <Sparkles count={90} scale={6} size={2} speed={0.35} color="#10B981" opacity={0.6} />
      <Sparkles count={40} scale={8} size={1.2} speed={0.2} color="#ffffff" opacity={0.25} />
    </group>
  )
}

function OrbitNodes() {
  const ref = useRef()
  const count = 60
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      const r = 2.2
      arr[i * 3] = Math.cos(a) * r
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.15
      arr[i * 3 + 2] = Math.sin(a) * r
    }
    return arr
  }, [])
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.y += delta * 0.25 })
  return (
    <points ref={ref} rotation={[Math.PI / 2.4, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#10B981" size={0.035} transparent opacity={0.9} sizeAttenuation />
    </points>
  )
}

function CameraRig({ mouse }) {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mouse.current.x * 0.6, 0.02)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, mouse.current.y * 0.4, 0.02)
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroCanvas() {
  const mouse = useRef({ x: 0, y: 0 })

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
    mouse.current = { x, y }
  }
  const onLeave = () => { mouse.current = { x: 0, y: 0 } }

  return (
    <div className="w-full h-full min-h-[340px]" onMouseMove={onMove} onMouseLeave={onLeave}>
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-5, -2, 3]} intensity={0.8} color="#10B981" />
        <pointLight position={[0, 0, 2]} intensity={2} color="#10B981" distance={10} />
        <pointLight position={[3, 2, 4]} intensity={1.2} color="#a7f3d0" distance={12} />
        <Core mouse={mouse} />
        <CameraRig mouse={mouse} />
      </Canvas>
    </div>
  )
}
