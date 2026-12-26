import { ArrowUp } from 'lucide-react'
import { InstagramIcon, FacebookIcon, YoutubeIcon } from './SocialIcons'
import { navLinks, collections } from '../data/collections'
import './Footer.css'

const socials = [
  { label: 'Instagram', href: '#', Icon: InstagramIcon },
  { label: 'Facebook', href: '#', Icon: FacebookIcon },
  { label: 'YouTube', href: '#', Icon: YoutubeIcon },
]

export default function Footer() {
  return (
    <footer id="contact" className="footer grain">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__mark">Nūra</p>
            <p className="footer__sub">Fine Jewellery</p>
            <p className="footer__line">
              Heirloom craft, contemporary silhouettes — drawn, cast and set by hand, in small
              batches.
            </p>
            <a className="btn btn--ghost footer__cta" href="mailto:hello@nura.example">
              Book a viewing
              <ArrowUp size={15} strokeWidth={1.4} aria-hidden="true" />
            </a>
          </div>

          <nav className="footer__col" aria-label="Explore">
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Collections">
            <h3 className="footer__heading">Collections</h3>
            <ul className="footer__list footer__list--two">
              {collections.slice(0, 6).map((collection) => (
                <li key={collection.id}>
                  <a href="#collections">{collection.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__list">
              <li>
                <a href="mailto:hello@nura.example">hello@nura.example</a>
              </li>
              <li>
                <a href="tel:+910000000000">+91 00000 00000</a>
              </li>
              <li>By appointment — Jaipur &amp; Mumbai</li>
            </ul>

            <ul className="footer__social">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} aria-label={label}>
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="footer__disclaimer">
          Independent portfolio concept. Nūra is a fictional brand; this site is not affiliated
          with, endorsed by or connected to Titan Company Limited. All brand names, collections
          and copy are original, and photography is used under free-to-use licences (see
          CREDITS.md).
        </p>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Nūra. All rights reserved.</p>
          <p>Front-end portfolio piece</p>
        </div>
      </div>
    </footer>
  )
}
