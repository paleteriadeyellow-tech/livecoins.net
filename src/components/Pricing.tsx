import { useState } from 'react';
import {
  AGENCY_APPLY_URL,
  DOWNLOAD_URL,
  planAgency,
  planFree,
  planPremium,
  PREMIUM_PRICE,
  whatsappBuyUrl,
} from '../data/content';
import { Icon } from './Icon';

const rows: [string, boolean, boolean][] = [
  ['Juegos principales (Mario, PvZ, Minecraft…)', true, true],
  ['Juegos Premium (PvZ Fusion, GTA V, L4D2…)', false, true],
  ['Overlays esenciales', true, true],
  ['40+ overlays desbloqueados', false, true],
  ['Alertas de sonido (hasta 5)', true, true],
  ['Alertas y perfiles ilimitados', false, true],
  ['TTS de TikTok', false, true],
  ['Soporte prioritario por WhatsApp', false, true],
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="plan-list">
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={18} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Pricing() {
  const [compare, setCompare] = useState(false);
  const [amount, unit] = PREMIUM_PRICE.split(' ');

  return (
    <section id="planes" className="section">
      <div className="wrap">
        <div className="section-head" style={{ justifyItems: 'center', textAlign: 'center' }}>
          <p className="kicker">Planes</p>
          <h2 className="h-section" style={{ maxWidth: '20ch' }}>
            Empieza gratis. Sube a Premium cuando tu LIVE lo pida.
          </h2>
          <p className="lead">
            Sin contratos: Premium se paga mes a mes por WhatsApp y te lo activamos al momento.
          </p>
        </div>

        <div className="plans">
          <article className="plan">
            <h3 className="plan-name">Gratis</h3>
            <div className="plan-price">
              <strong>$0</strong>
              <span>para siempre</span>
            </div>
            <p className="plan-desc">Lo esencial para tu primer LIVE interactivo.</p>
            <List items={planFree} />
            <a href={DOWNLOAD_URL} className="btn btn-ghost btn-block">
              <Icon name="download" size={18} />
              Descargar gratis
            </a>
          </article>

          <article className="plan plan-premium">
            <span className="plan-tag">El más elegido</span>
            <h3 className="plan-name">Premium</h3>
            <div className="plan-price">
              <strong>{amount}</strong>
              <span>{unit} al mes</span>
            </div>
            <p className="plan-desc">Todos los juegos, overlays y funciones, sin límites.</p>
            <List items={planPremium} />
            <a href={whatsappBuyUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-coin btn-block">
              <Icon name="chat" size={18} />
              Comprar por WhatsApp
            </a>
            <p className="plan-note">Después de pagar, cierra sesión en la app y vuelve a entrar.</p>
          </article>

          <article className="plan">
            <h3 className="plan-name">Agencia</h3>
            <div className="plan-price">
              <strong>$0</strong>
              <span>mientras estés en la agencia</span>
            </div>
            <p className="plan-desc">
              Premium sin costo para creadores aceptados en nuestra red de TikTok LIVE.
            </p>
            <List items={planAgency} />
            <a href={AGENCY_APPLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-block">
              Aplicar a la agencia
              <Icon name="external" size={16} />
            </a>
          </article>
        </div>

        <button
          type="button"
          className="compare-toggle"
          aria-expanded={compare}
          aria-controls="comparar-planes"
          onClick={() => setCompare((v) => !v)}
        >
          {compare ? 'Ocultar comparación' : 'Comparar Gratis y Premium'}
          <Icon name="chevron" size={18} />
        </button>

        {compare && (
          <div id="comparar-planes" className="compare">
            <table>
              <thead>
                <tr>
                  <th scope="col">Incluye</th>
                  <th scope="col">Gratis</th>
                  <th scope="col">Premium</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, free, prem]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td className={free ? 'yes' : 'no'}>
                      {free ? <Icon name="check" size={18} /> : '—'}
                      <span className="sr-only">{free ? 'Sí' : 'No'}</span>
                    </td>
                    <td className={prem ? 'yes' : 'no'}>
                      {prem ? <Icon name="check" size={18} /> : '—'}
                      <span className="sr-only">{prem ? 'Sí' : 'No'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
