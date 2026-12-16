import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProcessBar from './components/ProcessBar'
import Services from './components/Services'
import HomeService from './components/HomeService'
import About from './components/About'
import TrustFeature from './components/TrustFeature'
import WhyChoose from './components/WhyChoose'
import BeforeAfter from './components/BeforeAfter'
import Insights from './components/Insights'
import ClinicSpace from './components/ClinicSpace'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import CookieBanner from './components/CookieBanner'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [pendingPrompt, setPendingPrompt] = useState('')
  const [prefillService, setPrefillService] = useState('')
  const [activeNav, setActiveNav] = useState('Home')
  const [page, setPage] = useState('home') /* 'home' | 'privacy' | 'terms' */

  function goTo(p) {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function bookService(service) {
    setPrefillService(service)
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  useEffect(() => {
    const map = [
      ['home', 'Home'],
      ['services', 'Services'],
      ['home-service', 'Home Visit'],
      ['results', 'Results'],
      ['about', 'About Us'],
      ['doctor', 'About Us'],
      ['reviews', 'Testimonial'],
      ['clinic', 'Contact'],
      ['contact', 'Contact'],
    ]
    const onScroll = () => {
      const y = window.scrollY + 140
      let current = 'Home'
      for (const [id, label] of map) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = label
      }
      setActiveNav(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (page === 'privacy') {
    return <PrivacyPolicy onBack={() => goTo('home')} onOpenTerms={() => goTo('terms')} />
  }

  if (page === 'terms') {
    return <TermsOfService onBack={() => goTo('home')} onOpenPrivacy={() => goTo('privacy')} />
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="relative">
        <Navbar
          active={activeNav}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          onOpenChat={() => setChatOpen(true)}
        />
        <Hero
          onPickService={(service) => {
            bookService(service)
          }}
        />
      </div>

      <ProcessBar />
      <Services onBook={bookService} />
      <HomeService onBook={bookService} />
      <BeforeAfter />
      <About />
      <TrustFeature />
      <WhyChoose />
      <Insights />
      <ClinicSpace />
      <Faq />
      <Contact
        prefillService={prefillService}
        onPrefillConsumed={() => setPrefillService('')}
      />
      <Footer onOpenPrivacy={() => goTo('privacy')} onOpenTerms={() => goTo('terms')} />

      <Chatbot
        open={chatOpen}
        setOpen={setChatOpen}
        pendingPrompt={pendingPrompt}
        onPromptConsumed={() => setPendingPrompt('')}
      />

      <CookieBanner onOpenPrivacy={() => goTo('privacy')} />
    </div>
  )
}
