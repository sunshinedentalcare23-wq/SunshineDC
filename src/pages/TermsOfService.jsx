import { ArrowLeft, FileText } from 'lucide-react'
import { clinic } from '../data/clinic'
import Footer from '../components/Footer'

export default function TermsOfService({ onBack, onOpenPrivacy }) {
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
          <span className="legal-hero-icon"><FileText size={28} /></span>
          <h1>Terms of Service</h1>
          <p>Rules and guidelines for using the {clinic.brand} website.</p>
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
                'Acceptance',
                'Services',
                'Appointments',
                'Pricing',
                'Intellectual Property',
                'User Conduct',
                'Liability',
                'Third-Party Links',
                'Changes',
                'Governing Law',
                'Contact',
              ].map((t, i) => (
                <a key={i} href={`#terms-${i + 1}`}>{i + 1}. {t}</a>
              ))}
            </aside>

            <div className="legal-content">
              <section id="terms-1">
                <h2>1. Acceptance</h2>
                <p>
                  By accessing or using the website of <strong>{clinic.clinicName}</strong> ("{clinic.brand}"),
                  you agree to these Terms of Service. If you do not agree, please do not use the site.
                </p>
              </section>

              <section id="terms-2">
                <h2>2. Services</h2>
                <p>
                  This website provides information about dental services offered at our clinic.
                  Content is for general information only and does not constitute medical advice.
                  All treatment plans are confirmed in-person after a clinical assessment.
                </p>
              </section>

              <section id="terms-3">
                <h2>3. Appointments</h2>
                <p>
                  Appointment requests submitted through the website or WhatsApp are not confirmed
                  until acknowledged by our team. We will respond during clinic hours ({clinic.hours.short}).
                </p>
              </section>

              <section id="terms-4">
                <h2>4. Pricing</h2>
                <p>
                  Prices displayed on the website are indicative starting rates. Final pricing is
                  determined after an in-clinic assessment and may vary based on individual treatment
                  requirements.
                </p>
              </section>

              <section id="terms-5">
                <h2>5. Intellectual Property</h2>
                <p>
                  All content on this site — including text, images, logos and design — is the
                  property of {clinic.clinicName} or its licensors. You may not copy, reproduce or
                  distribute any content without prior written permission.
                </p>
              </section>

              <section id="terms-6">
                <h2>6. User Conduct</h2>
                <p>You agree not to:</p>
                <ul>
                  <li>Use the website for unlawful purposes.</li>
                  <li>Submit false or misleading information through forms.</li>
                  <li>Attempt to disrupt the site's functionality or security.</li>
                </ul>
              </section>

              <section id="terms-7">
                <h2>7. Limitation of Liability</h2>
                <p>
                  {clinic.brand} provides this website "as is" without warranties. We are not liable
                  for any damages arising from the use of this site, including but not limited to
                  indirect, incidental or consequential damages.
                </p>
              </section>

              <section id="terms-8">
                <h2>8. Third-Party Links</h2>
                <p>
                  Our site may contain links to third-party services (e.g. Google Maps, WhatsApp).
                  We are not responsible for the content or practices of external sites.
                </p>
              </section>

              <section id="terms-9">
                <h2>9. Changes</h2>
                <p>
                  We reserve the right to modify these terms at any time. Continued use of the site
                  after changes constitutes acceptance.
                </p>
              </section>

              <section id="terms-10">
                <h2>10. Governing Law</h2>
                <p>
                  These terms are governed by the laws of Pakistan. Any disputes will be subject to
                  the jurisdiction of the courts in Karachi.
                </p>
              </section>

              <section id="terms-11">
                <h2>11. Contact</h2>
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

      <Footer onOpenPrivacy={onOpenPrivacy} onOpenTerms={() => {}} />
    </>
  )
}
