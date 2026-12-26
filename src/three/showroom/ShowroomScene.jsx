import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls, SoftShadows, useEnvironment } from '@react-three/drei'
import * as THREE from 'three'
import Piece from './pieces'
import { EnvContext } from './forms'

const Y_AXIS = new THREE.Vector3(0, 1, 0)

/** camera distance limits per piece — close enough to inspect a stone, far enough to see the form */
const ZOOM = {
  hand: { min: 1.15, max: 7 },
  bust: { min: 1.15, max: 8 },
  wrist: { min: 1.8, max: 8 },
  ear: { min: 0.95, max: 6 },
}

const SHADOW = {
  hand: -1.7,
  bust: -1.45,
  wrist: -1.35,
  ear: -1.15,
}

function Lights({ env }) {
  const key = useRef()
  const fill = useRef()
  const rim = useRef()
  const ambient = useRef()
  const first = useRef(env)

  const tmpColor = useMemo(() => new THREE.Color(), [])
  const tmpPos = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, delta) => {
    const k = 1 - Math.exp(-3.2 * delta)

    const lerpLight = (light, cfg) => {
      if (!light) return
      light.intensity = THREE.MathUtils.lerp(light.intensity, cfg.intensity, k)
      light.color.lerp(tmpColor.set(cfg.color), k)
      light.position.lerp(tmpPos.set(cfg.position[0], cfg.position[1], cfg.position[2]), k)
    }

    lerpLight(key.current, env.key)
    lerpLight(fill.current, env.fill)
    lerpLight(rim.current, env.rim)

    if (ambient.current) {
      ambient.current.intensity = THREE.MathUtils.lerp(ambient.current.intensity, env.ambient, k)
    }
  })

  const initial = first.current

  return (
    <>
      <ambientLight ref={ambient} intensity={initial.ambient} />
      <directionalLight
        ref={key}
        position={initial.key.position}
        intensity={initial.key.intensity}
        color={initial.key.color}
      />
      <directionalLight
        ref={fill}
        position={initial.fill.position}
        intensity={initial.fill.intensity}
        color={initial.fill.color}
      />
      <pointLight
        ref={rim}
        position={initial.rim.position}
        intensity={initial.rim.intensity}
        color={initial.rim.color}
        distance={18}
        decay={2}
      />
    </>
  )
}

/** Lerps exposure and environment strength so switching a mode is a fade, not a flash. */
function Atmosphere({ env }) {
  const { gl, scene } = useThree()
  const current = useRef({ exposure: env.exposure, env: env.envIntensity })

  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping
  }, [gl])

  useFrame((_, delta) => {
    const k = 1 - Math.exp(-3.4 * delta)
    current.current.exposure = THREE.MathUtils.lerp(current.current.exposure, env.exposure, k)
    current.current.env = THREE.MathUtils.lerp(current.current.env, env.envIntensity, k)
    gl.toneMappingExposure = current.current.exposure
    if ('environmentIntensity' in scene) scene.environmentIntensity = current.current.env
  })

  return null
}

