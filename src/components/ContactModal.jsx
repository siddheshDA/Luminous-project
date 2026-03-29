import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

function ContactModal({ isOpen, onClose }) {
  const overlayRef = useRef()
  const cardRef = useRef()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      gsap.fromTo(overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      )
      gsap.fromTo(cardRef.current,
        { opacity: 0, scale: 0.85, y: 40 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.4)' }
      )
    } else {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleClose = () => {
    gsap.to(cardRef.current, { opacity: 0, scale: 0.9, y: 20, duration: 0.25, ease: 'power2.in' })
    gsap.to(overlayRef.current, {
      opacity: 0, duration: 0.3, ease: 'power2.in',
      onComplete: onClose,
    })
  }

  if (!isOpen) return null

  return (
    <div
      ref={overlayRef}
      onClick={handleClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        ref={cardRef}
        onClick={e => e.stopPropagation()}
        style={{
          background: 'linear-gradient(135deg, #111118 0%, #0d0d16 100%)',
          border: '1px solid rgba(167,139,250,0.2)',
          borderRadius: '28px',
          padding: '48px 40px',
          maxWidth: '460px',
          width: '100%',
          position: 'relative',
          boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(167,139,250,0.05)',
        }}
      >
        {/* Top glow line */}
        <div style={{
          position: 'absolute', top: 0, left: '10%', right: '10%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #a78bfa, transparent)',
          borderRadius: '1px',
        }} />

        {/* Close button */}
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            color: '#666',
            fontSize: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            lineHeight: 1,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
            e.currentTarget.style.color = '#fff'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
            e.currentTarget.style.color = '#666'
          }}
        >✕</button>

        {/* Icon */}
        <div style={{
          width: '56px', height: '56px',
          background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(167,139,250,0.15))',
          border: '1px solid rgba(167,139,250,0.25)',
          borderRadius: '16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          marginBottom: '24px',
        }}>✦</div>

        <h2 style={{
          fontSize: '26px',
          fontWeight: 700,
          color: '#ffffff',
          marginBottom: '8px',
          letterSpacing: '-0.5px',
        }}>Let's work together</h2>

        <p style={{
          fontSize: '14px',
          color: '#555',
          marginBottom: '32px',
          lineHeight: 1.7,
        }}>
          Want a premium website like this for your brand?<br />
          Reach out — I'd love to build something amazing for you.
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <a
            href="mailto:siddheshgaikwad3786@gmail.com?subject=I want a website like Luminos&body=Hi Siddhesh, I saw your Luminos demo and want a premium website for my brand!"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px 22px',
              background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
              color: '#fff',
              borderRadius: '14px',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: 600,
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              boxShadow: '0 4px 20px rgba(124,58,237,0.35)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(124,58,237,0.5)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,58,237,0.35)'
            }}
          >
            <span style={{ fontSize: '20px' }}>📧</span>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 600 }}>Send me an Email</div>
              <div style={{ fontSize: '12px', fontWeight: 400, opacity: 0.8, marginTop: '1px' }}>siddheshgaikwad3786@gmail.com</div>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/siddhesh-gaikwad3786/"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px 22px',
              background: 'rgba(10,102,194,0.12)',
              color: '#60a5fa',
              border: '1px solid rgba(96,165,250,0.2)',
              borderRadius: '14px',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: 600,
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(10,102,194,0.22)'
              e.currentTarget.style.borderColor = 'rgba(96,165,250,0.45)'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(10,102,194,0.12)'
              e.currentTarget.style.borderColor = 'rgba(96,165,250,0.2)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <span style={{ fontSize: '20px' }}>💼</span>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 600 }}>Connect on LinkedIn</div>
              <div style={{ fontSize: '12px', fontWeight: 400, opacity: 0.7, marginTop: '1px' }}>View profile & experience</div>
            </div>
          </a>
        </div>

        <p style={{
          fontSize: '12px',
          color: '#333',
          textAlign: 'center',
          marginTop: '24px',
          marginBottom: 0,
        }}>Built by Siddhesh Gaikwad · Luminos Demo</p>
      </div>
    </div>
  )
}

export default ContactModal
