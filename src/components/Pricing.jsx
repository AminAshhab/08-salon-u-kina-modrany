// The original site had per-service pricelist subpages that were not extractable.
// Per prospects/CLAUDE.md rule 1&2: never invent prices — show honest "Cena na dotaz"
// with the correct phone per service arm.
const GROUPS = [
  {
    title: 'Kadeřnictví',
    phone: '602 129 006',
    phoneHref: 'tel:602129006',
    note: 'Konkrétní cenu vám rádi upřesníme telefonicky &mdash; závisí na délce vlasů a rozsahu úpravy.',
  },
  {
    title: 'Kosmetika',
    phone: '603 342 991',
    phoneHref: 'tel:603342991',
    note: 'Ošetření pleti a další zákroky sestavíme podle vašich potřeb. Ceny vám sdělíme po konzultaci.',
  },
  {
    title: 'Pedikúra',
    phone: '602 129 006',
    phoneHref: 'tel:602129006',
    note: 'Pedikúra, manikúra a péče o nehty &mdash; cena podle zvoleného ošetření. Zavolejte pro upřesnění.',
  },
]

export default function Pricing() {
  return (
    <section id="cenik" className="section pricing">
      <div className="container">
        <div className="reveal" style={{ maxWidth: '46rem' }}>
          <div className="section-eyebrow">Ceník</div>
          <h2 className="section-title">Cena na dotaz &mdash; přímo u dané služby</h2>
          <p className="section-lead">
            Každá z našich tří služeb má vlastní kontakt. Zavolejte na příslušné číslo
            a rádi vám cenu upřesníme podle konkrétního zákroku.
          </p>
        </div>

        <div className="pricing-groups">
          {GROUPS.map((g) => (
            <div key={g.title} className="pricing-group reveal">
              <h3>{g.title}</h3>
              <p className="pricing-note" dangerouslySetInnerHTML={{ __html: g.note }} />
              <a href={g.phoneHref} aria-label={`Zavolat na ${g.title}`}>{g.phone}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
