import { lazy, Suspense } from 'react'
import { MoreHorizontal } from 'lucide-react'
import Reveal from './Reveal'
import SceneBoundary from './SceneBoundary'
import { useHasWebGL } from '../hooks/useHasWebGL'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useInView } from '../hooks/useInView'
import { craftSteps } from '../data/content'
import './Craftsmanship.css'

const GemScene = lazy(() => import('../three/GemScene'))

export default function Craftsmanship() {
  const webgl = useHasWebGL()
  const reduced = useReducedMotion()
  const [stageRef, stageInView] = useInView({ threshold: 0.02, rootMargin: '0px', once: false })

  return (
    <section
      id="craftsmanship"
      className="craft section section--dark grain"
      aria-labelledby="craft-title"
    >
      <div className="container">
        <header className="craft__head">
          <div>
            <Reveal as="p" className="eyebrow">
              Craftsmanship
            </Reveal>
            <Reveal as="h2" id="craft-title" className="craft__title" delay={70}>
              Slow hands, <em>sharp eyes.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="craft__lede" delay={130}>
            Four things we will not compromise on — and a stone you can turn over in your own
            hands before you ever hold one of ours.
          </Reveal>
        </header>

        <div className="craft__grid">
          <div className="craft__stage" ref={stageRef}>
            <SceneBoundary fallback="/images/col-beyond.jpg" className="craft__fallback">
              <Suspense fallback={<img className="craft__fallback" src="/images/col-beyond.jpg" alt="" />}>
                {webgl ? (
                  <GemScene reduced={reduced} active={stageInView} />
                ) : (
                  <img className="craft__fallback" src="/images/col-beyond.jpg" alt="" />
                )}
              </Suspense>
            </SceneBoundary>
            <p className="craft__hint">
              <MoreHorizontal size={16} strokeWidth={1.2} aria-hidden="true" />
              Drag to turn the stone
            </p>
          </div>

          <ol className="craft__steps">
            {craftSteps.map((step, i) => (
              <Reveal as="li" key={step.step} className="craft__step" delay={i * 80}>
                <span className="craft__step-num">{step.step}</span>
                <div className="craft__step-copy">
                  <h3 className="craft__step-title">{step.title}</h3>
                  <p className="craft__step-body">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal variant="mask" className="craft__band">
          <img
            src="/images/craft-wide.jpg"
            alt="A jeweller's workbench with tools, bowls and gold findings"
            width="1600"
            height="1067"
            loading="lazy"
            decoding="async"
          />
          <span className="craft__band-veil" aria-hidden="true" />
          <figcaption>
            <span>The workbench</span>
            <span>Twelve pairs of hands, one piece</span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  )
}
