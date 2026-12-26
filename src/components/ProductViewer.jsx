import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Maximize2, Minimize2, Minus, Move3d, Plus, RotateCcw } from 'lucide-react'
import SceneBoundary from './SceneBoundary'
import { useHasWebGL } from '../hooks/useHasWebGL'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { environments } from '../data/showroom'
import './Showroom.css'
import './ProductViewer.css'

const ShowroomScene = lazy(() => import('../three/showroom/ShowroomScene'))

const IDLE_MS = 2600

/** quick viewing angles — a yaw around the piece, in degrees from the default framing */
const VIEWS = [
  { id: 'front', label: 'Front', angle: 0 },
  { id: 'side', label: 'Side', angle: 90 },
  { id: 'back', label: 'Back', angle: 180 },
]

/**
 * The reusable 3D viewer for a single jewellery piece.
 *
 * Used by the 360° showroom and by the product sheet that opens from every
 * collection card. It owns everything that belongs to looking at a piece —
 * the canvas, the six lighting environments, zoom, angle presets, reset,
 * full screen and the idle auto-rotation — while the caller owns which
 * piece and which environment are showing.
 */
export default function ProductViewer({
  product,
  env,
  onEnvChange,
  onStageRef,
  mount = true,
  active = true,
  fallbackImage,
}) {
  const webgl = useHasWebGL()
  const reduced = useReducedMotion()
  const [command, setCommand] = useState(null)
  const [autoRotate, setAutoRotate] = useState(!reduced)
  const [view, setView] = useState('front')
  const [full, setFull] = useState(false)

  const stageRef = useRef(null)
  const idleTimer = useRef(null)

  const setStage = useCallback(
    (el) => {
      stageRef.current = el
      if (typeof onStageRef === 'function') onStageRef(el)
      else if (onStageRef) onStageRef.current = el
    },
    [onStageRef],
  )

  /* a drag pauses the turntable, then it picks itself back up */
  const handleInteract = useCallback(() => {
    setAutoRotate(false)
    setView(null)
    window.clearTimeout(idleTimer.current)
    idleTimer.current = window.setTimeout(() => setAutoRotate(true), IDLE_MS)
  }, [])

  useEffect(() => {
    setAutoRotate(!reduced)
    setView('front')
  }, [product.id, reduced])

  useEffect(() => {
    if (reduced) setAutoRotate(false)
    return () => window.clearTimeout(idleTimer.current)
  }, [reduced])

  /* full screen */
  useEffect(() => {
    const onChange = () => setFull(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleFull = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.()
    } else {
      stageRef.current?.requestFullscreen?.()
    }
  }

  const send = (type, extra) => setCommand({ type, ...extra, at: Date.now() })

  const resetView = () => {
    setView('front')
    setAutoRotate(!reduced)
    window.clearTimeout(idleTimer.current)
    send('reset')
  }

  const pickView = (v) => {
    setView(v.id)
    setAutoRotate(false)
    window.clearTimeout(idleTimer.current)
    send('view', { angle: v.angle })
  }

  return (
    <div
      className="showroom__stage pview"
      ref={setStage}
      style={{ background: env.background }}
      tabIndex={-1}
    >
      {webgl ? (
        <SceneBoundary fallback={fallbackImage} alt={product.name} className="showroom__fallback">
          {mount ? (
            <Suspense
              fallback={
                <div className="showroom__loading">
                  <span>Warming the studio…</span>
                </div>
              }
            >
              <ShowroomScene
                product={product}
                env={env}
                command={command}
                autoRotate={autoRotate && !reduced}
                onUserInteract={handleInteract}
                active={active}
              />
            </Suspense>
          ) : (
            <div className="showroom__loading">
              <span>Loading the viewer…</span>
            </div>
          )}
        </SceneBoundary>
      ) : fallbackImage ? (
        <img className="showroom__fallback" src={fallbackImage} alt={product.name} />
      ) : (
        <div className="showroom__loading">
          <span>3D viewing needs WebGL — showing a still image.</span>
        </div>
      )}

      <div className="showroom__top">
        <span className="showroom__badge">{env.label}</span>
        <div className="showroom__tools">
          <button type="button" onClick={resetView} aria-label="Reset view" title="Reset view">
            <RotateCcw size={17} strokeWidth={1.4} />
          </button>
          <button
            type="button"
            onClick={toggleFull}
            aria-label={full ? 'Exit full screen' : 'Full screen'}
            title={full ? 'Exit full screen' : 'Full screen'}
          >
            {full ? (
              <Minimize2 size={17} strokeWidth={1.4} />
            ) : (
              <Maximize2 size={17} strokeWidth={1.4} />
            )}
          </button>
        </div>
      </div>

      <div className="pview__views" role="group" aria-label="Viewing angle">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            className={`pview__view ${view === v.id ? 'is-active' : ''}`}
            onClick={() => pickView(v)}
            aria-pressed={view === v.id}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="showroom__zoom">
        <button type="button" onClick={() => send('zoomIn')} aria-label="Zoom in" title="Zoom in">
          <Plus size={17} strokeWidth={1.4} />
        </button>
        <button
          type="button"
          onClick={() => send('zoomOut')}
          aria-label="Zoom out"
          title="Zoom out"
        >
          <Minus size={17} strokeWidth={1.4} />
        </button>
      </div>

      <p className="showroom__hint">
        <Move3d size={15} strokeWidth={1.3} aria-hidden="true" />
        Drag to rotate · scroll or pinch to zoom
      </p>

      <div className="showroom__envs" role="group" aria-label="Lighting environment">
        {environments.map((e) => (
          <button
            key={e.id}
            type="button"
            className={`showroom__env ${e.id === env.id ? 'is-active' : ''}`}
            onClick={() => onEnvChange?.(e.id)}
            aria-pressed={e.id === env.id}
            aria-label={e.label}
            title={e.blurb}
          >
            <span className="showroom__swatch" style={{ background: e.swatch }} aria-hidden="true" />
            <span className="showroom__env-name">{e.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
