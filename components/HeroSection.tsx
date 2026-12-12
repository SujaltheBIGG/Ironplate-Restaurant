'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInitialized = useRef(false)

  const scrollToOrder = () =>
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })

  useEffect(() => {
    if (isInitialized.current) return
    isInitialized.current = true

    if (!sectionRef.current) return

    // GSAP context for animations
    const gsapCtx = gsap.context(() => {
      // Initial text animations on load
      gsap.set(['.hero-badge', '.hero-h1', '.hero-macros', '.hero-sub', '.hero-cta'], {
        opacity: 0,
        y: 30,
      })
      gsap.to('.hero-badge',  { opacity: 1, y: 0, duration: 0.5, delay: 0.1,  ease: 'power2.out' })
      gsap.to('.hero-h1',     { opacity: 1, y: 0, duration: 0.8, delay: 0.25, ease: 'power3.out' })
      gsap.to('.hero-macros', { opacity: 1, y: 0, duration: 0.5, delay: 0.5,  ease: 'power2.out' })
      gsap.to('.hero-sub',    { opacity: 1, y: 0, duration: 0.5, delay: 0.65, ease: 'power2.out' })
      gsap.to('.hero-cta',    { opacity: 1, y: 0, duration: 0.5, delay: 0.8,  ease: 'power2.out' })

      // Scroll-based animation for hero content
      gsap.to('.hero-content', {
        opacity: 0,
        y: -100,
        scale: 0.9,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Parallax effect on scroll indicator
      gsap.to('.hero-scroll-indicator', {
        opacity: 0,
        y: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '20% top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => {
      gsapCtx.revert()
      isInitialized.current = false
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        zIndex: 100,
        background: 'var(--iron-bg)',
      }}
    >
      {/* Content */}
      <div
        className="hero-content"
        style={{
          position: 'absolute',
          left: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          paddingLeft: 'clamp(40px, 8vw, 120px)',
          paddingRight: 'clamp(20px, 5vw, 80px)',
          zIndex: 10,
          maxWidth: 650,
        }}
      >
        <div className="hero-badge" style={{ marginBottom: 24 }}>
          <span className="macro-pill" style={{ fontSize: 'clamp(10px, 2vw, 12px)' }}>#1 HIGH PROTEIN BURGER · SHOREDITCH, LONDON</span>
        </div>

        <h1
          className="hero-h1"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(48px, 10vw, 156px)',
            lineHeight: 0.88,
            letterSpacing: '0.02em',
            marginBottom: 24,
            color: 'var(--iron-cream)',
          }}
        >
          THE<br />
          BEAST<br />
          <span style={{ color: 'var(--iron-orange)' }}>SMASH</span>
        </h1>

        <div
          className="hero-macros"
          style={{
            display: 'flex',
            gap: 10,
            flexWrap: 'wrap',
            marginBottom: 24,
          }}
        >
          <span className="macro-pill">52G PROTEIN</span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--iron-muted)',
              letterSpacing: 1,
              display: 'flex',
              alignItems: 'center',
              padding: '5px 0',
            }}
          >
            · 680 KCAL · £12.50
          </span>
        </div>

        <p
          className="hero-sub"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 18,
            color: 'var(--iron-muted)',
            lineHeight: 1.6,
            marginBottom: 40,
          }}
        >
          Double smash patty. Aged cheddar. Sriracha aioli. Hand-pressed daily.
        </p>

        <div className="hero-cta">
          <button
            className="btn-order"
            onClick={scrollToOrder}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 20,
              letterSpacing: 2,
              color: 'var(--iron-cream)',
              background: 'var(--iron-orange)',
              border: 'none',
              padding: '16px 40px',
              cursor: 'pointer',
              clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
              transition: 'background 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#D04415'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--iron-orange)'
            }}
          >
            ORDER NOW →
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="hero-scroll-indicator"
        style={{
          position: 'absolute',
          bottom: 48,
          right: 48,
          zIndex: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          opacity: 0.4,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            letterSpacing: 4,
            color: 'var(--iron-cream)',
            transform: 'rotate(90deg)',
            transformOrigin: 'center',
            marginBottom: 4,
            whiteSpace: 'nowrap',
          }}
        >
          SCROLL
        </span>
        <div
          style={{
            width: 1,
            height: 48,
            background: 'var(--iron-cream)',
            animation: 'scroll-pulse 2s ease-in-out infinite',
            transformOrigin: 'top center',
          }}
        />
      </div>
    </section>
  )
}
