import { ArrowRight } from 'lucide-react'
import { clinic } from '../data/clinic'

export default function HomeService({ onBook }) {
  const hs = clinic.homeService
  const waHref = `${clinic.whatsappUrl}?text=${encodeURIComponent(
    `Hi ${clinic.clinicName}! I'd like to book a Home Dental Visit.`,
  )}`

  return (
    <section className="home-svc" id="home-service">
      <div className="container">
        <div className="home-svc-head">
          <span className="eyebrow">{hs.badge}</span>
          <h2 className="section-title">{hs.title}</h2>
          <p>{hs.lead}</p>
        </div>

        <figure className="home-svc-showcase">
          <img
            src={hs.image}
            alt="Sunshine Dental Care — Home dental service in Karachi. Quality care at your doorstep."
            loading="lazy"
            decoding="async"
          />
          {/* Hit-area over the banner’s “Book your home appointment” strip → WhatsApp */}
          <a
            className="home-svc-banner-cta"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book home appointment on WhatsApp — ${clinic.phoneAltDisplay || clinic.phoneDisplay}`}
          >
            <span className="home-svc-banner-cta-label">
              WhatsApp · {clinic.phoneAltDisplay || clinic.phoneDisplay}
            </span>
          </a>
        </figure>

        <div className="home-svc-cta">
          <p>
            Ready to book? Choose <strong>Home Dental Visit</strong> on the form, or message us on
            WhatsApp.
          </p>
          <div className="home-svc-cta-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onBook?.('Home Dental Visit')}
            >
              Book home visit
              <span className="btn-arrow">
                <ArrowRight size={16} />
              </span>
            </button>
            <a
              className="btn btn-ghost"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
