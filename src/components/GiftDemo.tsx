import { useEffect, useRef, useState } from 'react';
import { reelPoster, reelVideo } from '../data/content';
import { LazyVideo } from './LazyVideo';

const scenes = [
  {
    id: 'rosa',
    gift: 'Rosa',
    emoji: '🌹',
    user: '@luna.gg',
    count: 5,
    reel: 'corgi',
    actions: ['Reproducir animación «Quiéreme»', 'Sumar 5 a la meta de regalos', 'Agradecer en voz (TTS)'],
  },
  {
    id: 'guante',
    gift: 'Guante de boxeo',
    emoji: '🥊',
    user: '@diego_mx',
    count: 1,
    reel: 'guante',
    actions: ['Reproducir animación «Guante»', 'Sumar puntos en la batalla', 'Sonido de impacto'],
  },
  {
    id: 'cofre',
    gift: 'Cofre TikTok',
    emoji: '🎁',
    user: '@vale',
    count: 3,
    reel: 'cofre',
    actions: ['Reproducir animación «Cofre»', 'Subir de nivel al fan', 'Mostrar en el ranking'],
  },
] as const;

type SceneId = (typeof scenes)[number]['id'];

/** Demo con animaciones reales: el regalo, lo que hace Livecoins y lo que ve tu audiencia. */
export function GiftDemo() {
  const [activeId, setActiveId] = useState<SceneId>('rosa');
  const touched = useRef(false);
  const scene = scenes.find((s) => s.id === activeId) ?? scenes[0];

  useEffect(() => {
    const t = window.setInterval(() => {
      if (touched.current || document.hidden) return;
      setActiveId((cur) => {
        const n = scenes.findIndex((s) => s.id === cur);
        return scenes[(n + 1) % scenes.length].id;
      });
    }, 7000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="demo glass">
      <div className="demo-side">
        <div className="seg" role="tablist" aria-label="Elige un regalo">
          {scenes.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeId === s.id}
              onClick={() => {
                touched.current = true;
                setActiveId(s.id);
              }}
            >
              <span aria-hidden="true">{s.emoji}</span>
              {s.gift}
            </button>
          ))}
        </div>

        <ol key={scene.id} className="demo-steps" aria-live="polite">
          <li>
            <span className="ds-label">1 · Llega el regalo</span>
            <div className="gift-toast">
              <span className="g-ico">{scene.emoji}</span>
              <span>
                <b>{scene.user}</b>
                <small>envió {scene.gift}</small>
              </span>
              <span className="g-count">×{scene.count}</span>
            </div>
          </li>
          <li>
            <span className="ds-label">2 · Livecoins ejecuta tus acciones</span>
            <ul className="ds-actions">
              {scene.actions.map((a) => (
                <li key={a}>
                  <span className="ds-check" aria-hidden="true">✓</span>
                  {a}
                </li>
              ))}
            </ul>
          </li>
          <li>
            <span className="ds-label">3 · Tu audiencia lo ve en el LIVE</span>
            <p className="ds-note">La animación sale en tu OBS o Live Studio al instante, en formato vertical.</p>
          </li>
        </ol>
      </div>

      <div className="demo-screen">
        <div className="demo-phone">
          <LazyVideo key={scene.id} src={reelVideo(scene.reel)} poster={reelPoster(scene.reel)} label={`Animación de ${scene.gift}`} />
          <span className="live-pill">
            <i />
            LIVE
          </span>
        </div>
      </div>
    </div>
  );
}
