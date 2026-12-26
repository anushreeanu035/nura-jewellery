import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import StudioEnv from './StudioEnv'

const GOLD = '#e4bb76'

/** The solitaire: a hand-thin band, a raised crown and one faceted stone. */
function Solitaire({ reduced }) {
  const group = useRef(null)

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    if (!reduced) g.rotation.y += delta * 0.36
    // gentle pointer-led tilt, damped so it never feels twitchy
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -0.16 + state.pointer.y * 0.16, 0.05)
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, state.pointer.x * 0.14, 0.05)
  })

  return (
    <group ref={group} rotation={[-0.16, 0, 0]} position={[0, -0.2, 0]}>
      {/* band */}
      <mesh castShadow>
        <torusGeometry args={[1, 0.125, 48, 180]} />
        <meshPhysicalMaterial
          color={GOLD}
          metalness={1}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.2}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* inner comfort ring */}
      <mesh>
        <torusGeometry args={[0.885, 0.085, 32, 120]} />
        <meshPhysicalMaterial color="#d6a85f" metalness={1} roughness={0.3} envMapIntensity={1.1} />
      </mesh>

      {/* setting collar */}
      <mesh position={[0, 1.16, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.27, 0.05, 24, 80]} />
        <meshPhysicalMaterial color="#ecc684" metalness={1} roughness={0.12} envMapIntensity={1.5} />
      </mesh>

      {/* the stone */}
      <mesh position={[0, 1.32, 0]} scale={[0.3, 0.36, 0.3]}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          color="#fff9ee"
          roughness={0.02}
          metalness={0}
          transmission={0.94}
          thickness={0.9}
          ior={2.2}
          clearcoat={1}
          flatShading
          envMapIntensity={1.8}
        />
      </mesh>
    </group>
  )
}

export default function RingScene({ reduced = false, active = true }) {
  return (
    <Canvas
      className="ring-canvas"
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0.05, 6.2], fov: 34 }}
      aria-hidden="true"
      frameloop={active ? 'always' : 'never'}
    >
      <Suspense fallback={null}>
        <StudioEnv />
        <ambientLight intensity={0.25} />
        <Float speed={reduced ? 0 : 1.1} floatIntensity={0.45} rotationIntensity={0.15}>
          <Solitaire reduced={reduced} />
        </Float>
      </Suspense>
    </Canvas>
  )
}
