import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { createChatEngine, DEFAULT_QUICK } from '../lib/chatEngine'
import ToothIcon from './ToothIcon'
import { clinic } from '../data/clinic'

const engine = createChatEngine()

export default function Chatbot({ open, setOpen, pendingPrompt, onPromptConsumed }) {
  const [messages, setMessages] = useState([])
  const [quick, setQuick] = useState(DEFAULT_QUICK)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [badge, setBadge] = useState(true)
  const listRef = useRef(null)
  const bootRef = useRef(false)

  useEffect(() => {
    if (bootRef.current) return
    bootRef.current = true
    void botSay(
      `Hi! 👋 I'm <strong>${clinic.assistantName}</strong> for <strong>${clinic.brand}</strong>.<br/><br/>Family-friendly dental care in Clifton — modern tech, gentle treatment.<br/><br/>How can I help you today?`,
      DEFAULT_QUICK,
      350,
    )
  }, [])

  useEffect(() => {
    if (open) setBadge(false)
  }, [open])

  useEffect(() => {
    if (!pendingPrompt) return
    setOpen(true)
    const prompt = pendingPrompt
    onPromptConsumed?.()
    const t = setTimeout(() => void send(prompt), 280)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, quick])

  async function botSay(html, nextQuick = DEFAULT_QUICK, delay = 650) {
    setTyping(true)
    await new Promise((r) => setTimeout(r, delay))
    setTyping(false)
    setMessages((m) => [...m, { who: 'bot', html }])
    setQuick(nextQuick)
  }

  async function send(text) {
    const cleaned = text.trim()
    if (!cleaned || typing) return
    setMessages((m) => [...m, { who: 'user', html: escapeText(cleaned) }])
    setInput('')
    setQuick([])
    const result = await engine.handle(cleaned)
    await botSay(result.reply, result.quick)
  }

  return (
    <>
      {!open && (
        <a
          className="chat-whatsapp"
          href={`${clinic.whatsappUrl}?text=${encodeURIComponent(
            `Hi ${clinic.clinicName}! I'd like to book or ask about a dental service.`,
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <span className="chat-whatsapp-icon" aria-hidden>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12.04 2a9.8 9.8 0 0 0-8.5 14.7L2.2 22l5.48-1.43A9.82 9.82 0 1 0 12.04 2zm0 17.96c-1.5 0-2.96-.4-4.23-1.16l-.3-.18-3.25.85.87-3.17-.2-.32A8.05 8.05 0 1 1 12.04 19.96zm4.42-6.02c-.24-.12-1.43-.7-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.39 1.37.5.58.18 1.1.16 1.52.1.46-.07 1.43-.58 1.63-1.15.2-.56.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28z" />
            </svg>
          </span>
        </a>
      )}
      <button
        type="button"
        className="chat-launcher"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat' : `Open ${clinic.assistantName}`}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {badge && !open && <span className="badge">1</span>}
      </button>

      <div className={`chat-widget${open ? ' open' : ''}`} role="dialog" aria-label={clinic.assistantName}>
        <div className="chat-header">
          <div className="chat-avatar">
            <ToothIcon className="h-5 w-5" />
          </div>
          <div>
            <h3>{clinic.assistantName}</h3>
            <p>Online · typically replies instantly</p>
          </div>
        </div>

        <div className="chat-messages" ref={listRef}>
          {messages.map((msg, i) => (
            <div key={i} className={`msg ${msg.who}`} dangerouslySetInnerHTML={{ __html: msg.html }} />
          ))}
          {typing && (
            <div className="typing">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>

        {quick.length > 0 && (
          <div className="quick-replies">
            {quick.map((q) => (
              <button key={q} type="button" onClick={() => void send(q)}>
                {q}
              </button>
            ))}
          </div>
        )}

        <form
          className="chat-input"
          onSubmit={(e) => {
            e.preventDefault()
            void send(input)
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about booking, services..."
          />
          <button type="submit" aria-label="Send">
            <Send size={16} />
          </button>
        </form>
      </div>
    </>
  )
}

function escapeText(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}
