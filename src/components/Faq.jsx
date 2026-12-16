import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/faqData'
import { clinic } from '../data/clinic'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="faq" id="faq" aria-labelledby="faq-heading">
      <div className="container faq-layout">
        <div className="faq-intro">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-heading">Common questions about our dental care</h2>
          <p className="faq-lead">
            Short answers for families in Clifton deciding on scaling, braces, RCT, crowns, or
            implants — reviewed by {clinic.doctor.name}.
          </p>
          <p className="faq-meta">
            <strong>Who this is for:</strong> patients seeking gentle, transparent dental treatment
            in Karachi · <strong>Updated:</strong> {clinic.contentUpdated}
          </p>
          <div className="faq-links">
            <a href="#services">View treatments</a>
            <a href="#results">See results</a>
            <a href="#contact">Book appointment</a>
            <a href="#clinic">Clinic location</a>
          </div>
        </div>

        <div className="faq-list">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className={`faq-item${isOpen ? ' open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} />
                  </button>
                </h3>
                <div className="faq-a">
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
