import { useState } from 'react';
import { DOWNLOAD_URL, games, PREMIUM_PRICE, whatsappBuyUrl } from '../data/content';
import { GameImage } from './GameImage';
import { Icon } from './Icon';

type Filter = 'todos' | 'gratis' | 'premium';

export function GamesGrid() {
  const [filter, setFilter] = useState<Filter>('todos');
  const free = games.filter((g) => !g.premium);
  const premium = games.filter((g) => g.premium);
  const visible = filter === 'todos' ? games : filter === 'gratis' ? free : premium;

  const options: { id: Filter; label: string; count: number }[] = [
    { id: 'todos', label: 'Todos', count: games.length },
    { id: 'gratis', label: 'Gratis', count: free.length },
    { id: 'premium', label: 'Premium', count: premium.length },
  ];

  return (
    <section id="juegos" className="section">
      <div className="wrap">
        <div className="sec-head split">
          <div>
            <span className="eyebrow">Juegos</span>
            <h2 className="title">{games.length} juegos que tu chat ya sabe controlar</h2>
          </div>
          <div style={{ display: 'grid', gap: 20, justifyItems: 'start' }}>
            <p className="lead">
              Minecraft, Mario, Plants vs Zombies, GTA V y más, listos para conectar. Empiezas con{' '}
              {free.length} gratis y Premium abre el resto.
            </p>
            <div className="seg" role="group" aria-label="Filtrar juegos">
              {options.map((o) => (
                <button key={o.id} type="button" aria-pressed={filter === o.id} onClick={() => setFilter(o.id)}>
                  {o.label}
                  <span className="count">{o.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="games">
          {visible.map((g) => (
            <li key={g.id} className="game-item">
              <div className="game">
                <GameImage game={g} />
                {g.premium && <span className="game-badge">Premium</span>}
              </div>
              <p className="game-name">
                {g.name}
                {g.badge && <small>{g.badge}</small>}
              </p>
            </li>
          ))}
        </ul>

        <div className="games-cta glass">
          <div>
            <strong>Todo el catálogo por {PREMIUM_PRICE} al mes</strong>
            <p>Incluye PvZ Fusion, R.E.P.O., Left 4 Dead 2, GTA V, Crash Team Racing y Geometry Dash.</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href={DOWNLOAD_URL} className="btn btn-line">
              <Icon name="download" size={18} />
              Probar gratis
            </a>
            <a href={whatsappBuyUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-coin">
              <Icon name="chat" size={18} />
              Comprar Premium
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
