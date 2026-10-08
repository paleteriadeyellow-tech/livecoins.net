import { useEffect, useState } from 'react';
import {
  APP_VERSION,
  DOWNLOAD_SIZE,
  DOWNLOAD_URL,
  HERO_VIDEO,
  gameImageUrl,
  games,
  publicAsset,
  screenshots,
} from '../data/content';
import { GameImage } from './GameImage';
import { Icon } from './Icon';
import { CoinMark } from './Logo';

const events = [
  { user: '@luna.gg', gift: 'Rosa', emoji: '🌹', count: 5, coins: 5, result: '5 Goombas aparecen', game: 'Mari0', img: '/img/mari0-card.png' },
  { user: '@diego_mx', gift: 'TikTok', emoji: '🎵', count: 1, coins: 1, result: 'Oleada de soldados', game: 'Metal Slug', img: '/img/metalslug.png' },
  { user: '@vale', gift: 'Dona', emoji: '🍩', count: 3, coins: 90, result: 'Explota el Cubo TNT', game: 'Minecraft Bedrock', img: '/img/bedrock-card.jpg' },
  { user: '@santi.live', gift: 'León', emoji: '🦁', count: 1, coins: 29999, result: 'Llega el jefe final', game: 'Plants vs Zombies', img: '/img/plantasvszombies-card.jpg' },
];

const chat = [
  { user: 'ana', text: 'manden rosas 🌹🌹' },
  { user: 'kevin', text: 'jajaja otra oleada' },
  { user: 'mili', text: 'ya casi la meta!!' },
  { user: 'oscar', text: 'que alguien mande león' },
  { user: 'fer', text: 'no puede ser 😂' },
];

function LiveScene() {
  const [tick, setTick] = useState(0);
  const i = tick % events.length;
  const ev = events[i];
  const cycleSum = events.reduce((a, e) => a + e.coins, 0);
  const total =
    Math.floor(tick / events.length) * cycleSum +
    events.slice(0, i + 1).reduce((a, e) => a + e.coins, 0);

  useEffect(() => {
    const t = window.setInterval(() => setTick((n) => n + 1), 2800);
    return () => window.clearInterval(t);
  }, []);

  const lines = [chat[i % chat.length], chat[(i + 1) % chat.length]];

  return (
    <div className="live-scene" aria-label="Simulación de un TikTok LIVE con Livecoins" role="img">
      <div className="phone">
        <div className="phone-screen">
          <video
            src={publicAsset(`video/${HERO_VIDEO}`)}
            poster={gameImageUrl(screenshots.panel)}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="phone-shade" />
          <div className="phone-top">
            <span className="phone-avatar">
              <span />
            </span>
            <span className="phone-user">
              <b>tu_canal</b>
              <small>1.2K viendo</small>
            </span>
            <span className="live-pill">
              <i />
              LIVE
            </span>
          </div>
          <div className="phone-feed">
            {lines.map((l, n) => (
              <p key={`${tick}-${n}`} className="chat-line">
                <b>{l.user}</b>
                {l.text}
              </p>
            ))}
            <div key={`toast-${tick}`} className="gift-toast">
              <span className="g-ico">{ev.emoji}</span>
              <span>
                <b>{ev.user}</b>
                <small>envió {ev.gift}</small>
              </span>
              <span className="g-count">×{ev.count}</span>
            </div>
          </div>
        </div>
      </div>

      <div key={`card-${tick}`} className="action-card">
        <div className="ac-head">
          <span className="dot" />
          Livecoins ejecutó
        </div>
        <div className="ac-flow">
          <span>
            {ev.emoji} {ev.gift} ×{ev.count}
          </span>
          <span className="ac-result">{ev.result}</span>
        </div>
        <div className="ac-game">
          <img src={gameImageUrl(ev.img)} alt="" />
          {ev.game}
        </div>
      </div>

      <div className="coin-card">
        <small>Monedas en este LIVE</small>
        <strong>
          <CoinMark size={22} />
          {total.toLocaleString('es-MX')}
        </strong>
      </div>
    </div>
  );
}

export function Hero() {
  const loop = [...games, ...games];

  return (
    <section id="inicio" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy hero-enter">
          <h1 className="h-display hero-title">
            Tu chat ya no solo mira.
            <span className="soft">Ahora juega contigo.</span>
          </h1>
          <p className="lead">
            Livecoins conecta los regalos de tu TikTok LIVE con tus juegos y tu OBS. Una rosa suelta
            enemigos, un león trae al jefe final, y tu audiencia se queda para ver qué pasa después.
          </p>
          <div className="hero-ctas">
            <a href={DOWNLOAD_URL} className="btn btn-coin">
              <Icon name="download" size={19} />
              Descargar gratis para Windows
            </a>
            <a href="#como-funciona" className="btn btn-ghost">
              <Icon name="play" size={16} />
              Ver cómo funciona
            </a>
          </div>
          <ul className="hero-facts">
            <li>
              <Icon name="windows" size={15} />
              Windows 10 y 11
            </li>
            <li>
              <Icon name="box" size={15} />
              Versión {APP_VERSION}, {DOWNLOAD_SIZE.replace('~', '')}
            </li>
            <li>
              <Icon name="shield" size={15} />
              Gratis, sin tarjeta
            </li>
          </ul>
        </div>

        <div className="hero-enter-2">
          <LiveScene />
        </div>
      </div>

      <div className="marquee">
        <p className="marquee-label">{games.length} juegos que tu audiencia puede controlar con regalos</p>
        <div className="marquee-viewport">
          <div className="marquee-track">
            {loop.map((g, n) => (
              <div key={`${g.id}-${n}`} aria-hidden={n >= games.length ? true : undefined}>
                <GameImage game={g} eager={n < 10} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
