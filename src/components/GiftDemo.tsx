import { useEffect, useRef, useState } from 'react';
import { gameImageUrl } from '../data/content';

const scenes = [
  {
    id: 'mari0',
    tab: 'Mari0',
    world: '/img/mari0-card.png',
    user: '@luna.gg',
    gift: 'Rosa',
    emoji: '🌹',
    count: 5,
    resultLabel: 'Spawn ×3',
    result: 'Goombas',
    mobs: [
      { emoji: '👾', x: '22%', delay: '0.62s' },
      { emoji: '🐢', x: '46%', delay: '0.74s', big: true },
      { emoji: '👾', x: '70%', delay: '0.86s' },
    ],
  },
  {
    id: 'mslug',
    tab: 'Metal Slug',
    world: '/img/metalslug.png',
    user: '@diego_mx',
    gift: 'TikTok',
    emoji: '🎵',
    count: 1,
    resultLabel: 'Oleada',
    result: 'Soldados enemigos',
    mobs: [
      { emoji: '🪖', x: '28%', delay: '0.62s' },
      { emoji: '💥', x: '50%', delay: '0.74s', big: true },
      { emoji: '🪖', x: '70%', delay: '0.86s' },
    ],
  },
  {
    id: 'cubo',
    tab: 'Cubo TNT',
    world: '/img/bedrock-card.jpg',
    user: '@vale',
    gift: 'Dona',
    emoji: '🍩',
    count: 3,
    resultLabel: 'TNT',
    result: 'Explosión en Bedrock',
    mobs: [
      { emoji: '💣', x: '38%', delay: '0.62s' },
      { emoji: '💥', x: '58%', delay: '0.78s', big: true },
    ],
  },
] as const;

type SceneId = (typeof scenes)[number]['id'];

/** Escenario interactivo: un regalo entra al juego y aparece el spawn. */
export function GiftDemo() {
  const [activeId, setActiveId] = useState<SceneId>('mari0');
  const [burst, setBurst] = useState(0);
  const userTouched = useRef(false);
  const scene = scenes.find((s) => s.id === activeId) ?? scenes[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (userTouched.current) return;
      setActiveId((cur) => {
        const n = scenes.findIndex((s) => s.id === cur);
        return scenes[(n + 1) % scenes.length].id;
      });
      setBurst((n) => n + 1);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="demo">
      <div className="demo-tabs" role="tablist" aria-label="Elige un juego para la demo">
        {scenes.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={activeId === s.id}
            className="demo-tab"
            onClick={() => {
              userTouched.current = true;
              setActiveId(s.id);
              setBurst((n) => n + 1);
            }}
          >
            <span aria-hidden="true">{s.emoji}</span>
            {s.tab}
          </button>
        ))}
      </div>

      <div className="demo-stage">
        <div key={burst} className="demo-shake" style={{ position: 'absolute', inset: 0 }}>
          <img src={gameImageUrl(scene.world)} alt="" className="demo-world" />
          <div className="demo-impact" />

          <div className="demo-hud">
            <span className="live-pill">
              <i />
              LIVE
            </span>
            <span className="demo-hud-game">{scene.tab}</span>
          </div>

          <div className="demo-gift-fly" aria-hidden="true">
            {scene.emoji}
          </div>

          {scene.mobs.map((mob, n) => (
            <span
              key={n}
              className={`demo-spawn ${'big' in mob && mob.big ? 'big' : ''}`}
              style={{ left: mob.x, animationDelay: mob.delay }}
              aria-hidden="true"
            >
              {mob.emoji}
            </span>
          ))}

          <div className="gift-toast demo-toast">
            <span className="g-ico">{scene.emoji}</span>
            <span>
              <b>{scene.user}</b>
              <small>envió {scene.gift}</small>
            </span>
            <span className="g-count">×{scene.count}</span>
          </div>

          <div className="demo-result">
            <small>{scene.resultLabel}</small>
            <strong>{scene.result}</strong>
          </div>
        </div>
      </div>

      <p className="demo-caption" aria-live="polite">
        <b>
          {scene.gift} ×{scene.count}
        </b>{' '}
        en {scene.tab}: {scene.result.toLowerCase()} al instante, sin que toques nada.
      </p>
    </div>
  );
}
