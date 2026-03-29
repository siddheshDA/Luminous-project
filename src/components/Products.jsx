import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useIsMobile } from '../hooks/useIsMobile'

gsap.registerPlugin(ScrollTrigger)

const products = [
  {
    name: 'Glow Serum',
    desc: 'Boost radiance & hydration with Vitamin C + Niacinamide',
    price: '₹1,299',
    tag: 'Bestseller',
    color: '#a78bfa',
    icon: '✦',
  },
  {
    name: 'Hydra Cream',
    desc: 'Deep moisturization with Hyaluronic Acid complex',
    price: '₹999',
    tag: 'New',
    color: '#34d399',
    icon: '◈',
  },
  {
    name: 'Cleanser',
    desc: 'Gentle daily wash that balances your skin barrier',
    price: '₹799',
    tag: 'Popular',
    color: '#f472b6',
    icon: '◉',
  },
]

function Products({ onContact }) {
  const sectionRef = useRef()
  const cardsRef = useRef([])
  const isMobile = useIsMobile()

  useEffect(() => {
    gsap.fromTo(sectionRef.current.querySelector('.products-title'),
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      }
    )
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 80 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          delay: i * 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
        }
      )
    })
  }, [])

  return (
    <section ref={sectionRef} style={{
      padding: isMobile ? '80px 20px' : '120px 40px',
      background: '#0a0a0a',
      position: 'relative',
    }}>
      <div style={{
        width: '60px', height: '1px',
        background: 'linear-gradient(90deg, #7c3aed, transparent)',
        margin: '0 auto 24px',
      }} />

      <div className="products-title" style={{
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
        }}>Our Collection</p>
        <h2 style={{
          fontSize: 'clamp(28px, 5vw, 52px)',
          fontWeight: 700,
          color: '#ffffff',
          letterSpacing: '-1px',
          margin: 0,
        }}>Crafted for your skin</h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        {products.map((product, i) => (
          <div
            key={i}
            ref={el => cardsRef.current[i] = el}
            onMouseEnter={e => gsap.to(e.currentTarget, { y: -12, duration: 0.3, ease: 'power2.out' })}
            onMouseLeave={e => gsap.to(e.currentTarget, { y: 0, duration: 0.3, ease: 'power2.out' })}
            style={{
              background: 'linear-gradient(135deg, #111111 0%, #0d0d0d 100%)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '20px',
              padding: '36px 32px',
              cursor: 'pointer',
              opacity: 0,
              position: 'relative',
              overflow: 'hidden',
            }}>

            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: '1px',
              background: `linear-gradient(90deg, transparent, ${product.color}, transparent)`,
            }} />

            <span style={{
              display: 'inline-block',
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '2px',
              color: product.color,
              background: `${product.color}18`,
              border: `1px solid ${product.color}33`,
              borderRadius: '20px',
              padding: '4px 12px',
              marginBottom: '24px',
              textTransform: 'uppercase',
            }}>{product.tag}</span>

            <div style={{
              fontSize: '32px',
              color: product.color,
              marginBottom: '16px',
              opacity: 0.8,
            }}>{product.icon}</div>

            <h3 style={{
              fontSize: '22px',
              fontWeight: 600,
              color: '#ffffff',
              marginBottom: '12px',
              letterSpacing: '-0.5px',
            }}>{product.name}</h3>

            <p style={{
              fontSize: '14px',
              color: '#666',
              lineHeight: 1.7,
              marginBottom: '28px',
            }}>{product.desc}</p>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <span style={{
                fontSize: '22px',
                fontWeight: 700,
                color: '#ffffff',
              }}>{product.price}</span>

              <button
                onClick={onContact}
                onMouseEnter={e => {
                  e.currentTarget.style.background = product.color
                  e.currentTarget.style.color = '#fff'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = `${product.color}22`
                  e.currentTarget.style.color = product.color
                }}
                style={{
                  padding: '10px 22px',
                  background: `${product.color}22`,
                  color: product.color,
                  border: `1px solid ${product.color}44`,
                  borderRadius: '50px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}>
                Get This →
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '60px' }}>
        <p style={{ fontSize: '14px', color: '#444', marginBottom: '20px' }}>
          Want a website like this for your brand?
        </p>
        <button
          onClick={onContact}
          style={{
            padding: '14px 36px',
            background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
            color: '#fff',
            border: 'none',
            borderRadius: '50px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          ✦ Build My Website
        </button>
      </div>
    </section>
  )
}

export default Products
