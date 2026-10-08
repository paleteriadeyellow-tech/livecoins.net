import { useEffect, useRef } from 'react';
import { appTabs, publicAsset } from '../data/content';

function Reel({ label, video }: { label: string; video: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="reel">
      <video ref={ref} src={publicAsset(`video/${video}`)} muted loop playsInline preload="metadata" aria-label={`Animación ${label}`} />
      <figcaption>
        {label}
        <span>AI</span>
      </figcaption>
    </figure>
  );
}

/** Animaciones AI mostradas como reels verticales. */
export function AppShowcase() {
  return (
    <section id="animaciones" className="section">
      <div className="wrap">
        <div className="sec-head split">
          <h2 className="title">Que los regalos grandes se sientan grandes</h2>
          <p className="lead">
            Animaciones en video que aparecen en tu pantalla cuando alguien envía un regalo especial.
            Tu donador se siente visto, y el resto del chat quiere ser el siguiente.
          </p>
        </div>
        <div className="reels">
          {appTabs.map((t) => (
            <Reel key={t.id} label={t.label.replace(' AI', '')} video={t.video} />
          ))}
        </div>
      </div>
    </section>
  );
}
