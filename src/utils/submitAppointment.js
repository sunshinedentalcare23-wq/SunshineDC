/**
 * Sends appointment / lead data to Google Sheet via Apps Script Web App.
 * Apps Script also emails the clinic (MailApp) — see google-apps-script/Code.gs
 *
 * .env:
 * VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/XXXX/exec
 */
export async function submitAppointment(payload) {
  const url = (import.meta.env.VITE_GOOGLE_SHEETS_URL || '').trim()

  if (!url) {
    console.warn('[Sunshine] VITE_GOOGLE_SHEETS_URL missing — appointment not saved to Sheet')
    return { status: 'skipped', reason: 'missing_sheets_url' }
  }

  const body = new URLSearchParams()
  body.set('source', payload.source || 'website')
  body.set('name', payload.name || '')
  body.set('phone', payload.phone || '')
  body.set('email', payload.email || '')
  body.set('service', payload.service || '')
  body.set('date', payload.date || '')
  body.set('preferred_date', payload.date || '')
  body.set('message', payload.message || '')

  await fetch(url, {
    method: 'POST',
    mode: 'no-cors',
    body,
  })

  return { status: 'success' }
}
