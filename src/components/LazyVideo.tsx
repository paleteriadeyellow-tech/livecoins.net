import { useEffect, useRef } from 'react';
import { publicAsset } from '../data/content';

type Props = {
  src: string;
  poster: string;
  label: string;
  className?: string;
};

/**
 * Video corto sin audio: muestra el póster y solo descarga/reproduce el mp4
 * cuando está en pantalla. Con "reducir movimiento" se queda en el póster.
 */
export function LazyVideo({ src, poster, label, className = '' }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.getAttribute('src')) el.src = publicAsset(src);
          el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      poster={publicAsset(poster)}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
