import { useEffect, useMemo, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { bustRadiusAt, BUST_DEPTH } from './forms'

/* ────────────────────────────────────────────────────────────────
 * Draping a flat, circular tennis chain onto the bust.
 *
 * The Graphetta "Tennis Chain" (CC-BY-4.0) is a closed ring of radius
 * ~116 lying flat in the XZ plane: stones face +Y. On a neck they have to
 * hang: the front dips, the radius follows the bust profile, and the
 * stones turn from "up" to "outward".
 *
 * For every vertex, in cylindrical coordinates around the ring:
 *   theta  = atan2(x, z)        (0 = front of the neck)
 *   rho    = hypot(x, z)        (radius — 116 at the chain's centre line)
 *   y      = height offset      (stone thickness, ±1)
 * then
 *   yNew   = baseY − drop · front^1.35         (the drape)
 *   R      = bustRadius(yNew) + offset         (follows the bust)
 *   rho'   = R + y · kCross                     (stone faces outward)
 *   y'     = yNew − (rho − R0) · kCross         (chain thickness goes vertical)
 * ──────────────────────────────────────────────────────────────── */
const DRAPE = {
  baseY: 0.3,
  drop: 0.66,
  offset: 0.045,
  cross: 2.6, // enlarges the chain's cross-section so the stones read at bust scale
}

function drapeOntoBust(source) {
  source.updateMatrixWorld(true)

  const meshes = []
  source.traverse((o) => {
    if (o.isMesh) meshes.push(o)
  })

  // bake each mesh's world transform into its vertices, then rebuild them
  // under one clean group (the Sketchfab hierarchy carries its own transform)
  const flat = []
  const box = new THREE.Box3()
  meshes.forEach((o) => {
    const geo = o.geometry.clone()
    geo.applyMatrix4(o.matrixWorld)
    geo.computeBoundingBox()
    box.union(geo.boundingBox)
    flat.push({ geo, material: o.material })
  })

  const centre = box.getCenter(new THREE.Vector3())
  const size = box.getSize(new THREE.Vector3())
  const R0 = Math.max(size.x, size.z) / 2

  // the chain is modelled as a flat ring tilted a few degrees out of the XZ
  // plane — level it first so "y" is pure thickness and "rho" pure band width
  const tilt = Math.asin(Math.min(1, size.y / 2 / R0))
  flat.forEach(({ geo }) => {
    geo.rotateX(tilt)
    geo.computeBoundingBox()
    geo.computeBoundingSphere()
  })

  const meshMaterial = (name) => {
    const n = (name || '').toLowerCase()
    if (n.includes('diamond')) return diamondMaterial
    if (n.includes('metallo') || n.includes('metal')) return whiteGoldMaterial
    return null
  }

  const v = new THREE.Vector3()
  const group = new THREE.Group()

  flat.forEach(({ geo, material }) => {
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).sub(centre)

      const theta = Math.atan2(v.x, v.z)
      const rho = Math.hypot(v.x, v.z)
      const front = 0.5 + 0.5 * Math.cos(theta)

      const yNew = DRAPE.baseY - DRAPE.drop * Math.pow(front, 1.35)
      const R = bustRadiusAt(yNew) + DRAPE.offset
      const k = (R / R0) * DRAPE.cross

      const rhoNew = R + v.y * k
      const yOut = yNew - (rho - R0) * k

      pos.setXYZ(i, rhoNew * Math.sin(theta), yOut, rhoNew * Math.cos(theta))
    }
    pos.needsUpdate = true
    geo.deleteAttribute('normal')
    geo.computeVertexNormals()
    geo.computeBoundingSphere()

    const material2 = meshMaterial(material?.name) || material
    if (material2 && material2 !== diamondMaterial && material2 !== whiteGoldMaterial) {
      material2.side = THREE.FrontSide
      material2.needsUpdate = true
    }

    const mesh = new THREE.Mesh(geo, material2)
    mesh.castShadow = true
    mesh.receiveShadow = true
    group.add(mesh)
  })

  return group
}

// shared showroom materials for the imported rivière
// a faceted, fully reflective stone: cheap enough for a 100k-tri chain on a
// phone, and it still reads as a diamond under a bright HDRI
const diamondMaterial = new THREE.MeshPhysicalMaterial({
  color: '#ffffff',
  roughness: 0.015,
  metalness: 0,
  clearcoat: 1,
  clearcoatRoughness: 0.01,
  envMapIntensity: 3.6,
  ior: 2.6,
  reflectivity: 1,
  specularIntensity: 1,
  flatShading: true,
})

const whiteGoldMaterial = new THREE.MeshPhysicalMaterial({
  color: '#e4e0d6',
  roughness: 0.17,
  metalness: 1,
  clearcoat: 1,
  clearcoatRoughness: 0.12,
  envMapIntensity: 1.3,
})

/**
 * Loads `public/models/riviere.glb`, drapes it on the bust and returns it as
 * a scene graph the showroom can rotate, zoom and light like anything else.
 */
export function DrapedRiviere({ url }) {
  const gltf = useGLTF(url)

  const scene = useMemo(() => drapeOntoBust(gltf.scene.clone(true)), [gltf])

  return <primitive object={scene} />
}

/** generic un-draped GLB — kept for other future pieces */
export function GltfPiece({ url, size = 0.9, ...props }) {
  const gltf = useGLTF(url)

  const scene = useMemo(() => {
    const root = gltf.scene.clone(true)
    root.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true
        o.receiveShadow = true
      }
    })

    const box = new THREE.Box3().setFromObject(root)
    const centre = box.getCenter(new THREE.Vector3())
    const dims = box.getSize(new THREE.Vector3())
    const scale = size / Math.max(dims.x, dims.y, dims.z || 1)

    root.position.sub(centre)
    root.scale.setScalar(scale)
    root.position.y += 0.12
    return root
  }, [gltf, size])

  return <primitive object={scene} {...props} />
}

/**
 * True once `url` really exists — a dev server answers unknown paths with
 * index.html, so a plain 200 is not enough.
 */
export function useModelAvailable(url) {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || ''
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
