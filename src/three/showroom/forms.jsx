import { createContext, useContext, useMemo } from 'react'
import { RoundedBox, MeshRefractionMaterial } from '@react-three/drei'
import * as THREE from 'three'

/* ────────────────────────────────────────────────────────────────
 * Materials
 * ──────────────────────────────────────────────────────────────── */
export function Gold(props) {
  return (
    <meshPhysicalMaterial
      color="#e6ba72"
      metalness={1}
      roughness={0.16}
      clearcoat={1}
      clearcoatRoughness={0.14}
      envMapIntensity={1.25}
      {...props}
    />
  )
}

export function GoldDeep(props) {
  return (
    <meshPhysicalMaterial
      color="#cf9a4b"
      metalness={1}
      roughness={0.28}
      clearcoat={0.8}
      clearcoatRoughness={0.3}
      envMapIntensity={1.1}
      {...props}
    />
  )
}

export function GoldHammered(props) {
  return (
    <meshPhysicalMaterial
      color="#d8a960"
      metalness={1}
      roughness={0.42}
      clearcoat={0.5}
      clearcoatRoughness={0.5}
      envMapIntensity={1.05}
      {...props}
    />
  )
}

/** fine grain used as a bump map, so the forms read as velvet rather than plastic */
function makeGrain(size = 128) {
  const data = new Uint8Array(size * size)
  let seed = 1234567
  const rnd = () => {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return ((seed >>> 0) % 1000) / 1000
  }
  for (let i = 0; i < data.length; i++) data[i] = 90 + rnd() * 110
  const tex = new THREE.DataTexture(data, size, size, THREE.RedFormat)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(26, 26)
  tex.magFilter = THREE.LinearFilter
  tex.minFilter = THREE.LinearMipmapLinearFilter
  tex.needsUpdate = true
  return tex
}
const GRAIN = makeGrain()

export function Ivory(props) {
  return (
    <meshPhysicalMaterial
      color="#d8c8b2"
      roughness={0.86}
      metalness={0}
      sheen={1}
      sheenColor="#fff0db"
      sheenRoughness={0.55}
      clearcoat={0.06}
      clearcoatRoughness={0.85}
      bumpMap={GRAIN}
      bumpScale={0.07}
      envMapIntensity={0.65}
      {...props}
    />
  )
}

/** slightly darker plaster, for the recessed parts of the forms */
export function IvoryShade(props) {
  return <Ivory color="#b9a892" {...props} />
}

export const EnvContext = createContext(null)

/**
 * Diamonds use a physical transmission material with chromatic dispersion.
 * (drei's MeshRefractionMaterial is incompatible with the bundled three
 * version — its shader include was removed — so the physical path is used.)
 */
export function Diamond(props) {
  return (
    <meshPhysicalMaterial
      color="#ffffff"
      roughness={0.01}
      metalness={0}
      transmission={0.92}
      thickness={0.32}
      ior={2.42}
      dispersion={3}
      specularIntensity={1}
      clearcoat={1}
      clearcoatRoughness={0}
      envMapIntensity={2.0}
      flatShading
      {...props}
    />
  )
}

export function Platinum(props) {
  return (
    <meshPhysicalMaterial
      color="#dcd8cf"
      metalness={1}
      roughness={0.2}
      clearcoat={1}
      clearcoatRoughness={0.12}
      envMapIntensity={1.3}
      {...props}
    />
  )
}

/** a round brilliant cut, unit girdle radius 0.5, table up (+Y) */
export function useBrilliantGeometry() {
  return useMemo(() => {
    const pts = [
      [0, -0.62],
      [0.26, -0.3],
      [0.5, -0.03],
      [0.5, 0.02],
      [0.36, 0.17],
      [0.27, 0.23],
      [0, 0.235],
    ].map(([r, y]) => new THREE.Vector2(r, y))
    const geo = new THREE.LatheGeometry(pts, 16)
    geo.computeVertexNormals()
    return geo
  }, [])
}

export function Ruby(props) {
  return (
    <meshPhysicalMaterial
      color="#9d0f2a"
      roughness={0.05}
      metalness={0}
      transmission={0.7}
      thickness={0.5}
      ior={1.77}
      clearcoat={1}
      envMapIntensity={1.5}
      flatShading
      {...props}
    />
  )
}

