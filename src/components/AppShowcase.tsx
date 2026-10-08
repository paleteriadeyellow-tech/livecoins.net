import { useEffect, useRef, useState } from 'react';
import { appTabs, publicAsset, type AppTabId } from '../data/content';

/** Animaciones AI que se disparan con regalos grandes. */
export function AppShowcase() {
  const [tab, setTab] = useState<AppTabId>(appTabs[0].id);
  const [manual, setManual] = useState(false);
  const manualRef = useRef(false);
  const active = appTabs.find((t) => t.id === tab) ?? appTabs[0];

  useEffect(() => {
    const ids = appTabs.map((t) => t.id);
    const timer = window.setInterval(() => {
      if (manualRef.current) return;
      setTab((cur) => ids[(ids.indexOf(cur) + 1) % ids.length]);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="animaciones" className="section section-alt">
      <div className="wrap ai-grid">
        <div>
          <p className="kicker">Animaciones AI</p>
          <h2 className="h-section">Que los regalos grandes se sientan grandes</h2>
          <p className="lead" style={{ marginTop: 18 }}>
            Animaciones en video que aparecen en tu pantalla cuando alguien envía un regalo especial.
            Tu donador se siente visto, y el resto del chat quiere ser el siguiente.
          </p>
          <div className="ai-list" role="group" aria-label="Elige una animación">
            {appTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                className={`ai-item ${manual ? 'is-manual' : ''}`}
                onClick={() => {
                  manualRef.current = true;
                  setManual(true);
                  setTab(t.id);
                }}
              >
                {t.label.replace(' AI', '')}
                <span className="bar">{tab === t.id && <i key={t.id} />}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="ai-stage">
          <video
            key={active.id}
            src={publicAsset(`video/${active.video}`)}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={`Animación ${active.label}`}
          />
        </div>
      </div>
    </section>
  );
}
