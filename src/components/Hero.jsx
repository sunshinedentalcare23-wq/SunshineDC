import { ArrowRight, Home, ShieldCheck, Smile, Star, Users } from 'lucide-react'
import { clinic, serviceNames } from '../data/clinic'
import ToothIcon from './ToothIcon'

const FEATURES = [
  {
    title: 'Advanced Technology',
    text: 'Modern equipment for precise care',
    icon: ShieldCheck,
  },
  {
    title: 'Experienced Doctors',
    text: 'Skilled professionals you can trust',
    icon: Users,
  },
  {
    title: 'Home Visit Available',
    text: 'Dental care at your convenience',
    icon: Home,
  },
  {
    title: 'Gentle & Painless',
    text: 'Comfortable treatments for all ages',
    icon: Smile,
  },
]

const TAGS = serviceNames.slice(0, 5)

export default function Hero({ onPickService }) {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <img src="/images/hero.webp" alt="" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">Trusted Dental Care in Clifton</p>
          <h1>
            <span className="hero-title-dark">Bright Smiles,</span>
            <span className="hero-title-light">Healthy Lives</span>
          </h1>
          <p className="hero-summary">
            Our vision is simple: To create confident smiles that light up lives.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Book an Appointment
              <span className="btn-arrow">
                <ArrowRight size={16} />
              </span>
            </a>
            <a href="#services" className="btn btn-ghost">
              View Treatments
              <span className="btn-arrow">
                <ArrowRight size={16} />
              </span>
            </a>
          </div>
        </div>

        <ul className="hero-features">
          {FEATURES.map(({ title, text, icon: Icon }) => (
            <li key={title}>
              <span className="hero-feature-icon" aria-hidden>
                <Icon size={18} />
              </span>
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="hero-doctor-card" aria-label="Doctor reviews">
        <img
          src={clinic.doctor.image}
          alt=""
          className="hero-doctor-avatar"
        />
        <div className="hero-doctor-body">
          <strong>{clinic.doctor.name}</strong>
          <div className="hero-doctor-rating">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={13} fill="#F4C430" color="#F4C430" strokeWidth={0} />
            ))}
            <span>
              {clinic.doctor.rating} ({clinic.doctor.reviews} reviews)
            </span>
          </div>
        </div>
        <div className="hero-doctor-tags">
          {TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className="hero-tag"
              onClick={() => onPickService?.(tag)}
            >
              {tag.replace('—', '-')}
            </button>
          ))}
        </div>
      </aside>

      <div className="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
          <path
            d="M0,88 C160,140 320,28 500,78 C680,128 820,36 1000,82 C1180,128 1320,70 1440,96 L1440,160 L0,160 Z"
            fill="currentColor"
          />
        </svg>
        <span className="hero-wave-badge">
          <ToothIcon className="hero-wave-tooth" />
        </span>
        <p className="hero-wave-label">Your Teeth Our Science</p>
      </div>
    </section>
  )
}
