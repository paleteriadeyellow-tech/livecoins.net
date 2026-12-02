import { useEffect, useState } from 'react';
import {
  APP_VERSION,
  DOWNLOAD_SIZE,
  DOWNLOAD_URL,
  HERO_REEL,
  gameImageUrl,
  games,
  publicAsset,
  reelPoster,
  reelVideo,
} from '../data/content';
import { Icon } from './Icon';
import { CoinMark } from './Logo';
import { LazyVideo } from './LazyVideo';
import { Wall } from './Wall';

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
  const cycle = events.reduce((a, e) => a + e.coins, 0);
  const total =
    30000 + Math.floor(tick / events.length) * cycle + events.slice(0, i + 1).reduce((a, e) => a + e.coins, 0);

  useEffect(() => {
    const t = window.setInterval(() => {
      if (!document.hidden) setTick((n) => n + 1);
    }, 3200);
    return () => window.clearInterval(t);
  }, []);

  const lines = [chat[tick % chat.length], chat[(tick + 1) % chat.length]];

  return (
    <div className="scene" role="img" aria-label="Simulación de un TikTok LIVE: los regalos activan acciones en el juego">
      <div className="scene-glow" />
      <div className="phone">
        <div className="phone-screen">
          <LazyVideo src={reelVideo(HERO_REEL)} poster={reelPoster(HERO_REEL)} label="Animación de regalo de Livecoins" />
          <div className="phone-shade" />
          <div className="phone-top">
            <span className="p-avatar" />
            <span className="p-user">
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
            <div key={`t-${tick}`} className="gift-toast">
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

      <div key={`c-${tick}`} className="glass float-card action-card">
        <div className="ac-head">
          <span className="dot" />
          Livecoins lo activó
        </div>
        <p className="ac-gift">
          {ev.emoji} {ev.gift} ×{ev.count}
        </p>
        <p className="ac-result">{ev.result}</p>
        <div className="ac-game">
          <img src={gameImageUrl(ev.img)} alt="" width={28} height={28} />
          {ev.game}
        </div>
      </div>

      <div className="glass float-card coin-card">
        <small>Monedas en este LIVE</small>
        <strong>
          <CoinMark size={22} />
          {total.toLocaleString('es-MX')}
        </strong>
      </div>

      <div className="glass float-card overlay-card">
        <img src={publicAsset('media/overlays/corazones.webp')} alt="" width={306} height={171} />
        <span>Overlay · Contador de corazones</span>
      </div>
    </div>
  );
}

export function Hero() {
  const free = games.filter((g) => !g.premium).length;
  const numbers = [
    { k: String(games.length), v: 'juegos conectados a tus regalos' },
    { k: '40+', v: 'overlays para OBS y Live Studio' },
    { k: String(free), v: 'juegos gratis para empezar' },
    { k: '$0', v: 'para descargar, sin tarjeta' },
  ];

  return (
    <>
      <section id="inicio" className="hero">
        <Wall />
        <div className="hero-shade" />
        <div className="wrap hero-grid">
          <div className="hero-copy enter">
            <span className="chip glass">
              <i className="live-dot" />
              Nuevo · Livecoins {APP_VERSION} para Windows
            </span>
            <h1 className="display">
              Tu chat ya no solo mira. <span className="grad">Ahora juega contigo.</span>
            </h1>
            <p className="lead">
              Livecoins conecta los regalos de tu TikTok LIVE con tus juegos y tu OBS. Una rosa suelta
              enemigos, un león trae al jefe final, y tu audiencia se queda para ver qué pasa después.
            </p>
            <div className="hero-ctas">
              <a href={DOWNLOAD_URL} className="btn btn-coin btn-lg">
                <Icon name="download" size={19} />
                Descargar gratis
              </a>
              <a href="#como-funciona" className="btn btn-glass btn-lg">
                <Icon name="play" size={15} />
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
                Versión {APP_VERSION} · {DOWNLOAD_SIZE.replace('~', '')}
              </li>
              <li>
                <Icon name="shield" size={15} />
                Release oficial en GitHub
              </li>
            </ul>
          </div>
          <div className="enter-2">
            <LiveScene />
          </div>
        </div>
      </section>

      <section className="numbers" aria-label="Livecoins en cifras">
        <div className="wrap">
          <ul className="glass numbers-bar">
            {numbers.map((n) => (
              <li key={n.v}>
                <strong>{n.k}</strong>
                <span>{n.v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
