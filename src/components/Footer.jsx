export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>&copy; {year} Salon U Kina &mdash; U Kina 44/1, Praha 4 Modřany</span>
        <span className="footer-note">Kadeřnictví &middot; kosmetika &middot; pedikúra</span>
      </div>
    </footer>
  )
}
