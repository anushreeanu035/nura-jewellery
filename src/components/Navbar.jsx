import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks } from '../data/collections'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)

    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner container">
        <a className="nav__brand" href="#home" aria-label="Nūra — back to top">
          <span className="nav__brand-mark">Nūra</span>
          <span className="nav__brand-sub">Fine Jewellery</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} className="nav__link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__cta" href="#contact">
            Enquire
            <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="nav__toggle"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} strokeWidth={1.2} /> : <Menu size={22} strokeWidth={1.2} />}
        </button>
      </div>

      <div id="mobile-menu" className={`nav__mobile ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="nav__mobile-links" aria-label="Mobile">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="nav__mobile-link"
              style={{ '--i': i }}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              <span className="nav__mobile-index">0{i + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav__mobile-foot">
          <p>Jaipur · Mumbai · By appointment</p>
          <a href="mailto:hello@nura.example">hello@nura.example</a>
        </div>
      </div>
    </header>
  )
}
