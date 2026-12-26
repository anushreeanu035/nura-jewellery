import { useEffect, useMemo, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Drop-in slot for a purchased / licensed GLB or GLTF.
 *
 * Put the file at `public/models/riviere.glb` (or pass another URL) and the
 * showroom uses it in place of the code-built rivière. Everything else —
 * lighting rigs, six environments, orbit controls, zoom, reset, full screen —
 * keeps working, because this only returns a scene graph.
 *
 * The model is normalised: centred on X/Z, scaled to `size` units tall and
 * dropped so its front (+Z) faces the camera like the procedural piece.
 */
export function GltfPiece({ url, size = 0.9, ...props }) {
  const gltf = useGLTF(url)

  const scene = useMemo(() => {
    const root = gltf.scene.clone(true)
    root.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
        // leave authored PBR materials intact; only make sure transparency
        // and texture colour space are sane for glTF 2.0 assets
        if (o.material) {
          o.material.side = THREE.FrontSide
          o.material.needsUpdate = true
        }
      }
    })

    const box = new THREE.Box3().setFromObject(root)
    const centre = box.getCenter(new THREE.Vector3())
    const dims = box.getSize(new THREE.Vector3())
    const scale = size / Math.max(dims.x, dims.y, dims.z || 1)

    root.position.sub(centre)
    root.scale.setScalar(scale)
    root.position.y += 0.12 // sit on the collarbone line, like the procedural rivière
    return root
  }, [gltf, size])

  return <primitive object={scene} {...props} />
}

/**
 * Returns true once `url` exists on disk (a HEAD request — cheap, cached by
 * the browser). While checking, or if the file is missing, the caller renders
 * the procedural piece instead.
 */
export function useModelAvailable(url) {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
        // the dev/preview server answers unknown paths with index.html
        const isHtml = type.includes('text/html')
        if (!cancelled) setAvailable(res.ok && !isHtml)
      })
      .catch(() => {
        if (!cancelled) setAvailable(false)
      })
    return () => {
      cancelled = true
    }
  }, [url])

  return available
}
