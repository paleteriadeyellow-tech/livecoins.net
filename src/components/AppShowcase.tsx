import { reelPoster, reels, reelVideo } from '../data/content';
import { LazyVideo } from './LazyVideo';

/** Animaciones reales de la app, como reels verticales. */
export function AppShowcase() {
  return (
    <section id="animaciones" className="section">
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <span className="eyebrow">Animaciones de regalos</span>
            <h2 className="title">Que los regalos grandes se sientan grandes</h2>
          </div>
          <p className="lead">
            Videos que aparecen en tu pantalla cuando alguien envía un regalo especial. Tu donador se
            siente visto, y el resto del chat quiere ser el siguiente.
          </p>
        </div>
        <div className="reels">
          {reels.map((r) => (
            <figure key={r.id} className="reel glass">
              <LazyVideo src={reelVideo(r.id)} poster={reelPoster(r.id)} label={`Animación ${r.label}`} />
              <figcaption>{r.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
