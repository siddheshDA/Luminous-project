import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Features from './components/Features'
import Footer from './components/Footer'
import ChatBot from './components/ChatBot'

function App() {
  return (
    <>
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
        ✦ This is a demo showcase — Like what you see?
        <a
          href="mailto:siddheshgaikwad3786@gmail.com?subject=I want a website like Luminos&body=Hi Siddhesh, I saw your Luminos demo and want a premium website for my brand!"
          style={{
            color: '#fff',
            fontWeight: 700,
            marginLeft: '8px',
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
        >
          Get this for your brand →
        </a>
      </div>
      <Navbar />
      <Hero />
      <Products />
      <Features />
      <Footer />
      <ChatBot />
      <a
        href="mailto:siddheshgaikwad3786@gmail.com?subject=I want a website like Luminos&body=Hi Siddhesh, I saw your Luminos demo and want a premium website for my brand!"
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
          textDecoration: 'none',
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
      </a>
    </>
  )
}

export default App
