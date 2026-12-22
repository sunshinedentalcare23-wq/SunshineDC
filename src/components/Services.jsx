import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Sparkles,
  Smile,
  AlignCenter,
  Activity,
  Gem,
  Bone,
  Home,
  X,
  Check,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { clinic } from '../data/clinic'

const ICONS = {
  sparkle: Sparkles,
  smile: Smile,
  braces: AlignCenter,
  rct: Activity,
  crown: Gem,
  implant: Bone,
  home: Home,
}

const ease = [0.22, 1, 0.36, 1]

export default function Services({ onBook }) {
  const [activeId, setActiveId] = useState(null)
  const active = clinic.services.find((s) => s.id === activeId) || null

  useEffect(() => {
    if (!active) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveId(null)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-head">
          <span className="eyebrow">Our Treatments</span>
          <h2 className="section-title">Services &amp; Transparent Pricing</h2>
          <p>
            Clear rates from Sunshine Dental Care. Tap a treatment to see what we do —
            final plan confirmed with {clinic.doctor.name}. Explore{' '}
            <a href="#results">real before &amp; after results</a> or{' '}
            <a href="#faq">common questions</a> before you{' '}
            <a href="#contact">book an appointment</a>.
          </p>
        </div>

        <div className="services-grid">
          {clinic.services.map((s) => {
            const Icon = ICONS[s.icon] || Sparkles
            return (
              <article key={s.id} className="service-card">
                <div
                  className="service-card-bg"
                  style={{ backgroundImage: `url(${s.image})` }}
                  aria-hidden
                />
                <div className="service-card-veil" aria-hidden />
                <div className="service-card-body">
                  <div className="service-card-top">
                    <span className="service-icon" aria-hidden>
                      <Icon size={20} />
                    </span>
                    <span className="service-price">{s.price}</span>
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.note}</p>
                  <span className="service-cta" aria-hidden>
                    Learn more
                    <ArrowRight size={15} />
                  </span>
                </div>
                <button
                  type="button"
                  className="service-card-open"
                  aria-label={`${s.name}, ${s.price}. Open treatment details.`}
                  onClick={() => setActiveId(s.id)}
                />
              </article>
            )
          })}
        </div>
        <p className="services-fee-note">
          Consultation fee: <strong>{clinic.consultationFee}</strong>
          <span> — charged separately from treatment costs.</span>
        </p>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="svc-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveId(null)}
          >
            <motion.div
              className="svc-lightbox-panel"
              initial={{ opacity: 0, y: 22, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.4, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="svc-lightbox-close"
                onClick={() => setActiveId(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div
                className="svc-lightbox-media"
                style={{ backgroundImage: `url(${active.image})` }}
              >
                <div className="svc-lightbox-media-veil" />
                <span className="svc-lightbox-price">{active.price}</span>
              </div>

              <div className="svc-lightbox-copy">
                <span className="svc-lightbox-tag">Treatment</span>
                <h3>{active.name}</h3>
                <p>{active.detail || active.note}</p>

                {active.includes?.length > 0 && (
                  <ul className="svc-lightbox-list">
                    {active.includes.map((item) => (
                      <li key={item}>
                        <Check size={14} />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="svc-lightbox-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setActiveId(null)
                      onBook?.(active.name)
                    }}
                  >
                    Book {active.name}
                    <span className="btn-arrow">
                      <ArrowRight size={16} />
                    </span>
                  </button>
                  <a
                    className="btn btn-ghost"
                    href={`${clinic.whatsappUrl}?text=${encodeURIComponent(
                      `Hi ${clinic.clinicName}! I'd like to know more about ${active.name}.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
