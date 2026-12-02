import { useEffect, useRef, useState } from 'react';
import { novedades, publicAsset, screenshots } from '../data/content';

const stops = [
  {
    id: 'regalos',
    title: 'Cada regalo, conectado a una acción',
    desc: 'Busca cualquier regalo de TikTok y asígnale un spawn, un comando, un sonido o un video.',
    shot: screenshots.regalos,
    window: 'Elegir regalo',
  },
  {
    id: 'acciones',
    title: 'Acciones a tu medida',
    desc: 'Teclas, comandos, imágenes, GIFs y sonidos. Combina varios en un solo regalo.',
    shot: screenshots.acciones,
    window: 'Nueva acción',
  },
  {
    id: 'overlays',
    title: 'Overlays para OBS y Live Studio',
    desc: 'Copia el enlace, pégalo como fuente de navegador y listo. Formato vertical 3:4.',
    shot: null,
    window: 'Overlays',
  },
  {
    id: 'tts',
    title: 'El chat en voz alta',
    desc: 'Lee los comentarios con voces de TikTok, en español y con filtros por tipo de usuario.',
    shot: screenshots.chatTts,
    window: 'Chat TTS',
  },
  {
    id: 'timer',
    title: 'Temporizador para maratones',
    desc: 'Cada moneda, like o seguidor suma segundos al reloj de tu subathon.',
    shot: screenshots.temporizador,
    window: 'Temporizador',
  },
  {
    id: 'sonidos',
    title: 'Alertas de sonido',
    desc: 'Tu biblioteca de audios, lista para sonar cuando llega el regalo indicado.',
    shot: screenshots.alertasSonoras,
    window: 'Lista de sonidos',
  },
] as const;

type StopId = (typeof stops)[number]['id'];

/** Recorrido por el panel: eliges una función y ves la pantalla real. */
export function Features() {
  const [active, setActive] = useState<StopId>('regalos');
  const [manual, setManual] = useState(false);
  const manualRef = useRef(false);
  const stop = stops.find((s) => s.id === active) ?? stops[0];

  useEffect(() => {
    const t = window.setInterval(() => {
      if (manualRef.current) return;
      setActive((cur) => {
        const n = stops.findIndex((s) => s.id === cur);
        return stops[(n + 1) % stops.length].id;
      });
    }, 6000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section id="herramientas" className="section">
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <span className="eyebrow">Herramientas</span>
            <h2 className="title">Todo tu LIVE, manejado desde un solo panel</h2>
          </div>
          <p className="lead">
            Estas son pantallas reales de la app. Toca cada función para ver cómo se configura.
          </p>
        </div>

        <div className="tour">
          <div className="tour-list" role="tablist" aria-label="Funciones de Livecoins">
            {stops.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={active === s.id}
                aria-controls="tour-panel"
                className="tour-item"
                onClick={() => {
                  manualRef.current = true;
                  setManual(true);
                  setActive(s.id);
                }}
              >
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {active === s.id && (
                  <span className={`prog ${manual ? 'done' : ''}`}>
                    <i key={s.id} />
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="window glass" id="tour-panel" role="tabpanel" aria-labelledby={`tab-${stop.id}`}>
            <div className="window-bar">
              <i />
              <i />
              <i />
              <span>Livecoins · {stop.window}</span>
            </div>
            <div className="window-body">
              {stop.shot ? (
                <img key={stop.id} src={publicAsset(stop.shot)} decoding="async" alt={`Pantalla de ${stop.window} en Livecoins`} />
              ) : (
                <div key={stop.id} className="ov-grid">
                  {novedades.slice(0, 6).map((o) => (
                    <figure key={o.id}>
                      <img src={publicAsset(o.img)} alt={o.title} loading="lazy" decoding="async" width={612} height={342} />
                      <figcaption>{o.title}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
