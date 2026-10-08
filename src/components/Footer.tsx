import { APP_VERSION, RELEASES_URL, whatsappBuyUrl } from '../data/content';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <Logo compact />
        <nav className="footer-links" aria-label="Pie de página">
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#juegos">Juegos</a>
          <a href="#planes">Planes</a>
          <a href="#instalar">Instalar</a>
          <a href={whatsappBuyUrl()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
            Versiones en GitHub
          </a>
        </nav>
        <p>
          © {new Date().getFullYear()} Livecoins, versión {APP_VERSION}
        </p>
      </div>
    </footer>
  );
}
