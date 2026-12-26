import { lazy, Suspense } from 'react'
import { ArrowRight } from 'lucide-react'
import SceneBoundary from './SceneBoundary'
import { useHasWebGL } from '../hooks/useHasWebGL'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useInView } from '../hooks/useInView'
import './Hero.css'

const RingScene = lazy(() => import('../three/RingScene'))

const words = ['Adorn', 'Your', 'Story']

export default function Hero() {
  const webgl = useHasWebGL()
  const reduced = useReducedMotion()
  const [stageRef, stageInView] = useInView({ threshold: 0.02, rootMargin: '0px', once: false })

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <img
          className="hero__img"
          src="/images/hero.jpg"
          alt=""
          width="2400"
          height="1350"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__veil" />
      </div>

      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">Fine jewellery · handcrafted in India</p>

          <h1 id="hero-title" className="hero__title">
            {words.map((word, i) => (
              <span className="hero__word-wrap" key={word}>
                <span
                  className={`hero__word ${i === words.length - 1 ? 'hero__word--em' : ''}`}
                  style={{ '--i': i }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero__lede">
            A small atelier of goldsmiths and gem-setters, making heirloom-worthy pieces for
            the life you are actually living — quiet, deliberate, hand-finished, and made to
            be worn every day.
          </p>

          <div className="hero__actions">
            <a className="btn btn--light" href="#collections">
              Explore Collections
              <ArrowRight size={15} strokeWidth={1.4} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#craftsmanship">
              Our Craft
            </a>
          </div>
        </div>

        <div className="hero__stage" ref={stageRef}>
          <SceneBoundary fallback="/images/col-blaze.jpg" className="hero__fallback">
            <Suspense fallback={<img className="hero__fallback" src="/images/col-blaze.jpg" alt="" />}>
              {webgl ? (
                <RingScene reduced={reduced} active={stageInView} />
              ) : (
                <img className="hero__fallback" src="/images/col-blaze.jpg" alt="" />
              )}
            </Suspense>
          </SceneBoundary>
        </div>
      </div>

      <a className="hero__scroll" href="#story" aria-label="Scroll to our story">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}
