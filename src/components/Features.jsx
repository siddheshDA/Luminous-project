import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useIsMobile } from '../hooks/useIsMobile'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: '🌿',
    title: '100% Natural',
    desc: 'Every ingredient is ethically sourced and free from harmful chemicals. Pure nature, bottled for you.',
    color: '#34d399',
  },
  {
    icon: '🧪',
    title: 'Science Tested',
    desc: 'Dermatologist approved formulas backed by clinical research and proven results.',
    color: '#60a5fa',
  },
  {
    icon: '🤖',
    title: 'AI Powered',
    desc: 'Our AI skin advisor analyses your unique skin type and recommends the perfect routine just for you.',
    color: '#a78bfa',
  },
  {
    icon: '♻️',
    title: 'Eco Friendly',
    desc: 'Sustainable packaging, carbon neutral shipping, and a commitment to the planet we all share.',
    color: '#f472b6',
  },
]

function Features() {
  const sectionRef = useRef()
  const cardsRef = useRef([])
  const isMobile = useIsMobile()

  useEffect(() => {
    gsap.fromTo(sectionRef.current.querySelector('.features-title'),
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      }
    )
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          delay: i * 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' }
        }
      )
    })
  }, [])

  return (
    <section ref={sectionRef} style={{
      padding: isMobile ? '80px 20px' : '120px 40px',
      background: 'linear-gradient(180deg, #0a0a0a 0%, #0d0a1a 100%)',
      position: 'relative',
    }}>
      <div className="features-title" style={{
        textAlign: 'center',
        marginBottom: '70px',
        opacity: 0,
      }}>
        <p style={{
          fontSize: '11px',
          letterSpacing: '4px',
          color: '#a78bfa',
          marginBottom: '12px',
          textTransform: 'uppercase',
        }}>Why choose us</p>
        <h2 style={{
          fontSize: 'clamp(28px, 5vw, 52px)',
          fontWeight: 700,
          color: '#ffffff',
          letterSpacing: '-1px',
          margin: '0 0 16px',
        }}>Built different.<br />
          <span style={{
            background: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Designed for you.</span>
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: isMobile ? '14px' : '20px',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        {features.map((f, i) => (
          <div
            key={i}
            ref={el => cardsRef.current[i] = el}
            onMouseEnter={e => gsap.to(e.currentTarget, { y: -8, duration: 0.3, ease: 'power2.out' })}
            onMouseLeave={e => gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: 'power2.out' })}
            style={{
              background: '#0f0f0f',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px',
              padding: isMobile ? '24px 18px' : '36px 28px',
              opacity: 0,
              position: 'relative',
              overflow: 'hidden',
            }}>
            <div style={{
              position: 'absolute', top: 0, right: 0,
              width: '80px', height: '80px',
              background: `radial-gradient(circle at top right, ${f.color}15, transparent 70%)`,
            }} />
            <div style={{ fontSize: isMobile ? '28px' : '36px', marginBottom: '16px' }}>{f.icon}</div>
            <h3 style={{
              fontSize: isMobile ? '15px' : '18px',
              fontWeight: 600,
              color: '#ffffff',
              marginBottom: '10px',
              letterSpacing: '-0.3px',
            }}>{f.title}</h3>
            <p style={{
              fontSize: isMobile ? '12px' : '14px',
              color: '#555',
              lineHeight: 1.8,
              margin: 0,
            }}>{f.desc}</p>
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: '1px',
              background: `linear-gradient(90deg, transparent, ${f.color}40, transparent)`,
            }} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features
