import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import StudioEnv from './StudioEnv'

/** A faceted stone in a hand-forged halo — the piece the visitor can turn. */
function CrownStone({ reduced }) {
  const halo = useRef(null)

  useFrame((_, delta) => {
    if (!halo.current || reduced) return
    halo.current.rotation.z += delta * 0.08
  })

  return (
    <group rotation={[0.35, -0.35, 0]}>
      {/* stone */}
      <mesh scale={[0.82, 1, 0.82]}>
        <octahedronGeometry args={[0.88, 0]} />
        <meshPhysicalMaterial
          color="#0f5b45"
          roughness={0.03}
          metalness={0}
          transmission={0.9}
          thickness={1.4}
          ior={1.62}
          clearcoat={1}
          flatShading
          envMapIntensity={1.6}
        />
      </mesh>

      {/* gold girdle */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.86, 0.055, 32, 120]} />
        <meshPhysicalMaterial color="#e4bb76" metalness={1} roughness={0.16} envMapIntensity={1.5} />
      </mesh>

      {/* halo */}
      <mesh ref={halo} rotation={[Math.PI / 2.1, 0.25, 0]}>
        <torusGeometry args={[1.26, 0.012, 16, 160]} />
        <meshPhysicalMaterial color="#d9b06a" metalness={1} roughness={0.25} />
      </mesh>

      {/* four claws, sitting on the girdle */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2 + Math.PI / 4
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.52, Math.sin(angle) * 0.52, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.045, 0.05, 0.42, 10]} />
            <meshPhysicalMaterial color="#e9c27e" metalness={1} roughness={0.2} />
          </mesh>
        )
      })}
    </group>
  )
}

export default function GemScene({ reduced = false, active = true }) {
  return (
    <Canvas
      className="gem-canvas"
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0.2, 5.9], fov: 34 }}
      aria-hidden="true"
      frameloop={active ? 'always' : 'never'}
    >
      <Suspense fallback={null}>
        <StudioEnv intensity={0.85} />
        <ambientLight intensity={0.3} />
        <spotLight position={[4, 6, 6]} intensity={40} color="#ffe6bd" angle={0.5} penumbra={1} />
        <CrownStone reduced={reduced} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reduced}
          autoRotateSpeed={0.8}
          minPolarAngle={Math.PI / 2.8}
          maxPolarAngle={Math.PI / 1.7}
          dampingFactor={0.08}
          enableDamping
          target={[0, 0.1, 0]}
        />
      </Suspense>
    </Canvas>
  )
}
