import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  Move3d,
} from 'lucide-react'
import Reveal from './Reveal'
import SceneBoundary from './SceneBoundary'
import ProductGlyph from './ProductGlyph'
import { environments, products } from '../data/showroom'
import { useHasWebGL } from '../hooks/useHasWebGL'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useInView } from '../hooks/useInView'
import './Showroom.css'

const ShowroomScene = lazy(() => import('../three/showroom/ShowroomScene'))

const IDLE_MS = 2600

export default function Showroom() {
  const webgl = useHasWebGL()
  const reduced = useReducedMotion()
  const [stageRef, inView] = useInView({ threshold: 0, rootMargin: '500px 0px' })
  const [activeRef, active] = useInView({ threshold: 0.02, rootMargin: '0px', once: false })
  const setStage = useCallback((el) => {
    stageRef.current = el
    activeRef.current = el
  }, [stageRef, activeRef])

  const [productId, setProductId] = useState(products[0].id)
  const [envId, setEnvId] = useState(environments[0].id)
  const [command, setCommand] = useState(null)
  const [autoRotate, setAutoRotate] = useState(!reduced)
  const [full, setFull] = useState(false)

  const idleTimer = useRef(null)

  const product = products.find((p) => p.id === productId) ?? products[0]
  const env = environments.find((e) => e.id === envId) ?? environments[0]

  /* auto-rotation pauses while the visitor is dragging, then resumes */
  const handleInteract = useCallback(() => {
    setAutoRotate(false)
    window.clearTimeout(idleTimer.current)
    idleTimer.current = window.setTimeout(() => setAutoRotate(true), IDLE_MS)
  }, [])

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

  const send = (type) => setCommand({ type, at: Date.now() })

  const pickProduct = (id) => {
    setProductId(id)
    window.clearTimeout(idleTimer.current)
    setAutoRotate(!reduced)
  }

  return (
    <section id="showroom" className="showroom section section--dark grain" aria-labelledby="showroom-title">
      <div className="container">
        <header className="showroom__head">
          <div>
            <Reveal as="p" className="eyebrow">
              The 360° Showroom
            </Reveal>
            <Reveal as="h2" id="showroom-title" className="showroom__title" delay={70}>
              Turn every piece <em>in your hand.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="showroom__lede" delay={130}>
            Real-time 3D, not a slideshow: drag to turn a piece all the way round, zoom into the
            stone, and switch the light to see how the gold behaves from noon to candlelight.
          </Reveal>
        </header>

        <Reveal className="showroom__frame" delay={60}>
          {/* product rail */}
          <div className="showroom__rail" role="group" aria-label="Choose a piece">
            {products.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`showroom__thumb ${p.id === productId ? 'is-active' : ''}`}
                onClick={() => pickProduct(p.id)}
                aria-pressed={p.id === productId}
                title={p.name}
              >
                <ProductGlyph kind={p.glyph} />
                <span className="showroom__thumb-name">{p.name}</span>
              </button>
            ))}
          </div>

          {/* stage */}
          <div
            className="showroom__stage"
            ref={setStage}
            style={{ background: env.background }}
            tabIndex={-1}
          >
            <SceneBoundary
              fallback="/images/col-blaze.jpg"
              className="showroom__fallback"
            >
              {inView && webgl ? (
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
                  <span>{webgl ? 'Loading the viewer…' : '3D viewing needs WebGL — showing a still image.'}</span>
                </div>
              )}
            </SceneBoundary>

            <div className="showroom__top">
              <span className="showroom__badge">{env.label}</span>
              <div className="showroom__tools">
                <button type="button" onClick={() => send('reset')} aria-label="Reset view" title="Reset view">
                  <RotateCcw size={17} strokeWidth={1.4} />
                </button>
                <button
                  type="button"
                  onClick={toggleFull}
                  aria-label={full ? 'Exit full screen' : 'Full screen'}
                  title={full ? 'Exit full screen' : 'Full screen'}
                >
                  {full ? <Minimize2 size={17} strokeWidth={1.4} /> : <Maximize2 size={17} strokeWidth={1.4} />}
                </button>
              </div>
            </div>

            <div className="showroom__zoom">
              <button type="button" onClick={() => send('zoomIn')} aria-label="Zoom in" title="Zoom in">
                <Plus size={17} strokeWidth={1.4} />
              </button>
              <button type="button" onClick={() => send('zoomOut')} aria-label="Zoom out" title="Zoom out">
                <Minus size={17} strokeWidth={1.4} />
              </button>
            </div>

            <p className="showroom__hint">
              <Move3d size={15} strokeWidth={1.3} aria-hidden="true" />
              Drag to rotate · scroll or pinch to zoom
            </p>

            {/* environment selector */}
            <div className="showroom__envs" role="group" aria-label="Lighting environment">
              {environments.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  className={`showroom__env ${e.id === envId ? 'is-active' : ''}`}
                  onClick={() => setEnvId(e.id)}
                  aria-pressed={e.id === envId}
                  aria-label={e.label}
                  title={e.blurb}
                >
                  <span className="showroom__swatch" style={{ background: e.swatch }} aria-hidden="true" />
                  <span className="showroom__env-name">{e.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* details */}
          <aside className="showroom__panel" aria-live="polite">
            <p className="eyebrow eyebrow--plain showroom__panel-eyebrow">
              Piece {products.indexOf(product) + 1} / {products.length}
            </p>
            <h3 className="showroom__name">{product.name}</h3>
            <p className="showroom__tag">{product.tag}</p>
            <p className="showroom__desc">{product.description}</p>

            <dl className="showroom__specs">
              <div>
                <dt>Materials</dt>
                <dd>{product.materials.join(' · ')}</dd>
              </div>
              <div>
                <dt>Gemstone</dt>
                <dd>{product.gemstone}</dd>
              </div>
              <div>
                <dt>Lighting</dt>
                <dd>{env.label}</dd>
              </div>
            </dl>

            <a className="btn btn--ghost showroom__cta" href="#contact">
              Enquire
              <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
            </a>

            <p className="showroom__note">
              Demonstration model — geometry built in code for this concept, not a scanned or
              photographed piece.
            </p>
            {product.id === 'aeterna' && (
              <p className="showroom__credit">
                Necklace model: “Tennis Chain” by Graphetta (CC BY 4.0), re-draped and re-lit in
                this viewer.
              </p>
            )}
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
