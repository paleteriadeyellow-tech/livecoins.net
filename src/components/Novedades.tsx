import { APP_VERSION, extras, novedades, publicAsset } from '../data/content';

/** Lo nuevo: capturas reales de los overlays recientes. */
export function Novedades() {
  return (
    <section id="novedades" className="section">
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <span className="eyebrow">Lo nuevo en {APP_VERSION}</span>
            <h2 className="title">Overlays nuevos para que tu LIVE se vea de otro nivel</h2>
          </div>
          <p className="lead">
            Todo lo que ves aquí son capturas reales de la app. Copias el enlace del overlay, lo pegas en
            OBS o Live Studio y reacciona a los regalos de tu chat.
          </p>
        </div>

        <ul className="bento">
          {novedades.map((n, i) => (
            <li key={n.id} className={`glass bento-card ${[0, 5, 6, 7].includes(i) ? 'is-wide' : ''}`}>
              <div className="bento-media">
                <img src={publicAsset(n.img)} alt={`Overlay ${n.title} de Livecoins`} loading="lazy" decoding="async" width={612} height={342} />
              </div>
              <div className="bento-body">
                <span className="pill">{n.tag}</span>
                <h3>{n.title}</h3>
                <p>{n.desc}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="extras">
          {extras.map((e) => (
            <article key={e.id} className="glass extra-card">
              <img src={publicAsset(e.img)} alt={e.title} loading="lazy" decoding="async" width={1000} height={530} />
              <div>
                <span className="pill pill-cyan">También disponible</span>
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
