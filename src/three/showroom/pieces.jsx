import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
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

export function Ivory(props) {
  return (
    <meshPhysicalMaterial
      color="#c7b59e"
      roughness={0.68}
      metalness={0}
      clearcoat={0.2}
      clearcoatRoughness={0.72}
      sheen={0.45}
      sheenColor="#fff2e0"
      envMapIntensity={0.85}
      {...props}
    />
  )
}

/** slightly darker plaster, for the recessed parts of the forms */
export function IvoryShade(props) {
  return <Ivory color="#b9a892" {...props} />
}

export function Diamond(props) {
  return (
    <meshPhysicalMaterial
      color="#ffffff"
      roughness={0.02}
      metalness={0}
      transmission={0.95}
      thickness={0.45}
      ior={2.2}
      clearcoat={1}
      envMapIntensity={1.7}
      flatShading
      {...props}
    />
  )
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

/* ────────────────────────────────────────────────────────────────
 * Shared geometry helpers
 * ──────────────────────────────────────────────────────────────── */

/** Catmull-Rom through [radius, y] pairs, so lathe profiles come out smooth. */
function smoothProfile(points, perSpan = 8) {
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

function latheGeometry(profile, segments = 96) {
  return new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0001), y)),
    segments,
  )
}

/* ────────────────────────────────────────────────────────────────
 * 1 · Ring on a hand form
 * ──────────────────────────────────────────────────────────────── */
/** One finger: a tapered proximal segment, a knuckle, and a gently bent tip. */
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

export function RingPiece() {
  return (
    <group rotation={[0.06, -0.42, 0.06]} position={[0, 0.1, 0]}>
      {/* palm */}
      <RoundedBox
        args={[0.94, 0.92, 0.3]}
        radius={0.14}
        smoothness={6}
        position={[0.02, -0.98, 0]}
      >
        <Ivory />
      </RoundedBox>

      {/* wrist, mostly out of frame */}
      <mesh position={[0.02, -1.72, -0.02]}>
        <cylinderGeometry args={[0.3, 0.34, 0.7, 36]} />
        <Ivory />
      </mesh>

      {/* fingers — index, middle, ring, little */}
      <Finger x={-0.33} r={0.092} total={0.94} tilt={-0.06} bend={-0.2} />
      <Finger x={-0.11} r={0.098} total={1.04} tilt={-0.015} bend={-0.26} />
      <Finger x={0.12} r={0.094} total={0.97} tilt={0.035} bend={-0.22} />
      <Finger x={0.33} r={0.08} total={0.78} tilt={0.11} bend={-0.16} />

      {/* thumb */}
      <group position={[-0.52, -0.78, 0.06]} rotation={[0.2, 0.25, 0.62]}>
        <mesh>
          <capsuleGeometry args={[0.105, 0.4, 14, 28]} />
          <Ivory />
        </mesh>
      </group>

      {/* the ring, on the ring finger */}
      <group position={[0.12, -0.2, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.122, 0.024, 20, 96]} />
          <Gold />
        </mesh>

        {/* shoulder detail */}
        <mesh position={[0, 0.075, 0.035]} rotation={[0.5, 0, 0]}>
          <sphereGeometry args={[0.03, 16, 12]} />
          <Gold />
        </mesh>

        {/* claw setting */}
        <mesh position={[0, 0, 0.135]}>
          <torusGeometry args={[0.092, 0.02, 16, 56]} />
          <Gold />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 0.096, Math.sin(a) * 0.096, 0.16]}>
              <sphereGeometry args={[0.017, 12, 10]} />
              <GoldDeep />
            </mesh>
          )
        })}

        {/* the stone */}
        <mesh position={[0, 0, 0.192]} scale={[0.128, 0.11, 0.135]}>
          <octahedronGeometry args={[1, 0]} />
          <Diamond />
        </mesh>
      </group>
    </group>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 2 · Necklace on a bust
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
const BUST_DEPTH = 0.56

/** radius of the bust at height y */
function bustRadiusAt(y) {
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

function useBustGeometry() {
  return useMemo(() => latheGeometry(BUST_PROFILE, 128), [])
}

function useChainGeometry() {
  return useMemo(() => {
    const points = []
    const N = 110
    for (let i = 0; i <= N; i++) {
      const t = i / N
      const theta = (-150 + t * 300) * (Math.PI / 180) // 0 = front (+Z)
      const front = 0.5 + 0.5 * Math.cos(theta)
      const y = 0.24 - 0.95 * Math.pow(front, 1.55)
      const r = bustRadiusAt(y) + 0.028
      points.push(new THREE.Vector3(r * Math.sin(theta), y, BUST_DEPTH * r * Math.cos(theta) + 0.015))
    }
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.25)
    return new THREE.TubeGeometry(curve, 300, 0.013, 8, false)
  }, [])
}

