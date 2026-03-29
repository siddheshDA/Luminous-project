import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useIsMobile } from '../hooks/useIsMobile'

function Navbar({ onContact }) {
  const navRef = useRef()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 }
    )
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on resize to desktop
  useEffect(() => {
    if (!isMobile) setMenuOpen(false)
  }, [isMobile])

  return (
    <>
      <nav ref={navRef} style={{
        position: 'fixed',
        top: isMobile ? '0' : '36px',
        width: '100%',
        padding: isMobile ? '16px 20px' : '20px 48px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        boxSizing: 'border-box',
        background: scrolled || menuOpen ? 'rgba(10,10,10,0.95)' : 'transparent',
        backdropFilter: scrolled || menuOpen ? 'blur(20px)' : 'none',
        borderBottom: scrolled || menuOpen ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'all 0.4s ease',
      }}>
        <div style={{
          fontSize: '18px',
          fontWeight: 700,
          letterSpacing: '4px',
          background: 'linear-gradient(135deg, #ffffff, #a78bfa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          LUMINOS
        </div>

        {isMobile ? (
          <button
            onClick={() => setMenuOpen(o => !o)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
            }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block',
                width: '22px',
                height: '2px',
                background: '#fff',
                borderRadius: '2px',
                transition: 'all 0.3s ease',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                    : i === 1 ? 'opacity: 0' : 'rotate(-45deg) translate(5px, -5px)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
            {['Home', 'Products', 'About'].map((item) => (
              <a key={item} href="#" style={{
                textDecoration: 'none',
                color: '#888',
                fontSize: '13px',
                letterSpacing: '0.5px',
                transition: 'color 0.2s ease',
                fontWeight: 400,
              }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = '#888'}
              >{item}</a>
            ))}
            <button
              onClick={onContact}
              style={{
                padding: '9px 22px',
                background: 'rgba(124,58,237,0.15)',
                color: '#a78bfa',
                border: '1px solid rgba(167,139,250,0.3)',
                borderRadius: '50px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                letterSpacing: '0.3px',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(124,58,237,0.3)'
                e.currentTarget.style.borderColor = 'rgba(167,139,250,0.6)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(124,58,237,0.15)'
                e.currentTarget.style.borderColor = 'rgba(167,139,250,0.3)'
              }}
            >
              Hire Me
            </button>
          </div>
        )}
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMobile && menuOpen && (
        <div style={{
          position: 'fixed',
          top: '57px',
          left: 0,
          right: 0,
          background: 'rgba(10,10,10,0.97)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          zIndex: 99,
          padding: '16px 20px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
        }}>
          {['Home', 'Products', 'About'].map((item) => (
            <a key={item} href="#"
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none',
                color: '#888',
                fontSize: '15px',
                padding: '12px 0',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                transition: 'color 0.2s ease',
              }}
            >{item}</a>
          ))}
          <button
            onClick={() => { setMenuOpen(false); onContact() }}
            style={{
              marginTop: '12px',
              padding: '13px 22px',
              background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
              color: '#fff',
              border: 'none',
              borderRadius: '50px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              width: '100%',
            }}
          >
            Hire Me
          </button>
        </div>
      )}
    </>
  )
}

export default Navbar
