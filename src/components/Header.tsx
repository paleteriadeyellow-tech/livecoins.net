import { useEffect, useState } from 'react';
import { DOWNLOAD_URL, whatsappBuyUrl } from '../data/content';
import { Icon } from './Icon';
import { Logo } from './Logo';

const links = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#juegos', label: 'Juegos' },
  { href: '#herramientas', label: 'Herramientas' },
  { href: '#planes', label: 'Planes' },
  { href: '#instalar', label: 'Instalar' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled || open ? 'is-scrolled' : ''}`}>
      <div className="wrap nav-shell">
        <a href="#inicio" aria-label="Livecoins, ir al inicio">
          <Logo />
        </a>

        <nav className="nav-links" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href={whatsappBuyUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-sm">
            Comprar Premium
          </a>
          <a href={DOWNLOAD_URL} className="btn btn-coin btn-sm">
            <Icon name="download" size={17} />
            Descargar
          </a>
        </div>

        <button
          type="button"
          className="menu-btn"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      {open && (
        <nav id="menu-movil" className="mobile-menu" aria-label="Menú móvil">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="mm-link" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href={DOWNLOAD_URL} className="btn btn-coin btn-block">
            <Icon name="download" size={18} />
            Descargar gratis
          </a>
          <a href={whatsappBuyUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-block">
            Comprar Premium
          </a>
        </nav>
      )}
    </header>
  );
}
