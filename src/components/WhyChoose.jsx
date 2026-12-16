import { useState } from 'react'
import { ArrowLeft, ArrowRight, Lightbulb, Star } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { clinic } from '../data/clinic'

const REVIEWS = [
  {
    quote:
      'I visited Sunshine Dental Care & Surgery for my braces, and my experience was excellent. Dr. Rahul was very humble, kind, and took the time to explain everything in detail — which made me feel comfortable.',
    name: 'Sanjana Dembra',
    role: 'Google review · Braces',
    avatar: 'https://i.pravatar.cc/120?img=47',
  },
  {
    quote:
      'Amazing handwork from Dr. Rahul during my root canal — he treated my teeth firmly with experience and expertise. Highly recommended.',
    name: 'Omesh Pagarani',
    role: 'Google review · Root Canal',
    avatar: 'https://i.pravatar.cc/120?img=15',
  },
  {
    quote:
      'Excellent experience with Dr. Rahul. He is highly professional, knowledgeable, and caring. He explained every step clearly and made sure I was comfortable throughout.',
    name: 'Suneel Kumar',
    role: 'Google review · Patient',
    avatar: 'https://i.pravatar.cc/120?img=12',
  },
]

const MINI = [
  {
    text: 'Patients often mention a tidy clinic and painless procedures on Google.',
    name: 'Google topics',
    img: '/images/clinic/clinic-1.webp',
  },
  {
    text: 'Scaling, braces and root canal care come up again and again in reviews.',
    name: 'Google topics',
    img: '/images/maps-all/map-15.webp',
  },
]

export default function WhyChoose() {
  const [index, setIndex] = useState(0)
  const review = REVIEWS[index]

  function prev() {
    setIndex((i) => (i === 0 ? REVIEWS.length - 1 : i - 1))
  }

  function next() {
    setIndex((i) => (i === REVIEWS.length - 1 ? 0 : i + 1))
  }

  return (
    <section className="why" id="reviews">
      <div className="container why-layout">
        <div className="why-panel">
          <div className="why-head">
            <h2>Why Choose {clinic.brand}?</h2>
            <div className="why-nav">
              <button type="button" aria-label="Previous">
                <ArrowLeft size={16} />
              </button>
              <button type="button" className="next" aria-label="Next">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="bento">
            <div className="bento-img">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80"
                alt={`${clinic.brand} patient care — comfortable dental visit`}
              />
            </div>
            <div className="bento-stat">
              <strong>98%</strong>
              <p>Reliable Oral Health Diagnostics</p>
              <div className="bars" aria-hidden>
                <span data-m="Mar" />
                <span data-m="Apr" />
                <span data-m="May" />
              </div>
            </div>
            <div className="bento-reward">
              <span className="reward-tag">
                <Lightbulb size={14} /> Rewards
              </span>
              <strong style={{ fontSize: '1.35rem', display: 'block', marginBottom: 4 }}>
                1K+ happy patients
              </strong>
              <div className="avatars" aria-hidden>
                {[5, 12, 20, 32].map((id) => (
                  <img key={id} src={`https://i.pravatar.cc/64?img=${id}`} alt="" />
                ))}
              </div>
              <p style={{ fontSize: '0.9rem', opacity: 0.95 }}>
                Trusted family dental care in Clifton with gentle treatments and lasting results.
              </p>
            </div>
            <div className="bento-wide">
              <img
                src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1100&q=80"
                alt={`${clinic.brand} — complete oral care services`}
              />
            </div>
          </div>
        </div>

        <div className="testimonial-stack">
          <aside className="testimonial-panel">
            <AnimatePresence mode="wait">
              <motion.img
                key={review.avatar}
                className="testimonial-face"
                src={review.avatar}
                alt={`Photo of ${review.name}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
              />
            </AnimatePresence>

            <div className="testimonial-body">
              <div className="quote-mark">“</div>
              <div className="testimonial-stars" aria-hidden>
                ★★★★★
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={review.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  <blockquote>{review.quote}</blockquote>
                  <div className="testimonial-meta">
                    <h4>{review.name}</h4>
                    <span>{review.role}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="testimonial-nav">
                <button type="button" onClick={prev} aria-label="Previous review">
                  <ArrowLeft size={16} />
                </button>
                <button type="button" className="next" onClick={next} aria-label="Next review">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </aside>

          <div className="testimonial-gallery">
            <motion.img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=500&q=80"
              alt="Patient with a healthy smile after dental care"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            />
            <motion.img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=500&q=80"
              alt="Sunshine Dental Care treatment room"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
            />
          </div>

          <div className="mini-reviews">
            {MINI.map((item, i) => (
              <motion.article
                key={item.name}
                className="mini-review"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <img src={item.img} alt={`${item.name} review photo`} />
                <div>
                  <div className="mini-stars">
                    <Star size={12} fill="#f5c542" color="#f5c542" />
                    <Star size={12} fill="#f5c542" color="#f5c542" />
                    <Star size={12} fill="#f5c542" color="#f5c542" />
                    <Star size={12} fill="#f5c542" color="#f5c542" />
                    <Star size={12} fill="#f5c542" color="#f5c542" />
                  </div>
                  <p>{item.text}</p>
                  <strong>{item.name}</strong>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="testimonial-foot-card">
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              Testimonial
            </span>
            <div className="happy-box">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80"
                alt="Happy dental patient"
              />
              <div>
                <small>Happy Patients</small>
                <strong>1000+</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
