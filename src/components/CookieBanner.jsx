import { useState, useEffect } from 'react'
import { Cookie, X } from 'lucide-react'

const KEY = 'sdc_cookies'

export default function CookieBanner({ onOpenPrivacy }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(KEY)) {
      const timer = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  function accept() {
    localStorage.setItem(KEY, 'accepted')
    setVisible(false)
  }

  function decline() {
    localStorage.setItem(KEY, 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="cookie-banner" role="alert">
      <div className="cookie-inner">
        <div className="cookie-icon" aria-hidden>
          <Cookie size={20} />
        </div>
        <div className="cookie-text">
          <p>
            <strong>We use cookies</strong> to improve your experience. Essential cookies keep the
            site working; analytics cookies help us understand visits.{' '}
            <button type="button" className="cookie-link" onClick={onOpenPrivacy}>
              Privacy Policy
            </button>
          </p>
        </div>
        <div className="cookie-actions">
          <button type="button" className="btn btn-primary cookie-accept" onClick={accept}>
            Accept All
          </button>
          <button type="button" className="cookie-decline" onClick={decline}>
            Decline
          </button>
        </div>
        <button type="button" className="cookie-close" onClick={decline} aria-label="Close">
          <X size={16} />
        </button>
      </div>
    </div>
  )
}
