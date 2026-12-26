import { Environment, Lightformer } from '@react-three/drei'

/**
 * A warm studio built entirely from light cards — no HDR download, so the
 * scene works offline and costs nothing to load.
 */
export default function StudioEnv({ intensity = 1 }) {
  return (
    <Environment resolution={256} frames={1}>
      <group rotation={[-Math.PI / 3, 0, 1]}>
        <Lightformer
          form="circle"
          intensity={5 * intensity}
          color="#fff3da"
          position={[0, 6, -9]}
          scale={2.4}
        />
        <Lightformer
          form="rect"
          intensity={3.2 * intensity}
          color="#ffd79b"
          position={[-6, 1, -1]}
          scale={[3, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4 * intensity}
          color="#ffe7c4"
          position={[6, -1, 1]}
          scale={[3, 6, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2 * intensity}
          color="#ffc978"
          position={[0, -4, 4]}
          scale={6}
        />
        <Lightformer
          form="rect"
          intensity={1.4 * intensity}
          color="#b98a4a"
          position={[0, 0, 8]}
          scale={[10, 3, 1]}
        />
      </group>
    </Environment>
  )
}
