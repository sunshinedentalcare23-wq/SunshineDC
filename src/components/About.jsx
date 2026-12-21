import { clinic } from '../data/clinic'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="about vision-section" id="about">
      <div className="container">
        <motion.div
          className="vision-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
        >
          <span className="eyebrow">About Us</span>
          <h2>Our Vision</h2>
        </motion.div>

        <div className="vision-layout">
          <motion.div
            className="vision-copy"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <p className="vision-intro">
              At <strong>{clinic.clinicName}</strong>, our vision is to be Clifton&apos;s
              most trusted destination for transformative dental care — where every
              smile shines brighter and healthier.
            </p>
            <p>
              Led by <strong>{clinic.doctor.name} (BDS - Dental Surgeon)</strong>,
              we strive to combine advanced surgical expertise with compassionate care,
              making world-class dentistry accessible, affordable, and comfortable for
              every family.
            </p>
            <p>
              From preventive care to advanced surgery, we are committed to painless,
              precise, and personalized treatment under strict sterilization standards.
            </p>

            <div className="vision-doctor">
              <span className="vision-doctor-name">{clinic.doctor.name}</span>
              <span>BDS - Dental Surgeon</span>
              <span className="former-lecturer">Former Lecturer, Fatima Jinnah Dental College</span>
            </div>
          </motion.div>

          <motion.div
            className="doctor-gallery"
            aria-label="Dr. Rahul M. Andani at Sunshine Dental Care"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <figure className="doctor-gallery-main">
              <img
                src="/images/doctor/dr-rahul-clinic.png"
                alt={`${clinic.doctor.name} at Sunshine Dental Care`}
              />
              <figcaption>
                <span>Dental Surgeon</span>
                <strong>{clinic.doctor.name}</strong>
              </figcaption>
            </figure>
            <figure>
              <img
                src="/images/doctor/dr-rahul-treatment.png"
                alt={`${clinic.doctor.name} providing patient care`}
              />
            </figure>
            <figure>
              <img
                src="/images/doctor/dr-rahul-chairside.png"
                alt={`${clinic.doctor.name} treating a patient`}
              />
            </figure>
          </motion.div>
        </div>

        <div className="vision-values" aria-label="Our treatment values">
          <article>
            <strong>Advanced Expertise</strong>
            <span>Precise, modern dental care</span>
          </article>
          <article>
            <strong>Compassionate Service</strong>
            <span>Comfortable and personal treatment</span>
          </article>
          <article>
            <strong>Highest Standards</strong>
            <span>Strict sterilization and safety</span>
          </article>
        </div>
      </div>
    </section>
  )
}
