import { submitAppointment } from '../utils/submitAppointment'
import { clinic, serviceNames } from '../data/clinic'

const SERVICES = serviceNames

export const DEFAULT_QUICK = [
  'Book Appointment',
  'Our Services',
  'Consultation Fee',
  'Clinic Hours',
  'Location',
  'Emergency',
  'Talk to Dentist',
]

function match(text, words) {
  const t = text.toLowerCase()
  return words.some((w) => t.includes(w))
}

export function createChatEngine() {
  let bookingStep = null
  const booking = { name: '', phone: '', service: '', date: '' }

  return {
    resetBooking() {
      bookingStep = null
      booking.name = booking.phone = booking.service = booking.date = ''
    },

    async handle(text) {
      const cleaned = text.trim()
      if (!cleaned) return { reply: '', quick: DEFAULT_QUICK }

      if (bookingStep) {
        if (match(cleaned, ['cancel'])) {
          bookingStep = null
          return {
            reply: 'No problem — booking cancelled. How else can I help?',
            quick: DEFAULT_QUICK,
          }
        }

        if (bookingStep === 'name') {
          booking.name = cleaned
          bookingStep = 'phone'
          return {
            reply: `Nice to meet you, <strong>${escapeHtml(booking.name)}</strong>!<br/><br/>Please share your <strong>WhatsApp / phone</strong> number.`,
            quick: ['Cancel booking'],
          }
        }

        if (bookingStep === 'phone') {
          booking.phone = cleaned
          bookingStep = 'service'
          return {
            reply: 'Got it. Which treatment do you need?',
            quick: [...SERVICES.slice(0, 6), 'Consultation', 'Cancel booking'],
          }
        }

        if (bookingStep === 'service') {
          booking.service = cleaned
          bookingStep = 'date'
          return {
            reply: `Got it — <strong>${escapeHtml(booking.service)}</strong>.<br/><br/>Preferred date? (e.g. <strong>This weekend</strong> or <strong>tomorrow</strong>)`,
            quick: ['Tomorrow', 'This weekend', 'Cancel booking'],
          }
        }

        if (bookingStep === 'date') {
          booking.date = cleaned
          bookingStep = null

          let saveNote = ''
          try {
            const result = await submitAppointment({
              source: 'chatbot',
              name: booking.name,
              phone: booking.phone,
              email: '',
              service: booking.service,
              date: booking.date,
              message: `Booked via ${clinic.assistantName}`,
            })
            saveNote =
              result.status === 'skipped'
                ? '<br/><br/><em>Note: clinic notify URL is not configured yet — please also WhatsApp us.</em>'
                : '<br/><br/>We\'ve saved your request for the clinic team.'
          } catch (err) {
            console.warn('[Sunshine] appointment submit failed', err)
            saveNote =
              '<br/><br/><em>Could not auto-save — please confirm on WhatsApp.</em>'
          }

          const wa = `${clinic.whatsappUrl}?text=${encodeURIComponent(
            `Hi ${clinic.clinicName}! I'd like to book:\nName: ${booking.name}\nPhone: ${booking.phone}\nService: ${booking.service}\nDate: ${booking.date}`,
          )}`

          return {
            reply:
              `✅ <strong>Appointment request received!</strong><br/><br/>` +
              `👤 ${escapeHtml(booking.name)}<br/>` +
              `📞 ${escapeHtml(booking.phone)}<br/>` +
              `🦷 ${escapeHtml(booking.service)}<br/>` +
              `📅 ${escapeHtml(booking.date)}` +
              saveNote +
              `<br/><br/>Our team will contact you on WhatsApp to confirm.<br/><br/>` +
              `<a href="${wa}" target="_blank" rel="noopener"><strong>Open WhatsApp →</strong></a>`,
            quick: ['Clinic Hours', 'Location', 'Our Services', 'Emergency'],
          }
        }
      }

      if (match(cleaned, ['book', 'appointment', 'schedule', 'visit', 'reserv'])) {
        bookingStep = 'name'
        booking.name = booking.phone = booking.service = booking.date = ''
        return {
          reply: "Great — let's book your visit 🦷<br/><br/>What's your <strong>full name</strong>?",
          quick: ['Cancel booking'],
        }
      }

      if (
        match(cleaned, [
          'consultation',
          'consulting',
          'consultant',
          'consult fee',
          'checkup fee',
          'check-up fee',
          'check up fee',
        ])
      ) {
        return {
          reply:
            `The consultation fee is <strong>${clinic.consultationFee}</strong>, separate from treatment costs.<br/><br/>Would you like to book a visit?`,
          quick: ['Book Appointment', 'Our Services', 'Talk to Dentist'],
        }
      }

      if (
        match(cleaned, [
          'service',
          'treatment',
          'offer',
          'braces',
          'scaling',
          'cleaning',
          'root canal',
          'rct',
          'whitening',
          'crown',
          'implant',
          'zirconia',
          'pfm',
        ])
      ) {
        return {
          reply:
            `We offer these treatments at <strong>${clinic.clinicName}</strong>:<br/><br/>` +
            clinic.services
              .map((s) => `• <strong>${s.name}</strong> — ${s.price}`)
              .join('<br/>') +
            `<br/><br/>Consultation fee: <strong>${clinic.consultationFee}</strong> (separate from treatment costs).` +
            `<br/><br/>Want me to book one for you?`,
          quick: ['Book Appointment', 'Scaling', 'Root Canal (RCT)', 'Clinic Hours'],
        }
      }

      if (match(cleaned, ['hour', 'timing', 'open', 'close', 'time'])) {
        return {
          reply:
            `🕒 <strong>Clinic Hours</strong><br/>${clinic.hours.weekdays}<br/>${clinic.hours.sunday}<br/><br/>Emergency cases are prioritized — just tell me if it's urgent.`,
          quick: ['Book Appointment', 'Emergency', 'Location'],
        }
      }

      if (match(cleaned, ['home visit', 'home service', 'home dental', 'doorstep', 'at home', 'ghar'])) {
        return {
          reply:
            `🏠 <strong>Yes — we offer Home Dental Visits in Karachi.</strong><br/><br/>` +
            `If you cannot come to the clinic (elderly, kids, mobility, or a busy schedule), we bring professional care to your doorstep.<br/><br/>` +
            `Select <strong>Home Dental Visit</strong> on the booking form, or WhatsApp us to arrange a visit.`,
          quick: ['Book Appointment', 'WhatsApp', 'Our Services'],
        }
      }

      if (match(cleaned, ['location', 'address', 'where', 'map', 'direction'])) {
        return {
          reply:
            `📍 <strong>${clinic.clinicName}</strong><br/>${clinic.addressLines.join('<br/>')}<br/><br/>Easy parking nearby. Need help booking a visit?`,
          quick: ['Book Appointment', 'Clinic Hours', 'Emergency'],
        }
      }

      if (match(cleaned, ['emergency', 'pain', 'urgent', 'swelling', 'bleeding', 'hurt'])) {
        return {
          reply:
            `🚨 For dental emergencies, call us now:<br/><strong><a href="tel:${clinic.phoneTel}">${clinic.phoneDisplay}</a></strong><br/><br/>Or WhatsApp for the fastest response.`,
          quick: ['Call Now', 'WhatsApp', 'Book Appointment'],
        }
      }

      if (match(cleaned, ['call now', 'phone'])) {
        window.location.href = `tel:${clinic.phoneTel}`
        return {
          reply: `Opening your phone dialer… If nothing happens, dial <strong>${clinic.phoneDisplay}</strong>.`,
          quick: DEFAULT_QUICK,
        }
      }

      if (match(cleaned, ['whatsapp', 'wa'])) {
        window.open(clinic.whatsappUrl, '_blank', 'noopener')
        return {
          reply: 'Opening WhatsApp… Our team usually replies within minutes during clinic hours.',
          quick: DEFAULT_QUICK,
        }
      }

      if (match(cleaned, ['price', 'cost', 'fee', 'charge', 'kitna', 'rate'])) {
        return {
          reply:
            `Current clinic rates:<br/><br/>` +
            clinic.services
              .map((s) => `• ${s.name}: <strong>${s.price}</strong>`)
              .join('<br/>') +
            `<br/>• Consultation: <strong>${clinic.consultationFee}</strong>` +
            `<br/><br/>Final quote after assessment. Book a visit with ${clinic.doctor.name}?`,
          quick: ['Book Appointment', 'Our Services', 'Talk to Dentist'],
        }
      }

      if (match(cleaned, ['dentist', 'doctor', 'dr', 'specialist', 'rahul', 'andani', 'bds', 'rds'])) {
        return {
          reply:
            `Meet <strong>${clinic.doctor.name}</strong> — ${clinic.doctor.title}.<br/><br/>` +
            `${escapeHtml(clinic.doctor.bio)}<br/><br/>` +
            `Rated <strong>${clinic.doctor.rating}★</strong> by patients. Would you like to book with him?`,
          quick: ['Book Appointment', 'Our Services', 'Clinic Hours'],
        }
      }

      if (match(cleaned, ['hello', 'hi', 'hey', 'salam', 'assalam'])) {
        return {
          reply:
            `Hello! 👋 I'm <strong>${clinic.assistantName}</strong> for <strong>${clinic.brand}</strong>.<br/><br/>I can help you book visits, explain treatments, share hours, or guide emergency care.`,
          quick: DEFAULT_QUICK,
        }
      }

      if (match(cleaned, ['thank', 'shukriya', 'thanks'])) {
        return {
          reply: "You're welcome! Your smile is our priority 😊 Anything else?",
          quick: DEFAULT_QUICK,
        }
      }

      return {
        reply:
          `I can help with appointments, services, hours, location, pricing, or emergencies.<br/><br/>Try one of the options below — or type your question.`,
        quick: DEFAULT_QUICK,
      }
    },
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