export function Emerald(props) {
  return (
    <meshPhysicalMaterial
      color="#0f5b45"
      roughness={0.04}
      metalness={0}
      transmission={0.82}
      thickness={0.7}
      ior={1.62}
      clearcoat={1}
      envMapIntensity={1.5}
      flatShading
      {...props}
    />
  )
}

export function Sapphire(props) {
  return (
    <meshPhysicalMaterial
      color="#1e4f9c"
      roughness={0.04}
      metalness={0}
      transmission={0.78}
      thickness={0.6}
      ior={1.77}
      clearcoat={1}
      envMapIntensity={1.5}
      flatShading
      {...props}
    />
  )
}

export function Aquamarine(props) {
  return (
    <meshPhysicalMaterial
      color="#87c5d6"
      roughness={0.04}
      metalness={0}
      transmission={0.85}
      thickness={0.5}
      ior={1.57}
      clearcoat={1}
      envMapIntensity={1.5}
      flatShading
      {...props}
    />
  )
}

export function Tourmaline(props) {
  return (
    <meshPhysicalMaterial
      color="#3f7d4c"
      roughness={0.05}
      metalness={0}
      transmission={0.78}
      thickness={0.4}
      ior={1.62}
      clearcoat={1}
      envMapIntensity={1.4}
      flatShading
      {...props}
    />
  )
}

/* ────────────────────────────────────────────────────────────────
 * Geometry helpers
 * ──────────────────────────────────────────────────────────────── */

/** Catmull-Rom through [radius, y] pairs, so lathe profiles come out smooth. */
export function smoothProfile(points, perSpan = 8) {
  const out = []
  const n = points.length
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(n - 1, i + 2)]
    for (let s = 0; s < perSpan; s++) {
      const t = s / perSpan
      const t2 = t * t
      const t3 = t2 * t
      const cr = (a, b, c, d) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      out.push([Math.max(0, cr(p0[0], p1[0], p2[0], p3[0])), cr(p0[1], p1[1], p2[1], p3[1])])
    }
  }
  out.push(points[n - 1])
  return out
}

export function latheGeometry(profile, segments = 96) {
  return new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0001), y)),
    segments,
  )
}

/* ────────────────────────────────────────────────────────────────
 * 1 · Hand form — a ring sits on the ring finger
 * ──────────────────────────────────────────────────────────────── */
function Finger({ x, r, total, tilt = 0, bend = -0.24, baseY = -0.52 }) {
  const L1 = total * 0.56
  const L2 = total * 0.44

  const proximal = useMemo(
    () =>
      latheGeometry(
        [
          [0, 0],
          [r * 1.02, 0],
          [r, L1 * 0.35],
          [r * 0.97, L1 * 0.8],
          [r * 0.9, L1 * 0.95],
          [r * 0.62, L1],
          [0, L1],
        ],
        26,
      ),
    [r, L1],
  )

  const distal = useMemo(
    () =>
      latheGeometry(
        [
          [0, 0],
          [r * 0.94, 0],
          [r * 0.92, L2 * 0.45],
          [r * 0.86, L2 * 0.78],
          [r * 0.72, L2 * 0.93],
          [r * 0.44, L2 * 0.99],
          [0, L2 * 1.005],
        ],
        26,
      ),
    [r, L2],
  )

  return (
    <group position={[x, baseY, 0]} rotation={[0, 0, tilt]}>
      <mesh geometry={proximal}>
        <Ivory />
      </mesh>
      <mesh position={[0, L1, 0]}>
        <sphereGeometry args={[r * 1.01, 22, 16]} />
        <Ivory />
      </mesh>
      <group position={[0, L1, 0]} rotation={[bend, 0, 0]}>
        <mesh geometry={distal}>
          <Ivory />
        </mesh>
      </group>
    </group>
  )
}

