import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Star } from 'lucide-react'
import { clinic } from '../data/clinic'

function useCountUp(target, enabled, decimals = 0) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!enabled) return
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 1400)
      const eased = 1 - (1 - p) ** 3
      setValue(target * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, enabled])
  return decimals ? value.toFixed(decimals) : Math.floor(value)
}

function Stat({ value, suffix = '', label, decimals = 0 }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const n = useCountUp(value, on, decimals)
  return (
    <div className="stat" ref={ref}>
      <strong>
        {n}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  )
}

export default function TrustFeature() {
  return (
    <section className="trust" id="doctor">
      <div className="container">
        <div className="trust-row">
          <div className="trust-thumb">
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=400&q=80"
              alt="Happy patient smile after dental treatment"
            />
          </div>
          <div className="stats">
            <p className="stats-intro">Thousands Trust Us for Smiles!</p>
            <Stat value={98} suffix="%" label="Satisfaction Rate" />
            <Stat value={1} suffix="k+" label="Smiles Transformed" />
            <Stat value={4.9} suffix="*" label="Customer Rating" decimals={1} />
          </div>
        </div>

        <div className="feature">
          <div>
            <span className="eyebrow">Feature Treatment</span>
            <h2>How do we deliver advanced dental care for a healthier smile?</h2>
            <p>
              At {clinic.brand}, families in Clifton get clear plans for cleaning, braces, RCT,
              crowns and implants — with gentle chairside care from {clinic.doctor.name}. Compare{' '}
              <a href="#services">transparent prices</a>, see <a href="#results">real results</a>, or{' '}
              <a href="#contact">book a visit</a>.
            </p>
          </div>
          <div className="feature-visual">
            <img
              src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1100&q=80"
              alt="Modern dental operatory at Sunshine Dental Care Clifton"
            />
            <div className="metric-card">
              <ul>
                <li>
                  <span>Recommended Checkups</span>
                  <strong>2 / Year</strong>
                </li>
                <li>
                  <span>Average Treatment Time</span>
                  <strong>40 Mins</strong>
                </li>
              </ul>
              <div className="progress">
                <div className="progress-label">
                  <span>Today&apos;s Appointment Progress</span>
                  <strong>60%</strong>
                </div>
                <div className="progress-bar" aria-hidden>
                  <i className="on" />
                  <i className="on" />
                  <i className="on" />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="doctor">
          <div className="doctor-card">
            <img src={clinic.doctor.image} alt={`${clinic.doctor.name}, dental surgeon`} />
          </div>
          <div className="doctor-info">
            <h3>{clinic.doctor.name}</h3>
            <p className="role">{clinic.doctor.title}</p>
            <p className="doctor-meta">
              <span>{clinic.doctor.specialization}</span>
              <span>·</span>
              <span>{clinic.doctor.experience}</span>
            </p>
            <ul className="doctor-creds" aria-label="Qualifications">
              {clinic.doctor.credentials.map((c) => (
                <li key={c.short}>
                  <strong>{c.short}</strong>
                  <span>{c.label}</span>
                </li>
              ))}
            </ul>
            <p className="rate">
              <Star size={16} fill="#f5c542" color="#f5c542" /> {clinic.doctor.rating}{' '}
              <a
                className="reviews-link"
                href={clinic.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                [{clinic.doctor.reviews} Google reviews]
              </a>
            </p>
            <p className="bio">{clinic.doctor.bio}</p>
            <a href="#contact" className="btn btn-primary">
              Book Appointment
              <span className="btn-arrow">
                <ArrowRight size={16} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
