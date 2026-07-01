export default function About() {
  return (
    <section id="o-nas" className="section about">
      <div className="container about-grid">
        <div className="reveal">
          <div className="section-eyebrow">O salonu</div>
          <h2 className="section-title">
            Tři služby, jeden salon,<br />jedno místo v Modřanech.
          </h2>
        </div>

        <div className="about-body reveal">
          <p>
            Salon U Kina najdete v ulici U Kina 44/1 v Praze 4 &mdash; kousek od zastávky
            Nádraží Modřany. Pod jednou střechou nabízíme kadeřnické, kosmetické a
            pedikérské služby, aby o vás bylo postaráno komplexně a v klidu.
          </p>
          <p>
            Pracujeme s ověřenými značkami &mdash; ve vlasové kosmetice sázíme na
            Alcinu, v pleťové péči na řady SynCare a Exuviance. Rádi vás uvítáme,
            nejlépe po telefonickém objednání na příslušné číslo.
          </p>

          <div className="about-brands">
            <span className="about-brands-label">Používáme</span>
            <span className="about-brand">Alcina</span>
            <span className="about-brand">SynCare</span>
            <span className="about-brand">Exuviance</span>
          </div>
        </div>
      </div>
    </section>
  )
}
