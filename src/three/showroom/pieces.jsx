import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { GltfPiece, useModelAvailable } from './ExternalPiece'
import {
  Gold,
  GoldDeep,
  GoldHammered,
  Diamond,
  Ruby,
  Emerald,
  Sapphire,
  Aquamarine,
  Tourmaline,
  HandForm,
  BustForm,
  bustRadiusAt,
  BUST_DEPTH,
  WristForm,
  EarPair,
  Necklace,
  Platinum,
  useBrilliantGeometry,
} from './forms'

/* ────────────────────────────────────────────────────────────────
 * Shared small shapes
 * ──────────────────────────────────────────────────────────────── */

/** a simple earring hook */
function Hook() {
  return (
    <mesh>
      <torusGeometry args={[0.055, 0.011, 12, 40, Math.PI * 1.15]} />
      <Gold />
    </mesh>
  )
}

/** an extrusions from a list of [x, y] points, splined and closed */
function useSplineShape(points, depth = 0.03, bevel = 0.018) {
  return useMemo(() => {
    const pts = points.map(([x, y]) => new THREE.Vector2(x, y))
    const shape = new THREE.Shape()
    shape.moveTo(pts[0].x, pts[0].y)
    shape.splineThru(pts.slice(1))
    shape.lineTo(pts[0].x, pts[0].y)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 3,
      curveSegments: 24,
    })
    geo.translate(0, 0, -depth / 2)
    geo.computeVertexNormals()
    return geo
  }, [points, depth, bevel])
}

/* ────────────────────────────────────────────────────────────────
 * 01 · Blaze — solitaire ring
 * ──────────────────────────────────────────────────────────────── */
function SolitaireRing() {
  return (
    <>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.122, 0.024, 20, 96]} />
        <Gold />
      </mesh>
      <mesh position={[0, 0.075, 0.035]} rotation={[0.5, 0, 0]}>
        <sphereGeometry args={[0.03, 16, 12]} />
        <Gold />
      </mesh>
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
      <mesh position={[0, 0, 0.192]} scale={[0.128, 0.11, 0.135]}>
        <octahedronGeometry args={[1, 0]} />
        <Diamond />
      </mesh>
    </>
  )
}

export function BlazePiece() {
  return (
    <HandForm>
      <SolitaireRing />
    </HandForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 02 · Aranya — leaf drop earrings
 * ──────────────────────────────────────────────────────────────── */
const LEAF_POINTS = [
  [0, 0],
  [0.1, -0.12],
  [0.14, -0.28],
  [0.1, -0.44],
  [0, -0.56],
  [-0.1, -0.44],
  [-0.14, -0.28],
  [-0.1, -0.12],
]

function LeafEarring() {
  const leaf = useSplineShape(LEAF_POINTS, 0.028, 0.016)
  return (
    <group>
      <Hook />
      <mesh geometry={leaf} position={[0, -0.08, 0.01]}>
        <Gold />
      </mesh>
      {/* midrib */}
      <mesh position={[0, -0.36, 0.035]}>
        <capsuleGeometry args={[0.008, 0.34, 6, 10]} />
        <GoldDeep />
      </mesh>
      {/* tourmaline drop */}
      <mesh position={[0, -0.44, 0.05]} scale={[0.045, 0.07, 0.03]}>
        <octahedronGeometry args={[1, 0]} />
        <Tourmaline />
      </mesh>
    </group>
  )
}

export function AranyaPiece() {
  return (
    <EarPair>
      <LeafEarring />
    </EarPair>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 03 · Harmony — two plain bangles
 * ──────────────────────────────────────────────────────────────── */
export function HarmonyPiece() {
  return (
    <WristForm>
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2 + 0.05, 0, 0.03]}>
        <torusGeometry args={[0.336, 0.028, 24, 128]} />
        <Gold />
      </mesh>
      <mesh position={[0, -0.08, 0]} rotation={[Math.PI / 2 - 0.04, 0, -0.02]}>
        <torusGeometry args={[0.352, 0.024, 24, 128]} />
        <Gold />
      </mesh>
    </WristForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 04 · Butterfly — pendant
 * ──────────────────────────────────────────────────────────────── */
const BUTTERFLY_UPPER = [
  [0, 0],
  [0.12, 0.16],
  [0.3, 0.24],
  [0.42, 0.16],
  [0.4, 0.02],
  [0.26, -0.04],
  [0.1, -0.02],
]
const BUTTERFLY_LOWER = [
  [0, -0.03],
  [0.1, -0.04],
  [0.24, -0.1],
  [0.26, -0.22],
  [0.18, -0.28],
  [0.08, -0.18],
  [0.02, -0.06],
]

function ButterflyWing() {
  const upper = useSplineShape(BUTTERFLY_UPPER, 0.03, 0.018)
  const lower = useSplineShape(BUTTERFLY_LOWER, 0.03, 0.018)
  return (
    <>
      <mesh geometry={upper}>
        <Gold />
      </mesh>
      <mesh geometry={lower}>
        <GoldDeep />
      </mesh>
    </>
  )
}

function ButterflyPendant() {
  return (
    <group position={[0, 0, 0]}>
      {/* bail */}
      <mesh position={[0, 0.06, 0]}>
        <torusGeometry args={[0.03, 0.009, 12, 32]} />
        <Gold />
      </mesh>
      {/* wings, mirrored */}
      <group position={[0, -0.06, 0]}>
        <group position={[0, 0, 0]}>
          <ButterflyWing />
        </group>
        <group scale={[-1, 1, 1]}>
          <ButterflyWing />
        </group>
        {/* body */}
        <mesh rotation={[0, 0, 0]}>
          <capsuleGeometry args={[0.022, 0.16, 8, 16]} />
          <Gold />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <sphereGeometry args={[0.03, 16, 12]} />
          <Diamond />
        </mesh>
      </group>
    </group>
  )
}

export function ButterflyPiece() {
  return (
    <BustForm>
      <Necklace drop={0.9}>
        <ButterflyPendant />
      </Necklace>
    </BustForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 05 · Lotus — pendant
 * ──────────────────────────────────────────────────────────────── */
function LotusPendant() {
  return (
    <group>
      <mesh position={[0, 0.135, 0]}>
        <torusGeometry args={[0.032, 0.01, 12, 32]} />
        <Gold />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.026, 56]} />
        <Gold />
      </mesh>
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0.014]} scale={[1, 1, 0.4]}>
            <sphereGeometry args={[0.044, 16, 12]} />
            <GoldDeep />
          </mesh>
        )
      })}
      <mesh position={[0, 0, 0.045]} scale={[0.052, 0.052, 0.046]}>
        <octahedronGeometry args={[1, 0]} />
        <Diamond />
      </mesh>
    </group>
  )
}

