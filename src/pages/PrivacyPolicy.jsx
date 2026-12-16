import { ArrowLeft, Shield } from 'lucide-react'
import { clinic } from '../data/clinic'
import Footer from '../components/Footer'

export default function PrivacyPolicy({ onBack, onOpenTerms }) {
  return (
    <>
      {/* Sticky header */}
      <header className="legal-header">
        <nav className="nav legal-nav container">
          <a className="logo" onClick={onBack} role="button" tabIndex={0}>
            <img src="/images/Logo.webp" alt={clinic.brand} className="logo-img" />
          </a>
          <button type="button" className="legal-back" onClick={onBack}>
            <ArrowLeft size={15} /> Back to home
          </button>
        </nav>
      </header>

      {/* Hero banner */}
      <div className="legal-hero">
        <div className="container">
          <span className="legal-hero-icon"><Shield size={28} /></span>
          <h1>Privacy Policy</h1>
          <p>How {clinic.brand} collects, uses and protects your information.</p>
          <p className="legal-updated">Last updated: {clinic.contentUpdated}</p>
        </div>
      </div>

      {/* Content */}
      <div className="legal-page">
        <div className="container">
          <div className="legal-body">
            <aside className="legal-toc">
              <p className="legal-toc-title">Contents</p>
              {[
                'Who We Are',
                'Information We Collect',
                'How We Use It',
                'Cookies',
                'Data Sharing',
                'Data Retention',
                'Your Rights',
                'Security',
                'Changes',
                'Contact',
              ].map((t, i) => (
                <a key={i} href={`#privacy-${i + 1}`}>{i + 1}. {t}</a>
              ))}
            </aside>

            <div className="legal-content">
              <section id="privacy-1">
                <h2>1. Who We Are</h2>
                <p>
                  <strong>{clinic.clinicName}</strong> ("{clinic.brand}", "we", "us") operates this
                  website to provide information about our dental services and allow patients to
                  book appointments. Our clinic is located at {clinic.addressLines.join(', ')}.
                </p>
              </section>

              <section id="privacy-2">
                <h2>2. Information We Collect</h2>
                <p>When you use our website, we may collect:</p>
                <ul>
                  <li><strong>Contact details</strong> — name, phone number, and email address you provide via the appointment form or WhatsApp.</li>
                  <li><strong>Service interest</strong> — which dental service you enquire about.</li>
                  <li><strong>Usage data</strong> — pages visited, time on site, browser type and IP address collected automatically through cookies and analytics tools.</li>
                </ul>
              </section>

              <section id="privacy-3">
                <h2>3. How We Use Your Information</h2>
                <ul>
                  <li>To respond to appointment requests and enquiries.</li>
                  <li>To send appointment reminders if you opt in.</li>
                  <li>To improve website content and user experience.</li>
                  <li>To comply with legal and regulatory obligations.</li>
                </ul>
                <p>We do <strong>not</strong> sell, rent or trade your personal data to third parties.</p>
              </section>

              <section id="privacy-4">
                <h2>4. Cookies</h2>
                <p>
                  We use essential cookies to keep the site functional and optional analytics cookies
                  to understand traffic. You can manage preferences through your browser settings or
                  the cookie banner on this site.
                </p>
              </section>

              <section id="privacy-5">
                <h2>5. Data Sharing</h2>
                <p>We may share information with:</p>
                <ul>
                  <li><strong>Service providers</strong> — hosting, analytics, and communication tools (e.g. WhatsApp Business) that help run this site.</li>
                  <li><strong>Legal authorities</strong> — if required by law.</li>
                </ul>
              </section>

              <section id="privacy-6">
                <h2>6. Data Retention</h2>
                <p>
                  We keep contact form submissions for up to 24 months after your last enquiry,
                  then delete them unless a continuing patient relationship exists.
                </p>
              </section>

              <section id="privacy-7">
                <h2>7. Your Rights</h2>
                <p>You may request to:</p>
                <ul>
                  <li>Access the personal data we hold about you.</li>
                  <li>Correct inaccurate information.</li>
                  <li>Delete your data (subject to legal retention requirements).</li>
                </ul>
                <p>
                  To exercise any right, contact us via WhatsApp at{' '}
                  <a href={clinic.whatsappUrl} target="_blank" rel="noopener noreferrer">{clinic.whatsapp}</a>{' '}
                  or email <a href={`mailto:${clinic.email}`}>{clinic.email}</a>.
                </p>
              </section>

              <section id="privacy-8">
                <h2>8. Security</h2>
                <p>
                  We use HTTPS encryption and follow reasonable security practices to protect your
                  data. However, no method of electronic transmission is 100% secure.
                </p>
              </section>

              <section id="privacy-9">
                <h2>9. Changes to This Policy</h2>
                <p>
                  We may update this policy from time to time. The "Last updated" date at the top
                  will reflect any changes.
                </p>
              </section>

              <section id="privacy-10">
                <h2>10. Contact</h2>
                <p>
                  {clinic.clinicName}<br />
                  {clinic.addressLines.join(', ')}<br />
                  WhatsApp: <a href={clinic.whatsappUrl} target="_blank" rel="noopener noreferrer">{clinic.whatsapp}</a><br />
                  Email: <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer onOpenPrivacy={() => {}} onOpenTerms={onOpenTerms} />
    </>
  )
}
