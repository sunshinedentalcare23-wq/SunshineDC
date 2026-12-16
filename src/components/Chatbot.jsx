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
