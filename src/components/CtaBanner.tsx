import { DOWNLOAD_URL, whatsappBuyUrl } from '../data/content';
import { Icon } from './Icon';

export function CtaBanner() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="final">
          <h2 className="h-section">Haz que tu próximo LIVE se juegue entre todos</h2>
          <p className="lead">
            Descarga Livecoins, inicia sesión con tu cuenta de TikTok y en minutos tu chat ya está
            moviendo tu juego. ¿Dudas? Te ayudamos por WhatsApp.
          </p>
          <div className="final-ctas">
            <a href={DOWNLOAD_URL} className="btn btn-coin">
              <Icon name="download" size={19} />
              Descargar gratis
            </a>
            <a href={whatsappBuyUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Icon name="chat" size={18} />
              Hablar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
