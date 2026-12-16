import { Phone } from 'lucide-react'
import { clinic } from '../data/clinic'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#home-service', label: 'Home Visit' },
  { href: '#results', label: 'Results' },
  { href: '#about', label: 'About Us' },
  { href: '#reviews', label: 'Testimonial' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ active = 'Home', onOpenChat, mobileOpen, setMobileOpen }) {
  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="Primary">
          <a href="#home" className="logo">
            <img src="/images/Logo.webp" alt={clinic.brand} className="logo-img" />
          </a>

          <div className="nav-links">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={active === link.label ? 'active' : undefined}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a href="#contact" className="btn btn-primary nav-cta">
            <Phone size={15} />
            Book a Call
          </a>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </nav>
      </header>

      <div className={`mobile-nav${mobileOpen ? ' open' : ''}`} onClick={() => setMobileOpen(false)}>
        <div className="mobile-nav-panel" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="btn btn-primary" onClick={() => setMobileOpen(false)}>
            Close
          </button>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary" style={{ marginTop: '1rem', justifyContent: 'center' }} onClick={() => setMobileOpen(false)}>
            Book a Call
          </a>
          <button
            type="button"
            className="btn btn-white"
            style={{ marginTop: '0.5rem', justifyContent: 'center' }}
            onClick={() => {
              setMobileOpen(false)
              onOpenChat?.()
            }}
          >
            Chat with Assistant
          </button>
        </div>
      </div>
    </>
  )
}
