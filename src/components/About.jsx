import { clinic } from '../data/clinic'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div>
          <span className="eyebrow">About Us</span>
          <div className="about-photos">
            <img
              src={clinic.doctor.image}
              alt={`${clinic.doctor.name}, ${clinic.doctor.title}`}
            />
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=300&q=80"
              alt="Calm dental treatment room at Sunshine Dental Care"
            />
          </div>
        </div>
        <div>
          <h2 className="about-heading visually-hidden">
            About {clinic.clinicName}
          </h2>
          <p className="about-text">
            Led by <span className="muted">{clinic.doctor.name}</span> —{' '}
            <span className="muted">B.D.S. (UK)</span>, <span className="muted">R.D.S. (Pak)</span>,
            lecturer at Fatima Jinnah Dental College. Gentle care for families in Clifton.
          </p>
        </div>
      </div>
    </section>
  )
}
