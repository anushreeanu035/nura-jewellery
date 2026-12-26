import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import './EditorialCta.css'

export default function EditorialCta() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta__media" aria-hidden="true">
        <img
          src="/images/editorial.jpg"
          alt=""
          width="1600"
          height="1600"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="cta__veil" aria-hidden="true" />

      <div className="container cta__inner">
        <Reveal as="p" className="eyebrow">
          The House
        </Reveal>
        <Reveal as="h2" id="cta-title" className="cta__title" delay={80}>
          Made to be <em>remembered.</em>
        </Reveal>
        <Reveal as="p" className="cta__lede" delay={140}>
          Twelve collections, one standard. Browse the gallery, then come and see the weight of
          it in person.
        </Reveal>
        <Reveal as="div" className="cta__actions" delay={200}>
          <a className="btn btn--light" href="#collections">
            Explore More
            <ArrowRight size={15} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
