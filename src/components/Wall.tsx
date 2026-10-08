import { games } from '../data/content';
import { GameImage } from './GameImage';

/** Muro 3D de portadas que se desplaza lento de fondo. */
export function Wall() {
  const tiles = [...games, ...games, ...games, ...games];
  return (
    <div className="wall" aria-hidden="true">
      <div className="wall-plane">
        <div className="wall-track">
          {tiles.map((g, n) => (
            <GameImage key={`${g.id}-${n}`} game={g} eager />
          ))}
        </div>
      </div>
    </div>
  );
}
