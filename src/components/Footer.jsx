import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useIsMobile } from '../hooks/useIsMobile'

gsap.registerPlugin(ScrollTrigger)

function Footer({ onContact }) {
  const footerRef = useRef()
  const isMobile = useIsMobile()

  useEffect(() => {
    gsap.fromTo(footerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: footerRef.current, start: 'top 90%' }
      }
    )
  }, [])

  return (
    <footer ref={footerRef} style={{
      padding: isMobile ? '60px 24px 32px' : '80px 48px 40px',
      background: '#080808',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      opacity: 0,
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr 1fr',
          gap: isMobile ? '40px' : '60px',
          marginBottom: isMobile ? '40px' : '60px',
        }}>
          {/* Brand column */}
          <div>
            <div style={{
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '4px',
              background: 'linear-gradient(135deg, #ffffff, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '16px',
            }}>LUMINOS</div>
            <p style={{
              fontSize: '14px',
              color: '#444',
              lineHeight: 1.8,
              maxWidth: '280px',
              margin: '0 0 24px',
            }}>
              Science-backed skincare powered by AI. Because your skin deserves the best that nature and technology can offer.
            </p>
            <p style={{
              fontSize: '13px',
              color: '#555',
              marginBottom: '12px',
            }}>Built by Siddhesh Gaikwad</p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {[
                { label: 'Email', href: 'mailto:siddheshgaikwad3786@gmail.com' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/siddhesh-gaikwad3786/' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{
                  fontSize: '12px',
                  color: '#444',
                  textDecoration: 'none',
                  padding: '6px 14px',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '20px',
                  transition: 'all 0.2s ease',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#a78bfa'
                    e.currentTarget.style.borderColor = 'rgba(167,139,250,0.3)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = '#444'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  }}
                >{s.label}</a>
              ))}
            </div>
          </div>

          {/* Products column */}
          <div>
            <p style={{
              fontSize: '12px',
              letterSpacing: '2px',
              color: '#555',
              marginBottom: '20px',
              textTransform: 'uppercase',
            }}>Products</p>
            {['Glow Serum', 'Hydra Cream', 'Cleanser', 'Bundles'].map(item => (
              <a key={item} href="#" style={{
                display: 'block',
                fontSize: '14px',
                color: '#444',
                textDecoration: 'none',
                marginBottom: '12px',
                transition: 'color 0.2s ease',
              }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = '#444'}
              >{item}</a>
            ))}
          </div>

          {/* Contact column */}
          <div>
            <p style={{
              fontSize: '12px',
              letterSpacing: '2px',
              color: '#555',
              marginBottom: '20px',
              textTransform: 'uppercase',
            }}>Contact</p>
            <button
              onClick={onContact}
              style={{
                display: 'block',
                fontSize: '14px',
                color: '#a78bfa',
                background: 'none',
                border: 'none',
                padding: 0,
                marginBottom: '12px',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                textAlign: 'left',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = '#a78bfa'}
            >Hire Me ✦</button>
            {[
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/siddhesh-gaikwad3786/' },
              { label: 'View Portfolio', href: 'https://luminos-phi.vercel.app' },
            ].map(item => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" style={{
                display: 'block',
                fontSize: '14px',
                color: '#444',
                textDecoration: 'none',
                marginBottom: '12px',
                transition: 'color 0.2s ease',
              }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = '#444'}
              >{item.label}</a>
            ))}
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '24px',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'flex-start' : 'center',
          gap: isMobile ? '12px' : '0',
        }}>
          <p style={{ fontSize: '13px', color: '#333', margin: 0 }}>
            © 2026 Luminos Demo. Built by Siddhesh Gaikwad.
          </p>
          <button
            onClick={onContact}
            style={{
              fontSize: '13px',
              color: '#a78bfa',
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              fontWeight: 500,
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#fff'}
            onMouseLeave={e => e.currentTarget.style.color = '#a78bfa'}
          >
            Hire me to build yours →
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
