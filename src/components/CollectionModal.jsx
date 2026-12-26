import { useEffect, useRef, useState } from 'react'
import { X, ArrowRight } from 'lucide-react'
import ProductViewer from './ProductViewer'
import { environments, mannequins, products } from '../data/showroom'

/**
 * Product sheet for a single collection.
 * The left panel is the reusable 3D viewer: the piece on its mannequin,
 * 360° rotation, zoom, the six lighting environments and the angle presets.
 * Escape closes, the backdrop closes.
 */
export default function CollectionModal({ collection, onClose }) {
  const closeRef = useRef(null)
  const [envId, setEnvId] = useState(environments[0].id)

  const env = environments.find((e) => e.id === envId) ?? environments[0]
  const product = products.find((p) => p.id === collection?.id) ?? null

  useEffect(() => {
    if (!collection) return undefined

    document.body.classList.add('is-locked')
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [collection, onClose])

  if (!collection) return null

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button
        type="button"
        className="modal__backdrop"
        onClick={onClose}
        aria-label="Close collection"
        tabIndex={-1}
      />

      <div className="modal__panel" style={{ '--tone': collection.tone }}>
        <button
          type="button"
          ref={closeRef}
          className="modal__close"
          onClick={onClose}
          aria-label="Close collection"
        >
          <X size={20} strokeWidth={1.3} />
        </button>

        <div className="modal__media">
          {product ? (
            <ProductViewer
              product={product}
              env={env}
              onEnvChange={setEnvId}
              fallbackImage={collection.image}
            />
          ) : (
            <img src={collection.image} alt={`${collection.name} — ${collection.tag}`} />
          )}
        </div>

        <div className="modal__copy">
          <p className="eyebrow eyebrow--plain">Collection {collection.index}</p>
          <h3 id="modal-title" className="modal__title">
            {collection.name}
          </h3>
          <p className="modal__tag">{collection.tag}</p>
          <p className="modal__line">{collection.line}</p>
          <p className="modal__body">{collection.body}</p>

          {product && (
            <>
              <p className="modal__piece">
                In the 3D showroom: <strong>{product.name}</strong>
              </p>
              <dl className="modal__specs">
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
            </>
          )}

          <p className="modal__note">{collection.note}</p>

          <a className="btn btn--outline modal__cta" href="#contact" onClick={onClose}>
            Enquire about {collection.name}
            <ArrowRight size={15} strokeWidth={1.4} aria-hidden="true" />
          </a>

          {product && (
            <p className="modal__credit">
              {product.credit
                ? product.credit
                : 'Demonstration model — geometry built in code for this concept, not a scanned or photographed piece.'}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
