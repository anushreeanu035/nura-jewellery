import { Target, Sprout, Hourglass, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import { standard } from '../data/content'
import './Standard.css'

const icons = { Target, Sprout, Hourglass, Sparkles }

export default function Standard() {
  return (
    <section id="standard" className="standard section" aria-labelledby="standard-title">
      <div className="container">
        <div className="standard__head">
          <div>
            <Reveal as="p" className="eyebrow">
              Our Philosophy
            </Reveal>
            <Reveal as="h2" id="standard-title" className="standard__title" delay={70}>
              The standard, <em>kept quiet.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="standard__lede" delay={130}>
            Quality, innovation, creativity, craftsmanship and design. Five words that mean
            nothing until somebody writes them down — so here are four rules we can be held to.
          </Reveal>
        </div>

        <ul className="standard__list">
          {standard.map((item, i) => {
            const Icon = icons[item.icon] ?? Sparkles
            return (
              <Reveal as="li" key={item.title} className="standard__item" delay={i * 90}>
                <div className="standard__item-top">
                  <span className="standard__numeral">{item.numeral}</span>
                  <span className="standard__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.1} />
                  </span>
                </div>
                <h3 className="standard__name">{item.title}</h3>
                <p className="standard__body">{item.body}</p>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
