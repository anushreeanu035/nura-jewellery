import { useCallback, useState } from 'react'
import Reveal from './Reveal'
import CollectionCard from './CollectionCard'
import CollectionModal from './CollectionModal'
import { collections } from '../data/collections'
import './Collections.css'

/** Index positions that take two columns on wide screens. */
const FEATURED = new Set([0, 7])

export default function Collections() {
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])

  return (
    <section id="collections" className="collections section" aria-labelledby="collections-title">
      <div className="container">
        <header className="collections__head">
          <div className="collections__headline">
            <Reveal as="p" className="eyebrow">
              Featured Collections
            </Reveal>
            <Reveal as="h2" id="collections-title" className="collections__title" delay={70}>
              Twelve ways <em>to wear gold.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="collections__intro" delay={130}>
            Every collection has its own bench, its own hand and its own idea of what jewellery
            should say — from milestone solitaires to jasmine cast in gold.
          </Reveal>
        </header>

        <ul className="collections__grid">
          {collections.map((collection, i) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              featured={FEATURED.has(i)}
              delay={(i % 3) * 80}
              onOpen={setActive}
            />
          ))}
        </ul>

        <Reveal as="p" className="collections__footnote" delay={80}>
          Every piece is made to order. Allow four to six weeks at the bench.
        </Reveal>
      </div>

      <CollectionModal collection={active} onClose={close} />
    </section>
  )
}
