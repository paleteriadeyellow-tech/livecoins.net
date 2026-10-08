import { useEffect, useState } from 'react';
import { DOWNLOAD_URL } from '../data/content';
import { Icon } from './Icon';

export function StickyDownload() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`sticky-dl ${visible ? 'is-visible' : ''}`} aria-hidden={!visible}>
      <a href={DOWNLOAD_URL} className="btn btn-coin btn-block" tabIndex={visible ? 0 : -1}>
        <Icon name="download" size={18} />
        Descargar gratis para Windows
      </a>
    </div>
  );
}
