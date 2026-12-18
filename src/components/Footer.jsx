import { ArrowRight, MessageCircle } from 'lucide-react'
import { clinic } from '../data/clinic'

const COLS = {
  COMPANY: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Home Visit', href: '#home-service' },
    { label: 'About Us', href: '#about' },
    { label: 'Dentist', href: '#doctor' },
  ],
  VISIT: [
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
    { label: 'WhatsApp', href: clinic.whatsappUrl },
    { label: 'Call Now', href: `tel:${clinic.phoneTel}` },
  ],
}

export default function Footer({ onOpenPrivacy, onOpenTerms }) {
  const waIntro = encodeURIComponent(
    `Hi ${clinic.clinicName}! I'd like to know more about your dental services.`,
  )

  return (
    <footer className="connect">
      <div className="container">
        <div className="connect-grid">
          <h2>
            Your Smile Matters
            <br />
            Connect With Us Today
          </h2>
          <div>
            <p style={{ color: 'var(--ink-muted)', maxWidth: '46ch' }}>
              Prefer WhatsApp? Message us anytime during clinic hours — we reply fastest there.
            </p>
            <a
              className="btn btn-primary footer-wa-btn"
              href={`${clinic.whatsappUrl}?text=${waIntro}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
              <span className="btn-arrow">
                <MessageCircle size={16} />
              </span>
            </a>
            <p style={{ marginTop: '0.85rem', fontSize: '0.9rem', fontWeight: 600 }}>
              <a href={`tel:${clinic.phoneTel}`}>{clinic.phoneDisplay}</a>
            </p>
          </div>
        </div>

        <div className="footer-wrap">
          <div className="connect-grid" style={{ marginBottom: '1.5rem' }}>
            <div>
              <p style={{ marginTop: 0, fontSize: '0.9rem', fontWeight: 600 }}>Follow Us</p>
              <div className="socials">
                <a href={clinic.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M14 13.5h2.5l.5-3H14v-1.8c0-.9.2-1.4 1.5-1.4H17V4.1C16.6 4 15.5 4 14.3 4 11.7 4 10 5.5 10 8.2V10.5H7.5v3H10V20h4v-6.5z" />
                  </svg>
                </a>
                <a href={clinic.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2z" />
                    <circle cx="17.2" cy="6.9" r="1.05" />
                    <path d="M16.5 3h-9A4.5 4.5 0 0 0 3 7.5v9A4.5 4.5 0 0 0 7.5 21h9a4.5 4.5 0 0 0 4.5-4.5v-9A4.5 4.5 0 0 0 16.5 3zm3 13.5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h9a3 3 0 0 1 3 3v9z" />
                  </svg>
                </a>
                <a href={clinic.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden>
                    <path d="M16.7 3c.2 1.5 1 2.8 2.2 3.7.7.5 1.5.8 2.4.9v3.1a8.7 8.7 0 0 1-4.6-1.4v6.1a6 6 0 1 1-5.2-5.9v3.2a2.9 2.9 0 1 0 2.1 2.8V3h3.1z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="footer-links">
              {Object.entries(COLS).map(([title, items]) => (
                <div key={title}>
                  <h5>{title}</h5>
                  {items.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      {...(item.href.startsWith('http')
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <p className="footer-watermark" aria-hidden>
            {clinic.brand}
          </p>

          <div className="footer-bottom">
            <p>©2026 All Rights Reserved</p>
            <div className="footer-legal">
              <button type="button" onClick={onOpenPrivacy}>Privacy Policy</button>
              <span aria-hidden>·</span>
              <button type="button" onClick={onOpenTerms}>Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
