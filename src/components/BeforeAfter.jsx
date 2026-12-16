import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, X, ZoomIn } from 'lucide-react'
import { motion, AnimatePresence, useMotionValue, animate } from 'framer-motion'
import { clinic } from '../data/clinic'

const AUTO_MS = 4000
const SWIPE_MS = 0.5
const ease = [0.22, 1, 0.36, 1]

function wrapOffset(i, active, len) {
  let offset = i - active
  if (offset > len / 2) offset -= len
  if (offset < -len / 2) offset += len
  return offset
}

function CaseImage({ item, alt }) {
  return (
    <img
      src={item.src}
      alt={alt ?? ''}
      draggable={false}
      style={{
        objectFit: item.fit || 'cover',
        objectPosition: item.position || 'center center',
      }}
    />
  )
}

export default function BeforeAfter() {
  const cases = clinic.beforeAfter
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const progress = useMotionValue(0)
  const dragX = useMotionValue(0)
  const didSwipe = useRef(false)

  const current = cases[active]
  const len = cases.length
  const popup = lightbox !== null ? cases[lightbox] : null
  const lightboxOpen = lightbox !== null

  function goTo(i) {
    setActive(((i % len) + len) % len)
    progress.set(0)
  }

  function prev() {
    setActive((i) => (i === 0 ? len - 1 : i - 1))
    progress.set(0)
  }

  function next() {
    setActive((i) => (i === len - 1 ? 0 : i + 1))
    progress.set(0)
  }

  function openLightbox(i) {
    setLightbox(((i % len) + len) % len)
    setActive(((i % len) + len) % len)
    progress.set(0)
  }

  function closeLightbox() {
    setLightbox(null)
  }

  function lightboxPrev() {
    setLightbox((i) => (i === 0 ? len - 1 : i - 1))
  }

  function lightboxNext() {
    setLightbox((i) => (i === len - 1 ? 0 : i + 1))
  }

  useEffect(() => {
    if (lightboxOpen || paused || dragging) return undefined

    progress.set(0)
    const controls = animate(progress, 1, {
      duration: AUTO_MS / 1000,
      ease: 'linear',
      onComplete: () => {
        setActive((i) => (i === len - 1 ? 0 : i + 1))
        progress.set(0)
      },
    })

    return () => controls.stop()
  }, [active, paused, dragging, lightboxOpen, len, progress])

  useEffect(() => {
    if (!lightboxOpen) return undefined

    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') lightboxPrev()
      if (e.key === 'ArrowRight') lightboxNext()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxOpen, len])

  function onDragEnd(_, info) {
    setDragging(false)
    const { offset, velocity } = info
    if (offset.x < -60 || velocity.x < -400) {
      didSwipe.current = true
      next()
    } else if (offset.x > 60 || velocity.x > 400) {
      didSwipe.current = true
      prev()
    }
    animate(dragX, 0, { duration: SWIPE_MS, ease })
  }

  return (
    <section
      className="ba"
      id="results"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="ba-glow" aria-hidden />
      <div className="ba-glow ba-glow-2" aria-hidden />

      <div className="container">
        <motion.div
          className="ba-head"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: SWIPE_MS, ease }}
        >
          <span className="eyebrow">Before &amp; After</span>
          <h2 className="section-title">Real smiles from our chair</h2>
          <p>
            Crown, bridge &amp; smile rebuilds by {clinic.doctor.name}. Tap any case to view full size.
          </p>
        </motion.div>

        <div className="ba-carousel" aria-roledescription="carousel" aria-label="Treatment results">
          <div className="ba-track">
            {cases.map((item, i) => {
              const offset = wrapOffset(i, active, len)
              const abs = Math.abs(offset)
              const isActive = offset === 0
              const visible = abs <= 1

              return (
                <motion.article
                  key={item.id}
                  className={`ba-card${isActive ? ' is-active' : ''}${item.fit === 'contain' ? ' is-contain' : ''}`}
                  style={{
                    zIndex: isActive ? 4 : 3 - abs,
                    pointerEvents: visible ? 'auto' : 'none',
                  }}
                  initial={false}
                  animate={{
                    x: `${offset * 78}%`,
                    scale: isActive ? 1 : 0.78,
                    opacity: visible ? (isActive ? 1 : 0.5) : 0,
                  }}
                  transition={{ duration: SWIPE_MS, ease }}
                  onClick={() => {
                    if (!isActive) openLightbox(i)
                  }}
                >
                  {isActive ? (
                    <motion.div
                      className="ba-card-inner"
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.12}
                      dragPropagation={false}
                      style={{ x: dragX }}
                      onDragStart={() => {
                        didSwipe.current = false
                        setDragging(true)
                      }}
                      onDragEnd={onDragEnd}
                      onTap={() => {
                        if (didSwipe.current) {
                          didSwipe.current = false
                          return
                        }
                        openLightbox(i)
                      }}
                    >
                      <CaseImage item={item} alt={item.title} />
                      <span className="ba-badge">{item.tag}</span>
                      <span className="ba-zoom" aria-hidden>
                        <ZoomIn size={14} />
                        View
                      </span>
                    </motion.div>
                  ) : (
                    <div className="ba-card-inner">
                      <CaseImage item={item} alt={item.title} />
                    </div>
                  )}
                </motion.article>
              )
            })}
          </div>

          <div className="ba-controls">
            <button type="button" className="ba-nav-btn" onClick={prev} aria-label="Previous result">
              <ArrowLeft size={16} />
            </button>

            <div className="ba-meta">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="ba-meta-copy"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: SWIPE_MS, ease }}
                >
                  <p className="ba-index">
                    {String(active + 1).padStart(2, '0')}
                    <span> / {String(len).padStart(2, '0')}</span>
                  </p>
                  <h3>{current.title}</h3>
                  <p>{current.note}</p>
                </motion.div>
              </AnimatePresence>

              <div className="ba-dots" role="tablist" aria-label="Results">
                {cases.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    className={`ba-dot${i === active ? ' active' : ''}`}
                    onClick={() => goTo(i)}
                    aria-label={`Show ${item.title}`}
                  >
                    {i === active && (
                      <motion.span className="ba-dot-fill" style={{ scaleX: progress }} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="ba-controls-right">
              <button
                type="button"
                className="ba-nav-btn"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume autoplay' : 'Pause autoplay'}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
              <button type="button" className="ba-nav-btn next" onClick={next} aria-label="Next result">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <a
          className="ba-wa"
          href={clinic.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>
            <strong>Want a result like this?</strong>
            {/* WhatsApp {clinic.phoneDisplay} */}
          </span>
          <ArrowRight size={16} />
        </a>
      </div>

      <AnimatePresence>
        {popup && (
          <motion.div
            className="ba-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={popup.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="ba-lightbox-panel"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: SWIPE_MS, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="ba-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className={`ba-lightbox-media${popup.fit === 'contain' ? ' is-contain' : ''}`}>
                <img
                  src={popup.src}
                  alt={popup.title}
                  style={{
                    objectFit: popup.fit || 'cover',
                    objectPosition: popup.position || 'center center',
                  }}
                />
                <span className="ba-badge">{popup.tag}</span>
              </div>

              <div className="ba-lightbox-copy">
                <p className="ba-index">
                  {String(lightbox + 1).padStart(2, '0')}
                  <span> / {String(len).padStart(2, '0')}</span>
                </p>
                <h3>{popup.title}</h3>
                <p>{popup.detail || popup.note}</p>

                <div className="ba-lightbox-actions">
                  <button type="button" className="ba-nav-btn" onClick={lightboxPrev} aria-label="Previous case">
                    <ArrowLeft size={16} />
                  </button>
                  <a
                    className="ba-lightbox-wa"
                    href={clinic.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask about this treatment
                  </a>
                  <button type="button" className="ba-nav-btn next" onClick={lightboxNext} aria-label="Next case">
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
