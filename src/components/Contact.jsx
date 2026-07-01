export default function Contact() {
  return (
    <section id="kontakt" className="section">
      <div className="container contact-grid">
        <div className="contact-info reveal">
          <div className="section-eyebrow">Kontakt</div>
          <h2 className="section-title">Najdete nás<br />u Nádraží Modřany.</h2>

          <dl>
            <div>
              <dt>Adresa</dt>
              <dd>
                U Kina 44/1<br />
                Praha 4 &mdash; Modřany
              </dd>
            </div>

            <div>
              <dt>Kadeřnictví</dt>
              <dd>
                <a href="tel:602129006">602 129 006</a>
                <small>Objednávky, dotazy k vlasové péči</small>
              </dd>
            </div>

            <div>
              <dt>Kosmetika</dt>
              <dd>
                <a href="tel:603342991">603 342 991</a>
                <small>Ošetření pleti, depilace, řasy</small>
              </dd>
            </div>

            <div>
              <dt>E-mail</dt>
              <dd>
                <a href="mailto:ukina@wbs.cz">ukina@wbs.cz</a>
              </dd>
            </div>

            <div>
              <dt>Otevírací doba</dt>
              <dd>
                Dle telefonického objednání
                <small>Nejlépe volejte předem &mdash; termíny domlouváme individuálně.</small>
              </dd>
            </div>

            <div>
              <dt>Spojení MHD</dt>
              <dd>
                Tramvaj <strong>3, 17</strong> &mdash; zastávka Nádraží Modřany
                <small>Autobus 139, 165, 173, 341 &mdash; Nádraží Modřany nebo Obchodní náměstí</small>
              </dd>
            </div>
          </dl>
        </div>

        <div className="contact-map reveal" aria-label="Mapa salonu">
          <iframe
            title="Salon U Kina — mapa"
            src="https://www.google.com/maps?q=U%20Kina%2044%2F1%2C%20Praha%204%20Mod%C5%99any&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