/** children are mounted on the ring finger, where a ring would sit */
export function HandForm({ children }) {
  return (
    <group rotation={[0.06, -0.42, 0.06]} position={[0, 0.1, 0]}>
      <RoundedBox
        args={[0.94, 0.92, 0.3]}
        radius={0.14}
        smoothness={6}
        position={[0.02, -0.98, 0]}
      >
        <Ivory />
      </RoundedBox>

      <mesh position={[0.02, -1.72, -0.02]}>
        <cylinderGeometry args={[0.3, 0.34, 0.7, 36]} />
        <Ivory />
      </mesh>

      <Finger x={-0.33} r={0.092} total={0.94} tilt={-0.06} bend={-0.2} />
      <Finger x={-0.11} r={0.098} total={1.04} tilt={-0.015} bend={-0.26} />
      <Finger x={0.12} r={0.094} total={0.97} tilt={0.035} bend={-0.22} />
      <Finger x={0.33} r={0.08} total={0.78} tilt={0.11} bend={-0.16} />

      <group position={[-0.52, -0.78, 0.06]} rotation={[0.2, 0.25, 0.62]}>
        <mesh>
          <capsuleGeometry args={[0.105, 0.4, 14, 28]} />
          <Ivory />
        </mesh>
      </group>

      <group position={[0.12, -0.2, 0]}>{children}</group>
    </group>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 2 · Bust form — necklaces hang on it
 * ──────────────────────────────────────────────────────────────── */
const BUST_RAW = [
  [0.95, -1.62],
  [1.12, -1.52],
  [1.32, -1.32],
  [1.48, -1.08],
  [1.53, -0.92],
  [1.5, -0.8],
  [1.36, -0.66],
  [1.08, -0.52],
  [0.78, -0.42],
  [0.58, -0.33],
  [0.47, -0.22],
  [0.42, -0.06],
  [0.4, 0.16],
  [0.392, 0.42],
  [0.4, 0.62],
  [0.44, 0.72],
  [0.42, 0.76],
  [0.0, 0.775],
]
const BUST_PROFILE = smoothProfile(BUST_RAW, 10)
export const BUST_DEPTH = 0.56

export function bustRadiusAt(y) {
  for (let i = 0; i < BUST_PROFILE.length - 1; i++) {
    const [r0, y0] = BUST_PROFILE[i]
    const [r1, y1] = BUST_PROFILE[i + 1]
    if (y <= y1 && y >= y0) {
      const t = (y - y0) / (y1 - y0 || 1)
      return r0 + (r1 - r0) * t
    }
  }
  return BUST_PROFILE[BUST_PROFILE.length - 1][0]
}

export function BustForm({ children }) {
  const bust = useMemo(() => latheGeometry(BUST_PROFILE, 128), [])
  return (
    <group>
      <mesh geometry={bust} scale={[1, 1, BUST_DEPTH]}>
        <Ivory />
      </mesh>
      {children}
    </group>
  )
}

/**
 * A chain draped over the bust, with the pendant mount placed where it meets
 * the chest. `drop` controls how low the pendant hangs.
 */
export function Necklace({ drop = 0.95, children }) {
  const chain = useMemo(() => {
    const points = []
    const N = 110
    for (let i = 0; i <= N; i++) {
      const t = i / N
      const theta = (-150 + t * 300) * (Math.PI / 180)
      const front = 0.5 + 0.5 * Math.cos(theta)
      const y = 0.24 - drop * Math.pow(front, 1.55)
      const r = bustRadiusAt(y) + 0.028
      points.push(
        new THREE.Vector3(r * Math.sin(theta), y, BUST_DEPTH * r * Math.cos(theta) + 0.015),
      )
    }
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.25)
    return new THREE.TubeGeometry(curve, 300, 0.013, 8, false)
  }, [drop])

  const y = 0.24 - drop
  const z = BUST_DEPTH * (bustRadiusAt(y) + 0.028) + 0.025

  return (
    <>
      <mesh geometry={chain}>
        <Gold />
      </mesh>
      <group position={[0, y - 0.01, z]} rotation={[0.1, 0, 0]}>
        {children}
      </group>
    </>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 3 · Wrist form — bangles and cuffs ride on it
 * ──────────────────────────────────────────────────────────────── */
const WRIST_RAW = [
  [0.0, -1.42],
  [0.44, -1.4],
  [0.43, -1.15],
  [0.41, -0.9],
  [0.375, -0.62],
  [0.345, -0.38],
  [0.325, -0.16],
  [0.312, 0.0],
  [0.305, 0.12],
  [0.298, 0.2],
  [0.0, 0.21],
]
const WRIST_PROFILE = smoothProfile(WRIST_RAW, 8)

export function WristForm({ children }) {
  const wrist = useMemo(() => latheGeometry(WRIST_PROFILE, 96), [])
  return (
    <group position={[0, 0.42, 0]} rotation={[0.04, 0.2, -0.3]}>
      <mesh geometry={wrist}>
        <Ivory />
      </mesh>

      <group position={[0.02, 0.46, 0]} rotation={[0.05, 0, 0.03]}>
        <RoundedBox args={[0.6, 0.76, 0.28]} radius={0.13} smoothness={6}>
          <Ivory />
        </RoundedBox>
        {[-0.2, -0.07, 0.07, 0.2].map((x, i) => (
          <mesh key={x} position={[x, 0.5 - (i === 3 ? 0.09 : 0), 0]} rotation={[0.18, 0, 0]}>
            <capsuleGeometry args={[0.06, 0.26, 12, 24]} />
            <Ivory />
          </mesh>
        ))}
        <mesh position={[-0.33, 0.0, 0.02]} rotation={[0, 0, 0.62]}>
          <capsuleGeometry args={[0.068, 0.26, 12, 24]} />
          <Ivory />
        </mesh>
      </group>

      {/* mounted where a bangle sits, just above the wrist */}
      <group position={[0, 0, 0]}>{children}</group>
    </group>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 4 · Ear form — earrings hook onto the lobe
 * ──────────────────────────────────────────────────────────────── */
function useEarGeometry() {
  return useMemo(() => {
    const outline = [
      [0.06, 0.64],
      [0.24, 0.58],
      [0.34, 0.38],
      [0.33, 0.14],
      [0.28, -0.08],
      [0.27, -0.32],
      [0.2, -0.54],
      [0.04, -0.64],
      [-0.1, -0.6],
      [-0.18, -0.46],
      [-0.17, -0.3],
      [-0.12, -0.14],
      [-0.16, 0.02],
      [-0.23, 0.16],
      [-0.24, 0.36],
      [-0.18, 0.54],
      [-0.06, 0.64],
    ].map(([x, y]) => new THREE.Vector2(x, y))

    const shape = new THREE.Shape()
    shape.moveTo(outline[0].x, outline[0].y)
    shape.splineThru(outline.slice(1))
    shape.lineTo(outline[0].x, outline[0].y)

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.13,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 5,
      curveSegments: 32,
    })
    geo.translate(0, 0, -0.065)
    geo.computeVertexNormals()
    return geo
  }, [])
}

function EarForm({ mirror = false, children }) {
  const ear = useEarGeometry()
  return (
    <group scale={[mirror ? -1 : 1, 1, 1]}>
      <mesh geometry={ear}>
        <Ivory />
      </mesh>
      <mesh position={[0.03, -0.02, 0.078]} scale={[0.12, 0.2, 0.028]}>
        <sphereGeometry args={[1, 28, 20]} />
        <IvoryShade />
      </mesh>
      <mesh position={[0.06, 0.2, 0.112]} rotation={[0, 0, -0.45]} scale={[0.82, 1.25, 1]}>
        <torusGeometry args={[0.21, 0.026, 12, 48, Math.PI * 1.05]} />
        <Ivory />
      </mesh>
      <group position={[0.04, -0.64, 0.02]}>{children}</group>
    </group>
  )
}

/** a mirrored pair — children are the earring, mounted on each lobe */
export function EarPair({ children }) {
  return (
    <group position={[0, 0.42, 0]}>
      <group position={[-0.5, 0, 0]} rotation={[0, 0.3, 0]}>
        <EarForm>{children}</EarForm>
      </group>
      <group position={[0.5, 0, 0]} rotation={[0, -0.3, 0]}>
        <EarForm mirror>{children}</EarForm>
      </group>
    </group>
  )
}
