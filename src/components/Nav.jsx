import { useEffect, useRef, useState } from 'react'

const LINKS = [
  { href: '#o-nas', label: 'O salonu' },
  { href: '#sluzby', label: 'Služby' },
  { href: '#cenik', label: 'Ceník' },
  { href: '#objednani', label: 'Objednání' },
  { href: '#kontakt', label: 'Kontakt' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav ref={navRef} className={`nav${scrolled ? ' is-scrolled' : ''}`} aria-label="Hlavní navigace">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" aria-label="Salon U Kina — domů">
          Salon U Kina
          <span className="nav-brand-sub">Praha 4 · Modřany</span>
        </a>
        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <a href="tel:602129006" className="nav-cta">Objednat termín</a>
      </div>
    </nav>
  )
}
