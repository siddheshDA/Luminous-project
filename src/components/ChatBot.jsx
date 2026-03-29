import { useState, useRef, useEffect } from 'react'
import { gsap } from 'gsap'

const AUTO_REPLIES = {
  default: "I'm here to help! Ask me about Luminos products, ingredients, or how to get a website like this for your brand. 💜",
  serum: "Our Glow Serum (₹1,299) combines Vitamin C + Niacinamide for instant radiance boost and deep hydration. Bestseller! ✦",
  cream: "Hydra Cream (₹999) uses a layered Hyaluronic Acid complex for 72-hour deep moisturization. Perfect for dry skin. 💧",
  cleanser: "Our Cleanser (₹799) gently balances your skin barrier without stripping natural oils. Suitable for all skin types. 🌿",
  ai: "Our AI skin advisor analyzes your skin type, concerns, and goals to recommend your perfect routine — personalized just for you. 🤖",
  natural: "Every Luminos ingredient is ethically sourced, dermatologist-approved, and free from parabens, sulfates, and harmful chemicals. 🌿",
  website: "Love what you see? I can build a premium website just like this for your brand! Click 'Hire Me' or use the contact button to reach Siddhesh. 🚀",
  price: "Our range starts at ₹799. Glow Serum ₹1,299 · Hydra Cream ₹999 · Cleanser ₹799. All backed by science! 💜",
  hello: "Hey there! 👋 Welcome to Luminos. Ask me anything about our products or how to get a website like this!",
  shipping: "We offer carbon-neutral shipping across India. Orders above ₹999 ship free! Eco-friendly packaging always. ♻️",
}

function getReply(msg) {
  const m = msg.toLowerCase()
  if (/hi|hello|hey|hola/.test(m)) return AUTO_REPLIES.hello
  if (/serum|glow|vitamin c|niacin/.test(m)) return AUTO_REPLIES.serum
  if (/cream|hydra|moistur/.test(m)) return AUTO_REPLIES.cream
  if (/clean|wash|face wash/.test(m)) return AUTO_REPLIES.cleanser
  if (/ai|artificial|skin type|routine|recommend/.test(m)) return AUTO_REPLIES.ai
  if (/natural|organic|ingredient|chemical/.test(m)) return AUTO_REPLIES.natural
  if (/website|build|hire|brand|project/.test(m)) return AUTO_REPLIES.website
  if (/price|cost|how much|rate/.test(m)) return AUTO_REPLIES.price
  if (/ship|deliver|order/.test(m)) return AUTO_REPLIES.shipping
  return AUTO_REPLIES.default
}

function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! 👋 I\'m the Luminos assistant. Ask me about our products or how to get a website like this!' }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const windowRef = useRef()
  const bottomRef = useRef()
  const btnRef = useRef()

  useEffect(() => {
    gsap.fromTo(btnRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.5)', delay: 2 }
    )
  }, [])

  useEffect(() => {
    if (open) {
      gsap.fromTo(windowRef.current,
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'back.out(1.2)' }
      )
    }
  }, [open])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const sendMessage = () => {
    const text = input.trim()
    if (!text) return
    setMessages(prev => [...prev, { from: 'user', text }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(prev => [...prev, { from: 'bot', text: getReply(text) }])
    }, 900)
  }

  const handleKey = e => {
    if (e.key === 'Enter') sendMessage()
  }

  return (
    <>
      {/* Chat window */}
      {open && (
        <div ref={windowRef} style={{
          position: 'fixed',
          bottom: '90px',
          right: '24px',
          width: '320px',
          maxHeight: '460px',
          background: 'linear-gradient(135deg, #111118, #0d0d16)',
          border: '1px solid rgba(167,139,250,0.2)',
          borderRadius: '20px',
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          overflow: 'hidden',
        }}>
          {/* Header */}
          <div style={{
            padding: '16px 18px',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(167,139,250,0.1))',
            borderBottom: '1px solid rgba(167,139,250,0.15)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '32px', height: '32px',
                background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '14px',
              }}>✦</div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#fff' }}>Luminos AI</div>
                <div style={{ fontSize: '11px', color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '6px', height: '6px', background: '#34d399', borderRadius: '50%', display: 'inline-block' }} />
                  Online
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{
              background: 'none', border: 'none', color: '#555', fontSize: '18px',
              cursor: 'pointer', lineHeight: 1, padding: '0',
            }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            scrollbarWidth: 'thin',
            scrollbarColor: '#222 transparent',
          }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                display: 'flex',
                justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
              }}>
                <div style={{
                  maxWidth: '80%',
                  padding: '10px 14px',
                  borderRadius: msg.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  background: msg.from === 'user'
                    ? 'linear-gradient(135deg, #7c3aed, #a78bfa)'
                    : 'rgba(255,255,255,0.05)',
                  border: msg.from === 'bot' ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  fontSize: '13px',
                  color: '#e2e2e2',
                  lineHeight: 1.6,
                }}>{msg.text}</div>
              </div>
            ))}
            {typing && (
              <div style={{ display: 'flex', gap: '4px', padding: '10px 14px' }}>
                {[0, 1, 2].map(i => (
                  <span key={i} style={{
                    width: '6px', height: '6px',
                    background: '#a78bfa',
                    borderRadius: '50%',
                    display: 'inline-block',
                    animation: `bounce 1s ease infinite ${i * 0.15}s`,
                  }} />
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{
            padding: '12px 14px',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            gap: '8px',
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask anything..."
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '10px',
                padding: '10px 14px',
                color: '#fff',
                fontSize: '13px',
                outline: 'none',
              }}
            />
            <button
              onClick={sendMessage}
              style={{
                width: '38px', height: '38px',
                background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
                border: 'none',
                borderRadius: '10px',
                color: '#fff',
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >↑</button>
          </div>
        </div>
      )}

      {/* Bounce keyframes */}
      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>

      {/* Toggle button */}
      <button
        ref={btnRef}
        onClick={() => setOpen(o => !o)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '54px',
          height: '54px',
          background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
          border: 'none',
          borderRadius: '50%',
          color: '#fff',
          fontSize: '22px',
          cursor: 'pointer',
          zIndex: 1000,
          boxShadow: '0 4px 20px rgba(124,58,237,0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.2s ease',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        {open ? '✕' : '💬'}
      </button>
    </>
  )
}

export default ChatBot
