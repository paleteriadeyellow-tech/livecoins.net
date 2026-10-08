import { gameImageUrl, type GameItem } from '../data/content';

/** Portada de juego: usa WebP cuando existe y cae a JPG/PNG. */
export function GameImage({ game, eager = false }: { game: GameItem; eager?: boolean }) {
  const img = (
    <img
      src={gameImageUrl(game.img)}
      alt={game.name}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      width={220}
      height={308}
    />
  );
  if (!game.webp) return img;
  return (
    <picture>
      <source srcSet={gameImageUrl(game.webp)} type="image/webp" />
      {img}
    </picture>
  );
}
