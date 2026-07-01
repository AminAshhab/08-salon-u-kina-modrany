import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Hero() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (!rootRef.current) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      })
      tl.from('[data-hero-anim="eyebrow"]', { opacity: 0, y: 20, duration: 0.7 })
        .from('[data-hero-anim="title"]', { opacity: 0, y: 32, duration: 0.9 }, '-=0.45')
        .from('[data-hero-anim="sub"]', { opacity: 0, y: 24, duration: 0.7 }, '-=0.55')
        .from('[data-hero-anim="meta"] > *', { opacity: 0, y: 16, duration: 0.5, stagger: 0.08 }, '-=0.35')
        .from('[data-hero-anim="visual"]', { opacity: 0, y: 40, scale: 0.98, duration: 1.0 }, '-=0.9')
        .from('[data-hero-anim="cue"]', { opacity: 0, duration: 0.6 }, '-=0.2')
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="top" ref={rootRef} className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow" data-hero-anim="eyebrow">
            Praha 4 · Modřany · od 2013
          </div>
          <h1 className="hero-title" data-hero-anim="title">
            Salon <em>U Kina</em>
          </h1>
          <p className="hero-sub" data-hero-anim="sub">
            Kadeřnictví, kosmetika a pedikúra pod jednou střechou.
            Rodinný salon v Modřanech, kde vás rádi uvítáme
            &mdash; nejlépe po telefonickém objednání.
          </p>
          <div className="hero-meta" data-hero-anim="meta">
            <span><strong>U Kina 44/1</strong> · Praha 4</span>
            <span>Kadeřnictví · <strong>602 129 006</strong></span>
            <span>Kosmetika · <strong>603 342 991</strong></span>
          </div>
        </div>

        <div className="hero-visual" data-hero-anim="visual" aria-hidden="true">
          <img
            src="/images/logo-salon-u-kina.png"
            alt="Logo Salon U Kina"
            className="hero-logo"
            loading="eager"
          />
          <div className="hero-visual-caption">
            <span>Salon U Kina</span>
            <span>Est. 2013</span>
          </div>
        </div>
      </div>

      <div className="scroll-cue" data-hero-anim="cue" aria-hidden="true">
        <span>Scroll</span>
        <span className="scroll-cue-line" />
      </div>
    </section>
  )
}
