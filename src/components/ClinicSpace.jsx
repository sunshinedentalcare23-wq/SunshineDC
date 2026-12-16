import { ArrowUpRight, MapPin, Star } from 'lucide-react'
import { clinic } from '../data/clinic'

export default function ClinicSpace() {
  return (
    <section className="clinic-space" id="clinic">
      <div className="container">
        <div className="clinic-space-head">
          <span className="eyebrow">Inside the clinic</span>
          <h2 className="section-title">A calm room for careful dentistry</h2>
          <p>
            Real photos from our Google Maps listing — the same space patients mention for a tidy
            clinic, competent care, and painless procedures.
          </p>
        </div>

        <div className="clinic-gallery">
          {clinic.gallery.map((shot, i) => (
            <figure
              key={shot.src}
              className={`clinic-shot clinic-shot--${shot.shape || 'portrait'}${i === 0 ? ' is-featured' : ''}`}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                style={{ objectPosition: shot.position || 'center center' }}
              />
              <figcaption>
                <span>{shot.caption}</span>
                {i === 0 && (
                  <strong>
                    {clinic.doctor.rating}★ · {clinic.doctor.reviews} Google reviews
                  </strong>
                )}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="clinic-space-meta">
          <div className="clinic-highlights">
            {clinic.mapHighlights.map((h) => (
              <div key={h.label} className="clinic-chip">
                <div
                  className="clinic-chip-bg"
                  style={{
                    backgroundImage: `url(${h.image})`,
                    backgroundPosition: h.position || 'center center',
                  }}
                  aria-hidden
                />
                <div className="clinic-chip-veil" aria-hidden />
                <div className="clinic-chip-body">
                  <Star size={14} fill="currentColor" />
                  <div>
                    <strong>{h.label}</strong>
                    <span>{h.count} on Google</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="clinic-visit-card">
            <div className="clinic-visit-copy">
              <p className="eyebrow">Visit us</p>
              <h3>{clinic.locatedIn}</h3>
              <p>
                <MapPin size={16} />
                {clinic.addressLines.join(', ')}
              </p>
              <p className="clinic-visit-hours">{clinic.hours.short}</p>
            </div>
            <div className="clinic-visit-actions">
              <a
                className="btn btn-primary"
                href={clinic.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
                <span className="btn-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </a>
              <a
                className="btn btn-ghost clinic-wa"
                href={clinic.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {clinic.phoneDisplay}
              </a>
            </div>
            <div className="clinic-map">
              <iframe
                title={`${clinic.clinicName} on Google Maps`}
                src={clinic.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
