import { APP_VERSION, DOWNLOAD_SIZE, DOWNLOAD_URL, downloadSteps, PREMIUM_PRICE } from '../data/content';
import { Icon } from './Icon';
import { TutorialVideo } from './TutorialSection';

const faqs = [
  {
    q: '¿De verdad es gratis?',
    a: `Sí. El plan Gratis no vence y no pide tarjeta. Si quieres todos los juegos y overlays, Premium cuesta ${PREMIUM_PRICE} al mes.`,
  },
  {
    q: '¿Funciona con OBS y TikTok Live Studio?',
    a: 'Sí. Cada overlay tiene un enlace: lo pegas como fuente de navegador en OBS o Live Studio y aparece en tu transmisión en formato vertical.',
  },
  {
    q: 'Windows dice que “protegió mi PC”. ¿Es seguro?',
    a: 'Es un aviso normal de SmartScreen para programas sin certificado de pago. Pulsa “Más información” y luego “Ejecutar de todas formas”. El instalador se descarga del release oficial en GitHub.',
  },
  {
    q: '¿Cómo pago y activo Premium?',
    a: 'Escríbenos por WhatsApp, te pasamos los datos de pago y activamos tu cuenta manualmente. Luego cierras sesión en la app y vuelves a entrar.',
  },
  {
    q: '¿Funciona en Mac o en el celular?',
    a: 'Livecoins es una app para Windows 10 y 11, que es donde corren los juegos y OBS. Tu LIVE puede verse en cualquier dispositivo.',
  },
  {
    q: '¿Qué es el plan Agencia?',
    a: 'Si te aceptan en nuestra red de creadores de TikTok LIVE, tienes Premium en $0 mientras pertenezcas a la agencia, además de soporte y entrenamiento 1 a 1.',
  },
];

export function DownloadSection() {
  return (
    <section id="instalar" className="section section-alt">
      <div className="wrap install-grid">
        <div>
          <p className="kicker">Instalación</p>
          <h2 className="h-section">Listo para transmitir en un par de minutos</h2>

          <ol className="steps install-steps" style={{ marginTop: 30 }}>
            {downloadSteps.map((s, n) => (
              <li key={s} className="step">
                <span className="step-n">{n + 1}</span>
                <div>
                  <h3>{s}</h3>
                </div>
              </li>
            ))}
          </ol>

          <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
            <a href={DOWNLOAD_URL} className="btn btn-coin">
              <Icon name="download" size={19} />
              Descargar Livecoins {APP_VERSION}
            </a>
            <span style={{ color: 'var(--faint)', fontSize: '0.92rem' }}>
              {DOWNLOAD_SIZE.replace('~', '')}, instalador para Windows
            </span>
          </div>

          <div className="smartscreen">
            <div className="ss-window" aria-hidden="true">
              <b>Windows protegió su PC</b>
              <p>Microsoft Defender SmartScreen impidió el inicio de una aplicación no reconocida.</p>
              <div className="ss-btns">
                <span className="hl">Más información</span>
                <span>Ejecutar de todas formas</span>
              </div>
            </div>
            <p className="ss-copy">
              <b>¿Te sale esta ventana?</b> Es normal. Pulsa <b>Más información</b> y luego{' '}
              <b>Ejecutar de todas formas</b>.
            </p>
          </div>
        </div>

        <div>
          <TutorialVideo />

          <div className="faq">
            <h3 className="faq-title">Preguntas frecuentes</h3>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <Icon name="plus" size={20} />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
