import { useState } from 'react';
import { DOWNLOAD_URL, games, PREMIUM_PRICE } from '../data/content';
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
    <section id="juegos" className="section section-alt">
      <div className="wrap">
        <div className="section-head split">
          <div>
            <p className="kicker">Catálogo</p>
            <h2 className="h-section">Juegos que el chat ya sabe controlar</h2>
          </div>
          <div style={{ display: 'grid', gap: 20 }}>
            <p className="lead">
              Minecraft, Mario, Plants vs Zombies, GTA V y más, conectados y listos. Empiezas con{' '}
              {free.length} gratis y Premium abre el resto.
            </p>
            <div className="filter" role="group" aria-label="Filtrar juegos">
              {options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={filter === o.id}
                  onClick={() => setFilter(o.id)}
                >
                  {o.label}
                  <span className="count">{o.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="games">
          {visible.map((g) => (
            <li key={g.id} className="game">
              <div className="game-art">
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

        <div className="games-foot">
          <p>
            <b>Todo el catálogo por {PREMIUM_PRICE} al mes.</b> Incluye PvZ Fusion, R.E.P.O., Left 4
            Dead 2, GTA V, Crash Team Racing y Geometry Dash.
          </p>
          <a href={DOWNLOAD_URL} className="btn btn-coin">
            <Icon name="download" size={18} />
            Descargar y probar gratis
          </a>
        </div>
      </div>
    </section>
  );
}