/** Camera work: reset, zoom buttons and product switches all ease into place. */
function ViewerRig({ product, command, autoRotate, onUserInteract }) {
  const controls = useRef()
  const goal = useRef(null)
  const { camera, size } = useThree()
  const limits = ZOOM[product.form] ?? { min: 1.5, max: 8 }

  // the pieces were framed for a wide 16:10 stage — a narrow stage (a phone,
  // or the product sheet) pulls the camera back a little so the piece is
  // never cropped at the sides
  const aspect = size.width / Math.max(1, size.height)
  const fit = aspect >= 1.3 ? 1 : Math.pow(1.3 / aspect, 0.55)
  const fitRef = useRef(fit)
  fitRef.current = fit

  const framed = (p) => {
    const target = new THREE.Vector3(...p.camera.target)
    const pos = new THREE.Vector3(...p.camera.position)
      .sub(target)
      .multiplyScalar(fitRef.current)
      .add(target)
    return { pos, target }
  }

  // product switch → glide to that piece's framing
  useEffect(() => {
    goal.current = framed(product)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id])

  // button commands
  useEffect(() => {
    if (!command) return
    const ctrl = controls.current
    if (!ctrl) return

    if (command.type === 'reset') {
      goal.current = framed(product)
      return
    }

    // front / side / back presets: a yaw around the piece from its framing
    if (command.type === 'view') {
      const base = framed(product)
      const offset = base.pos.sub(base.target)
      offset.applyAxisAngle(Y_AXIS, THREE.MathUtils.degToRad(command.angle || 0))
      goal.current = { pos: base.target.clone().add(offset), target: base.target }
      return
    }

    const target = ctrl.target.clone()
    const dir = camera.position.clone().sub(target)
    const dist = dir.length()
    const factor = command.type === 'zoomIn' ? 0.8 : 1.25
    const next = THREE.MathUtils.clamp(dist * factor, limits.min, limits.max)
    dir.setLength(next)
    goal.current = { pos: target.clone().add(dir), target }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [command])

  useFrame((_, delta) => {
    const ctrl = controls.current
    if (!ctrl) return

    if (goal.current) {
      const k = 1 - Math.exp(-7 * delta)
      camera.position.lerp(goal.current.pos, k)
      ctrl.target.lerp(goal.current.target, k)
      if (camera.position.distanceTo(goal.current.pos) < 0.004) {
        camera.position.copy(goal.current.pos)
        ctrl.target.copy(goal.current.target)
        goal.current = null
      }
    }

    ctrl.update()
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.85}
      zoomSpeed={0.85}
      minDistance={limits.min}
      maxDistance={limits.max}
      minPolarAngle={Math.PI * 0.16}
      maxPolarAngle={Math.PI * 0.84}
      autoRotate={autoRotate}
      autoRotateSpeed={0.85}
      onStart={onUserInteract}
    />
  )
}

/** Provides the environment cube map that the diamond refraction shader samples. */
function RefractionEnv({ hdr, children }) {
  const envMap = useEnvironment({ files: hdr })
  return <EnvContext.Provider value={envMap}>{children}</EnvContext.Provider>
}

/** Every mesh casts and receives the soft key-light shadow. */
function ShadowCaster({ children }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
      }
    })
  })
  return <group ref={ref}>{children}</group>
}

function Scene({ product, env, command, autoRotate, onUserInteract }) {
  return (
    <>
      <Atmosphere env={env} />
      <Lights env={env} />

      <Suspense fallback={null}>
        <Environment key={env.hdr} files={env.hdr} />
      </Suspense>

      <Suspense fallback={null}>
        <RefractionEnv hdr={env.hdr}>
          <group position={[0, product.form === 'bust' ? 0.35 : 0, 0]}>
            <ShadowCaster>
              <Piece kind={product.kind} />
            </ShadowCaster>
          </group>
        </RefractionEnv>
      </Suspense>

      <ContactShadows
        position={[0, SHADOW[product.form] ?? -1.6, 0]}
        scale={9}
        blur={2.6}
        far={5}
        resolution={512}
        frames={Infinity}
        opacity={env.shadow}
        color="#120c06"
      />

      <ViewerRig
        product={product}
        command={command}
        autoRotate={autoRotate}
        onUserInteract={onUserInteract}
      />
    </>
  )
}

export default function ShowroomScene({ product, env, command, autoRotate, onUserInteract, active = true }) {
  return (
    <Canvas
      dpr={[1, 1.7]}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 30, near: 0.1, far: 60, position: product.camera.position }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = env.exposure
      }}
    >
      <Suspense fallback={null}>
        <Scene
          product={product}
          env={env}
          command={command}
          autoRotate={autoRotate}
          onUserInteract={onUserInteract}
        />
      </Suspense>
    </Canvas>
  )
}
