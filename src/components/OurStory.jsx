import Reveal from './Reveal'
import { storyMarks } from '../data/content'
import './OurStory.css'

export default function OurStory() {
  return (
    <section id="story" className="story section" aria-labelledby="story-title">
      <div className="container story__grid">
        <div className="story__media">
          <Reveal variant="mask" className="story__frame">
            <img
              src="/images/story.jpg"
              alt="A goldsmith's hands working at a bench scattered with gold findings"
              width="1000"
              height="1250"
              loading="lazy"
              decoding="async"
            />
            <span className="story__frame-line" aria-hidden="true" />
          </Reveal>

          <Reveal variant="mask" delay={220} className="story__inset">
            <img
              src="/images/craft.jpg"
              alt="Hands shaping gold at an anvil"
              width="1000"
              height="1250"
              loading="lazy"
              decoding="async"
            />
          </Reveal>

          <Reveal delay={260} className="story__caption">
            <span className="story__caption-rule" aria-hidden="true" />
            The bench, Jaipur — one stone at a time
          </Reveal>

          <svg className="story__seal" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path
                id="seal-path"
                d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
              />
            </defs>
            <text>
              <textPath href="#seal-path" startOffset="0">
                Nūra · fine jewellery · heirloom craft, kept quiet ·
              </textPath>
            </text>
          </svg>
        </div>

        <div className="story__copy">
          <Reveal as="p" className="eyebrow">
            Our Story
          </Reveal>

          <Reveal as="h2" id="story-title" className="story__title" delay={70}>
            The heirloom, <em>retold.</em>
          </Reveal>

          <Reveal as="p" className="lede story__lede" delay={130}>
            Every family keeps a box like the one this house began with — a few gold bangles, a
            grandmother’s pendant, a stone whose story nobody quite remembers.
          </Reveal>

          <div className="story__body">
            <Reveal as="p" delay={180}>
              We started with a question: how do you keep that weight and warmth without
              keeping the dust? Our answer was to go back to the bench — to draw by hand, carve
              in wax, cast in recycled 18k gold, and set every stone under a loupe, one at a
              time.
            </Reveal>
            <Reveal as="p" delay={230}>
              The techniques are deliberately old: chasing, granulation, kundan. The silhouettes
              are deliberately new — sharper, lighter, made to sit as easily with a plain white
              shirt as with a silk sari. That balance, between the heirloom and the everyday, is
              the whole of what we make.
            </Reveal>
          </div>

          <Reveal delay={280} className="story__sign">
            <span>— The Nūra Atelier</span>
          </Reveal>

          <Reveal delay={320} className="story__marks">
            {storyMarks.map((mark) => (
              <div className="story__mark" key={mark.label}>
                <span className="story__mark-label">{mark.label}</span>
                <span className="story__mark-value">{mark.value}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
