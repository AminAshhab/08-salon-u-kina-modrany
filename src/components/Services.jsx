const SERVICES = [
  {
    num: '01',
    title: 'Kadeřnictví',
    sub: 'Střihy, barvení a péče o vlasy',
    items: [
      'Stříhání dámské, pánské i dětské',
      'Barvení a melírování vlasů',
      'Ondulace a foukaná',
      'Žehlení a úprava vlasů',
      'Vlasová kosmetika Alcina',
    ],
    phoneLabel: 'Objednávka',
    phone: '602 129 006',
    phoneHref: 'tel:602129006',
  },
  {
    num: '02',
    title: 'Kosmetika',
    sub: 'Ošetření pleti a estetika',
    items: [
      'Kosmetická ošetření pleti',
      'Depilace',
      'Masáž obličeje',
      'Permanentní řasy · trvalá na řasy',
      'Řady SynCare a Exuviance',
    ],
    phoneLabel: 'Objednávka',
    phone: '603 342 991',
    phoneHref: 'tel:603342991',
  },
  {
    num: '03',
    title: 'Pedikúra',
    sub: 'Péče o nohy a manikúra',
    items: [
      'Klasická pedikúra',
      'Manikúra',
      'Gelové nehty',
      'Péče o nehty a nehtové lůžko',
    ],
    phoneLabel: 'Objednávka',
    phone: '602 129 006',
    phoneHref: 'tel:602129006',
  },
]

export default function Services() {
  return (
    <section id="sluzby" className="section">
      <div className="container">
        <div className="services-head reveal">
          <div className="section-eyebrow">Služby</div>
          <h2 className="section-title">Kadeřnictví · kosmetika · pedikúra</h2>
          <p className="section-lead">
            Každá služba má vlastní telefon. Zavolejte přímo na tu, kterou potřebujete,
            a domluvíme si termín, který vám vyhovuje.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s) => (
            <article key={s.num} className="service-card reveal">
              <div className="service-card-num">{s.num}</div>
              <h3 className="service-card-title">{s.title}</h3>
              <p className="service-card-sub">{s.sub}</p>
              <ul className="service-card-list">
                {s.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="service-card-phone">
                <span className="service-card-phone-label">{s.phoneLabel}</span>
                <a href={s.phoneHref} className="service-card-phone-num">{s.phone}</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
