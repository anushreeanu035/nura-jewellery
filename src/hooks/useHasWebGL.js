import { useMemo } from 'react'

/** Cheap capability check so a missing GPU degrades to a still image. */
export function hasWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

export function useHasWebGL() {
  return useMemo(() => hasWebGL(), [])
}
