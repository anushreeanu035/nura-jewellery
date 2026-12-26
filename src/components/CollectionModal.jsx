import { useEffect, useRef } from 'react'
import { X, ArrowRight } from 'lucide-react'

/** Detail sheet for a single collection. Escape closes, backdrop closes. */
export default function CollectionModal({ collection, onClose }) {
  const closeRef = useRef(null)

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
          <img src={collection.image} alt={`${collection.name} — ${collection.tag}`} />
        </div>

        <div className="modal__copy">
          <p className="eyebrow eyebrow--plain">Collection {collection.index}</p>
          <h3 id="modal-title" className="modal__title">
            {collection.name}
          </h3>
          <p className="modal__tag">{collection.tag}</p>
          <p className="modal__line">{collection.line}</p>
          <p className="modal__body">{collection.body}</p>
          <p className="modal__note">{collection.note}</p>

          <a className="btn btn--outline modal__cta" href="#contact" onClick={onClose}>
            Enquire about {collection.name}
            <ArrowRight size={15} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