export function LotusPiece() {
  return (
    <BustForm>
      <Necklace drop={0.95}>
        <LotusPendant />
      </Necklace>
    </BustForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 06 · Ombre — graduated gemstone bar necklace
 * ──────────────────────────────────────────────────────────────── */
function OmbrePendant() {
  const stones = [
    { x: -0.19, r: 0.05, Gem: Aquamarine },
    { x: -0.095, r: 0.062, Gem: Tourmaline },
    { x: 0, r: 0.075, Gem: Emerald },
    { x: 0.095, r: 0.062, Gem: Sapphire },
    { x: 0.19, r: 0.05, Gem: Ruby },
  ]
  return (
    <group>
      <mesh position={[0, 0.06, 0]}>
        <torusGeometry args={[0.026, 0.008, 12, 32]} />
        <Gold />
      </mesh>
      {/* bar */}
      <mesh position={[0, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.016, 0.42, 8, 16]} />
        <Gold />
      </mesh>
      {stones.map(({ x, r, Gem }) => (
        <mesh key={x} position={[x, -0.02, 0.03]} scale={[r, r, r * 0.8]}>
          <octahedronGeometry args={[1, 0]} />
          <Gem />
        </mesh>
      ))}
      {/* bezels */}
      {stones.map(({ x, r }) => (
        <mesh key={`b-${x}`} position={[x, -0.02, 0.012]}>
          <torusGeometry args={[r * 0.98, 0.012, 12, 32]} />
          <Gold />
        </mesh>
      ))}
    </group>
  )
}

export function OmbrePiece() {
  return (
    <BustForm>
      <Necklace drop={0.88}>
        <OmbrePendant />
      </Necklace>
    </BustForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 07 · Borla — traditional dome earrings
 * ──────────────────────────────────────────────────────────────── */
function BorlaDrop() {
  return (
    <group>
      <Hook />
      <mesh position={[0, -0.17, 0]} scale={[1, 0.85, 1]}>
        <sphereGeometry args={[0.135, 32, 24]} />
        <Gold />
      </mesh>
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
      {[-0.075, 0, 0.075].map((x, i) => (
        <mesh key={x} position={[x, -0.325, 0]}>
          <sphereGeometry args={[0.036, 16, 12]} />
          {i === 1 ? <Ruby /> : <Emerald />}
        </mesh>
      ))}
    </group>
  )
}

export function BorlaPiece() {
  return (
    <EarPair>
      <BorlaDrop />
    </EarPair>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 08 · Mogra — jasmine blossom bracelet
 * ──────────────────────────────────────────────────────────────── */
function JasmineBlossom() {
  return (
    <group>
      {Array.from({ length: 5 }).map((_, i) => {
        const a = (i / 5) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.034, Math.sin(a) * 0.034, 0]} scale={[1, 1, 0.5]}>
            <sphereGeometry args={[0.032, 14, 10]} />
            <Gold />
          </mesh>
        )
      })}
      <mesh position={[0, 0, 0.012]}>
        <sphereGeometry args={[0.022, 12, 10]} />
        <GoldDeep />
      </mesh>
    </group>
  )
}

export function MograPiece() {
  const count = 13
  return (
    <WristForm>
      <group position={[0, 0.02, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.336, 0.011, 14, 128]} />
          <GoldDeep />
        </mesh>
        {Array.from({ length: count }).map((_, i) => {
          const a = (i / count) * Math.PI * 2
          return (
            <group
              key={i}
              position={[Math.cos(a) * 0.34, 0, Math.sin(a) * 0.34]}
              rotation={[0, -a + Math.PI / 2, 0]}
            >
              <JasmineBlossom />
            </group>
          )
        })}
      </group>
    </WristForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 09 · Aeterna — the rivière (the reference necklace)
 * ──────────────────────────────────────────────────────────────── */
function AeternaRiviere() {
  const gemGeo = useBrilliantGeometry()
  const setsRef = useRef(null)

  const { items, tube } = useMemo(() => {
    const points = []
    const N = 96
    for (let i = 0; i <= N; i++) {
      const t = i / N
      const theta = (-140 + t * 280) * (Math.PI / 180)
      const front = 0.5 + 0.5 * Math.cos(theta)
      const y = 0.3 - 0.66 * Math.pow(front, 1.35)
      const r = bustRadiusAt(y) + 0.05
      points.push(new THREE.Vector3(r * Math.sin(theta), y, BUST_DEPTH * r * Math.cos(theta) + 0.018))
    }
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.3)
    const length = curve.getLength()

    const list = []
    let d = 0.03
    while (d < length - 0.02) {
      const t = THREE.MathUtils.clamp(d / length, 0, 1)
      const p = curve.getPointAt(t)
      const theta = Math.atan2(p.x, p.z)
      const front = 0.5 + 0.5 * Math.cos(theta)
      const rad = 0.042 + 0.05 * Math.pow(front, 1.6) // 8.4 mm at the front, 16 mm... scaled to the bust
      const nrm = new THREE.Vector3(p.x, 0.0001, p.z).normalize()
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), nrm)
      list.push({ p, nrm, q, rad })
      d += rad * 2.16
    }

    return { items: list, tube: new THREE.TubeGeometry(curve, 240, 0.03, 8, false) }
  }, [])

  useLayoutEffect(() => {
    const sets = setsRef.current
    if (!sets) return

    const dummy = new THREE.Object3D()
    const rotX = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2)

    items.forEach((item, i) => {
      // bezel / gallery around the girdle, sitting just behind the stone
      dummy.position.copy(item.p).addScaledVector(item.nrm, -item.rad * 0.16)
      dummy.quaternion.copy(item.q).multiply(rotX)
      dummy.scale.setScalar(item.rad * 2)
      dummy.updateMatrix()
      sets.setMatrixAt(i, dummy.matrix)
    })

    sets.instanceMatrix.needsUpdate = true
    sets.computeBoundingSphere()
  }, [items])

  return (
    <>
      {/* the wire the stones are set on */}
      <mesh geometry={tube}>
        <Platinum />
      </mesh>

      {items.map((item, i) => (
        <mesh
          key={i}
          geometry={gemGeo}
          position={item.p}
          quaternion={item.q}
          scale={item.rad * 2}
        >
          <Diamond />
        </mesh>
      ))}

      <instancedMesh ref={setsRef} args={[null, null, items.length]}>
        <torusGeometry args={[0.545, 0.05, 8, 20]} />
        <Platinum />
      </instancedMesh>
    </>
  )
}

const RIVIERE_MODEL_URL = '/models/riviere.glb'

export function AeternaPiece() {
  const hasModel = useModelAvailable(RIVIERE_MODEL_URL)
  return (
    <BustForm>
      {hasModel ? <GltfPiece url={RIVIERE_MODEL_URL} size={0.95} /> : <AeternaRiviere />}
    </BustForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 10 · Beyond — emerald bezel ring
 * ──────────────────────────────────────────────────────────────── */
function EmeraldRing() {
  return (
    <>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.122, 0.026, 20, 96]} />
        <Gold />
      </mesh>
      {/* bezel */}
      <mesh position={[0, 0, 0.128]}>
        <torusGeometry args={[0.088, 0.024, 18, 56]} />
        <Gold />
      </mesh>
      {/* shoulders */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.105, 0, 0.06]} rotation={[0, 0, 0]}>
          <sphereGeometry args={[0.032, 16, 12]} />
          <GoldDeep />
        </mesh>
      ))}
      {/* emerald */}
      <mesh position={[0, 0, 0.168]} scale={[0.105, 0.125, 0.1]}>
        <octahedronGeometry args={[1, 0]} />
        <Emerald />
      </mesh>
      {/* accent diamonds on the shoulders */}
      {[-1, 1].map((s) => (
        <mesh key={`d-${s}`} position={[s * 0.062, 0, 0.125]} scale={[0.02, 0.02, 0.02]}>
          <octahedronGeometry args={[1, 0]} />
          <Diamond />
        </mesh>
      ))}
    </>
  )
}

