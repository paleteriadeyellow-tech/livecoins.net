import { publicAsset, screenshots } from '../data/content';

const overlays = [
  'Contador de wins',
  'Meta de regalos',
  'Batalla de likes',
  'Batalla de regalos',
  'Ranking de donadores',
  'Alcancía de regalos',
  'Alerta de seguidor',
  'Únete al LIVE',
];

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="tile-shot">
      <img src={publicAsset(src)} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

/** Herramientas de la app con capturas reales del panel. */
export function Features() {
  return (
    <section id="herramientas" className="section">
      <div className="wrap">
        <div className="section-head split">
          <div>
            <p className="kicker">Herramientas</p>
            <h2 className="h-section">Todo tu LIVE se maneja desde un solo panel</h2>
          </div>
          <p className="lead">
            Lo que ves aquí son pantallas reales de la app. Eliges el regalo, eliges lo que pasa, y
            Livecoins se encarga del resto mientras transmites.
          </p>
        </div>

        <div className="bento">
          <article className="tile tile-a">
            <div className="tile-copy">
              <h3>Cada regalo de TikTok, conectado a una acción</h3>
              <p>
                Busca cualquier regalo del catálogo y asígnale un spawn, un comando, un sonido o un
                video. De la rosa al universo.
              </p>
            </div>
            <Shot src={screenshots.regalos} alt="Panel para elegir regalos de TikTok en Livecoins" />
          </article>

          <article className="tile tile-b">
            <div className="tile-copy">
              <h3>Acciones a tu medida</h3>
              <p>Teclas, comandos, imágenes, GIFs y sonidos. Combina varios en un solo regalo.</p>
            </div>
            <Shot src={screenshots.acciones} alt="Editor de acciones de Livecoins" />
          </article>

          <article className="tile tile-c">
            <div className="tile-copy">
              <h3>El chat en voz alta</h3>
              <p>Lee los comentarios con voces de TikTok, en español y con filtros por tipo de usuario.</p>
            </div>
            <Shot src={screenshots.chatTts} alt="Configuración de Chat TTS en Livecoins" />
          </article>

          <article className="tile tile-d">
            <div className="tile-copy">
              <h3>Overlays listos para OBS y Live Studio</h3>
              <p>Copia el enlace, pégalo como fuente de navegador y ya. Formato vertical 3:4.</p>
            </div>
            <ul className="overlay-list">
              {overlays.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <p className="tile-stat">40+</p>
          </article>

          <article className="tile tile-e">
            <div className="tile-copy">
              <h3>Temporizador que crece con regalos</h3>
              <p>Ideal para maratones: cada moneda, like o seguidor suma segundos al reloj.</p>
            </div>
            <Shot src={screenshots.temporizador} alt="Temporizador por interacción de Livecoins" />
          </article>

          <article className="tile tile-f">
            <div className="tile-copy">
              <h3>Alertas de sonido</h3>
              <p>Tu biblioteca de audios, lista para sonar cuando llega el regalo indicado.</p>
            </div>
            <Shot src={screenshots.alertasSonoras} alt="Lista de sonidos de alertas en Livecoins" />
          </article>
        </div>
      </div>
    </section>
  );
}
