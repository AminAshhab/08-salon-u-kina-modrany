const CARDS = [
  { label: 'Kadeřnictví', phone: '602 129 006', href: 'tel:602129006' },
  { label: 'Kosmetika', phone: '603 342 991', href: 'tel:603342991' },
  { label: 'Pedikúra', phone: '602 129 006', href: 'tel:602129006' },
]

export default function Booking() {
  return (
    <section id="objednani" className="booking">
      <div className="container">
        <div className="booking-head reveal">
          <div className="section-eyebrow">Objednání</div>
          <h2 className="booking-title">
            Nejlépe telefonicky &mdash; každá služba má vlastní číslo.
          </h2>
        </div>

        <div className="booking-grid">
          {CARDS.map((c) => (
            <a key={c.label + c.phone} href={c.href} className="booking-card reveal">
              <span className="booking-card-label">{c.label}</span>
              <span className="booking-card-value">{c.phone}</span>
            </a>
          ))}
        </div>

        <div className="booking-email reveal">
          <span className="booking-email-label">E-mail</span>
          <a href="mailto:ukina@wbs.cz">ukina@wbs.cz</a>
        </div>
      </div>
    </section>
  )
}
