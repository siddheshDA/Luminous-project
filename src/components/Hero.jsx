import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei'
import { gsap } from 'gsap'
import { useIsMobile } from '../hooks/useIsMobile'

function AnimatedSphere() {
  const meshRef = useRef()
  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
  })
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 64, 64]}>
        <MeshDistortMaterial
          color="#c084fc"
          attach="material"
          distort={0.45}
          speed={2}
          roughness={0.1}
          metalness={0.9}
          emissive="#7c3aed"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </Float>
  )
}

function Hero({ onContact }) {
  const titleRef = useRef()
  const tagRef = useRef()
  const subRef = useRef()
  const btnRef = useRef()
  const isMobile = useIsMobile()

  useEffect(() => {
    const tl = gsap.timeline()
    tl.fromTo(titleRef.current,
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' })
      .fromTo(tagRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .fromTo(subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo(btnRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
  }, [])

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'radial-gradient(ellipse at 30% 50%, #1a0a2e 0%, #0a0a0a 60%)',
      flexDirection: isMobile ? 'column' : 'row',
      paddingTop: isMobile ? '100px' : '0',
    }}>

      {[...Array(20)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: Math.random() * 3 + 1 + 'px',
          height: Math.random() * 3 + 1 + 'px',
          background: 'rgba(155, 140, 255, 0.4)',
          borderRadius: '50%',
          left: Math.random() * 100 + '%',
          top: Math.random() * 100 + '%',
          zIndex: 0,
        }} />
      ))}

      {/* 3D Sphere */}
      <div style={{
        position: isMobile ? 'relative' : 'absolute',
        right: isMobile ? 'auto' : '3%',
        top: isMobile ? 'auto' : '50%',
        transform: isMobile ? 'none' : 'translateY(-50%)',
        width: isMobile ? '280px' : '520px',
        height: isMobile ? '280px' : '520px',
        zIndex: 1,
        order: isMobile ? -1 : 0,
        margin: isMobile ? '0 auto' : '0',
      }}>
        <Canvas camera={{ position: [0, 0, 3] }}>
          <ambientLight intensity={1.5} />
          <pointLight position={[5, 5, 5]} intensity={3} color="#ffffff" />
          <pointLight position={[-5, -5, 5]} intensity={2} color="#9b8cff" />
          <pointLight position={[0, 5, -5]} intensity={1} color="#c084fc" />
          <AnimatedSphere />
        </Canvas>
      </div>

      {/* Glow blob */}
      {!isMobile && (
        <div style={{
          position: 'absolute',
          right: '8%',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)',
          zIndex: 0,
          borderRadius: '50%',
          filter: 'blur(20px)',
        }} />
      )}

      {/* Text content */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: isMobile ? '100%' : '580px',
        padding: isMobile ? '0 24px 60px' : '0 40px',
        marginLeft: isMobile ? '0' : '8%',
        textAlign: isMobile ? 'center' : 'left',
      }}>
        <div ref={titleRef} style={{ opacity: 0 }}>
          <p style={{
            fontSize: '11px',
            letterSpacing: '5px',
            color: '#a78bfa',
            marginBottom: '20px',
            textTransform: 'uppercase',
            fontWeight: 500,
          }}>✦ Science-backed skincare</p>
          <h1 style={{
            fontSize: isMobile ? 'clamp(52px, 16vw, 80px)' : 'clamp(60px, 9vw, 100px)',
            fontWeight: 800,
            letterSpacing: '-3px',
            lineHeight: 0.95,
            margin: '0 0 28px',
            background: 'linear-gradient(135deg, #ffffff 30%, #a78bfa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>LUMINOS</h1>
        </div>

        <p ref={tagRef} style={{
          fontSize: isMobile ? '20px' : '24px',
          fontWeight: 300,
          color: '#e2e2e2',
          marginBottom: '16px',
          lineHeight: 1.4,
          opacity: 0,
        }}>
          Glow from within.<br />
          <span style={{ color: '#a78bfa', fontWeight: 500 }}>Powered by AI.</span>
        </p>

        <p ref={subRef} style={{
          fontSize: '15px',
          color: '#666',
          marginBottom: '44px',
          lineHeight: 1.8,
          opacity: 0,
          maxWidth: isMobile ? '100%' : '440px',
          margin: isMobile ? '0 auto 44px' : '0 0 44px',
        }}>
          Next-generation skincare with ingredients backed by science and recommendations powered by artificial intelligence.
        </p>

        <div ref={btnRef} style={{
          display: 'flex',
          gap: '16px',
          opacity: 0,
          flexWrap: 'wrap',
          justifyContent: isMobile ? 'center' : 'flex-start',
        }}>
          <button
            onClick={onContact}
            style={{
              padding: isMobile ? '14px 28px' : '16px 40px',
              background: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              letterSpacing: '0.5px',
              transition: 'transform 0.2s ease',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Get This For Your Brand
          </button>

          <a
            href="https://www.linkedin.com/in/siddhesh-gaikwad3786/"
            target="_blank"
            rel="noreferrer"
            style={{
              padding: isMobile ? '14px 28px' : '16px 40px',
              background: 'transparent',
              color: '#ccc',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '50px',
              fontSize: '15px',
              fontWeight: 400,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              textDecoration: 'none',
              display: 'inline-block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
            }}
          >
            View My LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
