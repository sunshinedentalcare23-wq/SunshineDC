import { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, Check, ChevronDown, Clock, MapPin, Phone } from 'lucide-react'
import { submitAppointment } from '../utils/submitAppointment'
import { clinic } from '../data/clinic'

function ServicePicker({ value, onChange, required }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const listId = useId()
  const selected = clinic.services.find((s) => s.name === value)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className={`service-picker${open ? ' open' : ''}`} ref={wrapRef}>
      <input type="hidden" name="service" value={value} />
      <button
        type="button"
        className={`service-picker-trigger${value ? '' : ' placeholder'}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{selected ? `${selected.name} — ${selected.price}` : 'Choose treatment...'}</span>
        <ChevronDown size={18} />
      </button>
      {open && (
        <ul id={listId} className="service-picker-menu" role="listbox">
          {clinic.services.map((s) => {
            const active = s.name === value
            return (
              <li key={s.id} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={`service-picker-option${active ? ' active' : ''}`}
                  onClick={() => {
                    onChange(s.name)
                    setOpen(false)
                  }}
                >
                  <span>
                    <strong>{s.name}</strong>
                    <em>{s.price}</em>
                  </span>
                  {active && <Check size={16} />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default function Contact({ prefillService = '', onPrefillConsumed }) {
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [service, setService] = useState('')

  useEffect(() => {
    if (!prefillService) return
    setService(prefillService)
    setSent(false)
    setError('')
    onPrefillConsumed?.()
  }, [prefillService, onPrefillConsumed])

  async function onSubmit(e) {
    e.preventDefault()
    if (!service) {
      setError('Please select a service.')
      return
    }
    setBusy(true)
    setError('')
    const data = new FormData(e.currentTarget)
    const payload = {
      source: 'contact-form',
      name: String(data.get('name') || ''),
      phone: String(data.get('phone') || ''),
      email: '',
      service,
      date: String(data.get('date') || ''),
      message: String(data.get('message') || ''),
    }

    try {
      await submitAppointment(payload)
      setSent(true)
      setService('')
      e.currentTarget.reset()
      const msg = `Hi ${clinic.clinicName}! Appointment request:\nName: ${payload.name}\nPhone: ${payload.phone}\nService: ${payload.service}\nDate: ${payload.date}${payload.message ? `\nNote: ${payload.message}` : ''}`
      window.open(`${clinic.whatsappUrl}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    } catch (err) {
      console.warn(err)
      setError('Could not send request. Please try WhatsApp or call us.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container contact-grid">
        <div>
          <h2>How do I book a dental appointment in Clifton?</h2>
          <p className="contact-lead">
            For families and first-time patients: send this form, WhatsApp, or call{' '}
            {clinic.phoneDisplay}. Prefer to compare first? See{' '}
            <a href="#services">treatments &amp; prices</a> or <a href="#faq">FAQs</a>.
          </p>
          <div className="contact-item">
            <span className="icon">
              <MapPin size={18} />
            </span>
            <div>
              <h4>Clinic Address</h4>
              <p>
                {clinic.addressLines[0]}
                <br />
                {clinic.addressLines[1]}
                <br />
                {clinic.addressLines[2]}
              </p>
            </div>
          </div>
          <div className="contact-item">
            <span className="icon">
              <Phone size={18} />
            </span>
            <div>
              <h4>Phone / WhatsApp</h4>
              <a href={`tel:${clinic.phoneTel}`}>{clinic.phoneDisplay}</a>
              {clinic.phoneAltDisplay && (
                <p style={{ marginTop: '0.25rem' }}>
                  <a href={`tel:${clinic.phoneAltTel}`}>{clinic.phoneAltDisplay}</a>
                </p>
              )}
              <p style={{ marginTop: '0.35rem' }}>
                <a href={clinic.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Message on WhatsApp →
                </a>
              </p>
            </div>
          </div>
          <div className="contact-item">
            <span className="icon">
              <Clock size={18} />
            </span>
            <div>
              <h4>Clinic Hours</h4>
              <p>
                {clinic.hours.weekdays}
                <br />
                {clinic.hours.sunday}
              </p>
            </div>
          </div>
        </div>

        <form className="form-card" onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input id="name" name="name" type="text" placeholder="Your name" required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone / WhatsApp</label>
            <input id="phone" name="phone" type="tel" placeholder="0304-XXXXXXX" required />
          </div>
          <div className="form-group">
            <label id="service-label">Select Service</label>
            <ServicePicker value={service} onChange={setService} required />
          </div>
          <div className="form-group">
            <label htmlFor="date">Preferred Date</label>
            <input id="date" name="date" type="date" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message (Optional)</label>
            <textarea id="message" name="message" placeholder="Any specific concerns..." />
          </div>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'Sending…' : 'Request Appointment'}
            <span className="btn-arrow">
              <ArrowRight size={16} />
            </span>
          </button>
          {sent && (
            <p
              style={{
                marginTop: '0.75rem',
                textAlign: 'center',
                color: 'var(--teal-dark)',
                fontSize: '0.9rem',
              }}
            >
              Thanks! Request saved — our team will contact you. WhatsApp opening to confirm.
            </p>
          )}
          {error && (
            <p style={{ marginTop: '0.75rem', textAlign: 'center', color: '#b91c1c', fontSize: '0.9rem' }}>
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
