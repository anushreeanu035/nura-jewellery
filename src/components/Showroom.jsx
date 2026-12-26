import { useCallback, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import ProductGlyph from './ProductGlyph'
import ProductViewer from './ProductViewer'
import { environments, mannequins, products, productImage } from '../data/showroom'
import { useInView } from '../hooks/useInView'
import './Showroom.css'

export default function Showroom() {
  const [activeRef, inView] = useInView({ threshold: 0.02, rootMargin: '400px 0px', once: false })

  const [productId, setProductId] = useState(products[0].id)
  const [envId, setEnvId] = useState(environments[0].id)

  const product = products.find((p) => p.id === productId) ?? products[0]
  const env = environments.find((e) => e.id === envId) ?? environments[0]

  /* the viewer owns its own stage element — let the observer watch it */
  const onStageRef = useCallback(
    (el) => {
      activeRef.current = el
    },
    [activeRef],
  )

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
                onClick={() => setProductId(p.id)}
                aria-pressed={p.id === productId}
                title={p.name}
              >
                <ProductGlyph kind={p.glyph} />
                <span className="showroom__thumb-name">{p.name}</span>
              </button>
            ))}
          </div>

          {/* stage */}
          <ProductViewer
            product={product}
            env={env}
            onEnvChange={setEnvId}
            onStageRef={onStageRef}
            mount={inView}
            active={inView}
            fallbackImage={productImage(product.id)}
          />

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
                <dt>Mannequin</dt>
                <dd>{mannequins[product.form]}</dd>
              </div>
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
              {product.credit
                ? product.credit
                : 'Demonstration model — geometry built in code for this concept, not a scanned or photographed piece.'}
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
