import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Features from './components/Features'
import Footer from './components/Footer'
import ChatBot from './components/ChatBot'
import ContactModal from './components/ContactModal'
import { useIsMobile } from './hooks/useIsMobile'

function App() {
  const [showModal, setShowModal] = useState(false)
  const isMobile = useIsMobile()

  return (
    <>
      {/* Demo banner */}
      <div style={{
        background: 'linear-gradient(90deg, #7c3aed, #a78bfa)',
        padding: '10px 20px',
        textAlign: 'center',
        fontSize: '13px',
        color: '#fff',
        letterSpacing: '0.3px',
        zIndex: 999,
        position: 'relative',
      }}>
        ✦ This is a demo showcase — Like what you see?{' '}
        <button
          onClick={() => setShowModal(true)}
          style={{
            color: '#fff',
            fontWeight: 700,
            marginLeft: '8px',
            textDecoration: 'underline',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            fontSize: '13px',
            padding: 0,
          }}
        >
          Get this for your brand →
        </button>
      </div>

      <Navbar onContact={() => setShowModal(true)} />
      <Hero onContact={() => setShowModal(true)} />
      <Products onContact={() => setShowModal(true)} />
      <Features />
      <Footer onContact={() => setShowModal(true)} />
      <ChatBot />

      {/* Floating CTA — hidden on mobile to avoid clutter */}
      {!isMobile && (
        <button
          onClick={() => setShowModal(true)}
          style={{
            position: 'fixed',
            bottom: '110px',
            left: '24px',
            background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
            color: '#fff',
            padding: '12px 20px',
            borderRadius: '50px',
            fontSize: '13px',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
            zIndex: 1000,
            boxShadow: '0 4px 20px rgba(124,58,237,0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          ✦ Build My Website
        </button>
      )}

      <ContactModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  )
}

export default App