function LotusPendant({ position }) {
  return (
    <group position={position}>
      {/* bail */}
      <mesh position={[0, 0.135, 0]}>
        <torusGeometry args={[0.032, 0.01, 12, 32]} />
        <Gold />
      </mesh>
      {/* disc */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.026, 56]} />
        <Gold />
      </mesh>
      {/* petals */}
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0.014]}
            scale={[1, 1, 0.4]}
          >
            <sphereGeometry args={[0.044, 16, 12]} />
            <GoldDeep />
          </mesh>
        )
      })}
      {/* centre stone */}
      <mesh position={[0, 0, 0.045]} scale={[0.052, 0.052, 0.046]}>
        <octahedronGeometry args={[1, 0]} />
        <Diamond />
      </mesh>
    </group>
  )
}

export function NecklacePiece() {
  const bust = useBustGeometry()
  const chain = useChainGeometry()
  const pendantY = 0.24 - 0.95
  const pendantZ = BUST_DEPTH * (bustRadiusAt(pendantY) + 0.028) + 0.025

  return (
    <group>
      <mesh geometry={bust} scale={[1, 1, BUST_DEPTH]}>
        <Ivory />
      </mesh>

      <mesh geometry={chain}>
        <Gold />
      </mesh>

      <group position={[0, pendantY - 0.01, pendantZ]} rotation={[0.1, 0, 0]}>
        <LotusPendant />
      </group>
    </group>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 3 · Bangles on a wrist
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

export function BanglePiece() {
  const wrist = useMemo(() => latheGeometry(WRIST_PROFILE, 96), [])

  return (
    <group position={[0, 0.42, 0]} rotation={[0.04, 0.2, -0.3]}>
      {/* forearm + wrist */}
      <mesh geometry={wrist}>
        <Ivory />
      </mesh>

      {/* hand, simplified and mostly out of default framing */}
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

      {/* the bangles */}
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2 + 0.05, 0, 0.03]}>
        <torusGeometry args={[0.336, 0.028, 24, 128]} />
        <Gold />
      </mesh>
      <mesh position={[0, -0.08, 0]} rotation={[Math.PI / 2 - 0.04, 0, -0.02]}>
        <torusGeometry args={[0.352, 0.024, 24, 128]} />
        <Gold />
      </mesh>
    </group>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 4 · Earrings on an ear form
 * ──────────────────────────────────────────────────────────────── */
function Earring() {
  return (
    <group position={[0.04, -0.64, 0.02]}>
      {/* hook */}
      <mesh>
        <torusGeometry args={[0.058, 0.011, 12, 40, Math.PI * 1.15]} />
        <Gold />
      </mesh>
      {/* dome */}
      <mesh position={[0, -0.17, 0]} scale={[1, 0.85, 1]}>
        <sphereGeometry args={[0.135, 32, 24]} />
        <Gold />
      </mesh>
      {/* granulation */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 0.112, -0.17 + Math.sin(a) * 0.018, Math.sin(a) * 0.112]}
          >
            <sphereGeometry args={[0.022, 12, 10]} />
            <GoldDeep />
          </mesh>
        )
      })}
      {/* fringe drops */}
      {[-0.075, 0, 0.075].map((x, i) => (
        <mesh key={x} position={[x, -0.325, 0]}>
          <sphereGeometry args={[0.036, 16, 12]} />
          {i === 1 ? <Ruby /> : <Emerald />}
        </mesh>
      ))}
    </group>
  )
}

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

function EarForm({ mirror = false }) {
  const ear = useEarGeometry()
  return (
    <group scale={[mirror ? -1 : 1, 1, 1]}>
      {/* the ear itself — an extruded silhouette with a soft bevel */}
      <mesh geometry={ear}>
        <Ivory />
      </mesh>
      {/* concha — a shallow inner bowl */}
      <mesh position={[0.03, -0.02, 0.078]} scale={[0.12, 0.2, 0.028]}>
        <sphereGeometry args={[1, 28, 20]} />
        <IvoryShade />
      </mesh>
      {/* helix fold */}
      <mesh position={[0.06, 0.2, 0.112]} rotation={[0, 0, -0.45]} scale={[0.82, 1.25, 1]}>
        <torusGeometry args={[0.21, 0.026, 12, 48, Math.PI * 1.05]} />
        <Ivory />
      </mesh>
      <Earring />
    </group>
  )
}

export function EarringsPiece() {
  return (
    <group position={[0, 0.42, 0]}>
      <group position={[-0.5, 0, 0]} rotation={[0, 0.3, 0]}>
        <EarForm />
      </group>
      <group position={[0.5, 0, 0]} rotation={[0, -0.3, 0]}>
        <EarForm mirror />
      </group>
    </group>
  )
}

/* ────────────────────────────────────────────────────────────────
 * Dispatcher
 * ──────────────────────────────────────────────────────────────── */
export default function Piece({ kind }) {
  if (kind === 'ring') return <RingPiece />
  if (kind === 'necklace') return <NecklacePiece />
  if (kind === 'bangle') return <BanglePiece />
  if (kind === 'earrings') return <EarringsPiece />
  return null
}