export function BeyondPiece() {
  return (
    <HandForm>
      <EmeraldRing />
    </HandForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 11 · Rooted — hammered cuff
 * ──────────────────────────────────────────────────────────────── */
export function RootedPiece() {
  return (
    <WristForm>
      <group position={[0, 0.0, 0]}>
        <mesh rotation={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.355, 0.372, 0.42, 72, 1, true, 0, Math.PI * 1.72]} />
          <GoldHammered side={THREE.DoubleSide} />
        </mesh>
        {/* a raw green stone set at the front */}
        <mesh position={[0.0, 0.0, 0.375]} scale={[0.07, 0.1, 0.05]}>
          <octahedronGeometry args={[1, 0]} />
          <Emerald />
        </mesh>
        <mesh position={[0.0, 0.0, 0.36]}>
          <torusGeometry args={[0.085, 0.016, 14, 40]} />
          <Gold />
        </mesh>
      </group>
    </WristForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * 12 · Wavemakers — ocean wave pendant
 * ──────────────────────────────────────────────────────────────── */
function WavePendant() {
  return (
    <group>
      <mesh position={[0, 0.09, 0]}>
        <torusGeometry args={[0.028, 0.009, 12, 32]} />
        <Gold />
      </mesh>
      {/* the wave — an arc of gold */}
      <mesh position={[0.02, 0.0, 0]} rotation={[0, 0, 0.5]}>
        <torusGeometry args={[0.16, 0.03, 18, 72, Math.PI * 1.05]} />
        <Gold />
      </mesh>
      {/* foam */}
      <mesh position={[-0.09, -0.09, 0.04]} rotation={[0, 0, 1.1]}>
        <capsuleGeometry args={[0.016, 0.12, 8, 14]} />
        <GoldDeep />
      </mesh>
      {/* sapphire + aquamarine */}
      <mesh position={[0.07, -0.02, 0.045]} scale={[0.062, 0.07, 0.05]}>
        <octahedronGeometry args={[1, 0]} />
        <Sapphire />
      </mesh>
      <mesh position={[-0.05, -0.15, 0.035]} scale={[0.04, 0.045, 0.035]}>
        <octahedronGeometry args={[1, 0]} />
        <Aquamarine />
      </mesh>
    </group>
  )
}

export function WavemakersPiece() {
  return (
    <BustForm>
      <Necklace drop={0.88}>
        <WavePendant />
      </Necklace>
    </BustForm>
  )
}

/* ────────────────────────────────────────────────────────────────
 * Dispatcher — one component per collection id
 * ──────────────────────────────────────────────────────────────── */
const PIECES = {
  blaze: BlazePiece,
  aranya: AranyaPiece,
  harmony: HarmonyPiece,
  butterfly: ButterflyPiece,
  lotus: LotusPiece,
  ombre: OmbrePiece,
  borla: BorlaPiece,
  mogra: MograPiece,
  aeterna: AeternaPiece,
  beyond: BeyondPiece,
  rooted: RootedPiece,
  wavemakers: WavemakersPiece,
}

export default function Piece({ kind }) {
  const Component = PIECES[kind]
  return Component ? <Component /> : null
}
