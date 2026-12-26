import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

/**
 * One collection tile: photograph, name, one line, and a pointer-led tilt
 * so the grid has depth without a single JavaScript animation frame.
 */
export default function CollectionCard({ collection, featured = false, delay = 0, onOpen }) {
  const handleMove = (event) => {
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`)
  }

  const handleLeave = (event) => {
    const el = event.currentTarget
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }

  return (
    <Reveal
      as="li"
      className={`card ${featured ? 'card--featured' : ''}`}
      delay={delay}
      style={{ '--tone': collection.tone }}
    >
      <button
        type="button"
        className="card__button"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={() => onOpen(collection)}
        aria-label={`${collection.name} — ${collection.tag}. View collection.`}
      >
        <span className="card__media">
          <img
            src={collection.image}
            alt=""
            width="1000"
            height="1250"
            loading="lazy"
            decoding="async"
          />
          <span className="card__veil" aria-hidden="true" />
        </span>

        <span className="card__index" aria-hidden="true">
          {collection.index}
        </span>

        <span className="card__body">
          <span className="card__tag">{collection.tag}</span>
          <span className="card__name">{collection.name}</span>
          <span className="card__line">{collection.line}</span>
          <span className="card__more">
            View collection
            <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
          </span>
        </span>

        <span className="card__glow" aria-hidden="true" />
      </button>
    </Reveal>
  )
}
