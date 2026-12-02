export const WHATSAPP_NUMBER = '522202079074';
export const PREMIUM_PRICE = '$17 USD';
export const APP_VERSION = '1.7.24';
export const DOWNLOAD_URL =
  'https://github.com/paleteriadeyellow-tech/exe/releases/download/world/Livecoins.Setup.1.7.24.exe';
export const DOWNLOAD_SIZE = '~506 MB';
export const RELEASES_URL = 'https://github.com/paleteriadeyellow-tech/exe/releases';
export const AGENCY_APPLY_URL =
  'https://www.tiktok.com/tcn/scout_creators?use_spark=1&__live_platform__=webcast&hide_nav_bar=1&web_fit_status_bar=1&agency_scout_source=qr_code_leads&ShareLinkID=7373591056006957829';

export const TUTORIAL_VIDEO_ID = 'YBLo2J0khbo';
export const TUTORIAL_VIDEO_START = 15;
export const TUTORIAL_VIDEO_URL = `https://www.youtube.com/watch?v=${TUTORIAL_VIDEO_ID}&t=${TUTORIAL_VIDEO_START}s`;
export const tutorialThumbnailUrl = `https://img.youtube.com/vi/${TUTORIAL_VIDEO_ID}/hqdefault.jpg`;

export function tutorialEmbedUrl(autoplay = false) {
  const params = new URLSearchParams({
    start: String(TUTORIAL_VIDEO_START),
    rel: '0',
    modestbranding: '1',
  });
  if (autoplay) params.set('autoplay', '1');
  return `https://www.youtube.com/embed/${TUTORIAL_VIDEO_ID}?${params}`;
}

export function whatsappBuyUrl(username = '') {
  const msg = `Hola, quiero comprar el Plan Premium (${PREMIUM_PRICE}/mes) de Livecoins.${username ? ` Mi usuario es: ${username}` : ''}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/** Rutas bajo /screenshots/ (public/) */
export const screenshots = {
  login: 'media/app/panel-juegos.webp',
  panel: 'media/app/panel-juegos.webp',
  videosAi: 'screenshots/videos-ai.png',
  acciones: 'media/app/acciones.webp',
  regalos: 'media/app/regalos.webp',
  alertasSonoras: 'media/app/alertas-sonoras.webp',
  chatTts: 'media/app/chat-tts.webp',
  temporizador: 'media/app/temporizador.webp',
  winscounter: 'screenshots/overlay-winscounter.png',
  joinlive: 'screenshots/overlay-joinlive.png',
  meta: 'screenshots/overlay-meta.png',
  batallalikes: 'screenshots/overlay-batallalikes.png',
} as const;

export const stats = [
  { value: '40+', label: 'Overlays para OBS' },
  { value: '28', label: 'Minijuegos conectados' },
  { value: APP_VERSION, label: 'Versión actual App PC' },
  { value: '3:4', label: 'Formato TikTok LIVE' },
];

export const HERO_REEL = 'cofre';

/** Animaciones reales de la app (mp4 ligero + póster webp en /media/reels). */
export const reels = [
  { id: 'guante', label: 'Guante' },
  { id: 'cofre', label: 'Cofre TikTok' },
  { id: 'corgi', label: 'Quiéreme' },
  { id: 'enigma', label: 'Enigma' },
  { id: 'guardian', label: 'Guardián' },
  { id: 'x3', label: 'Combo x3' },
] as const;

export const reelVideo = (id: string) => `media/reels/${id}.mp4`;
export const reelPoster = (id: string) => `media/reels/${id}.webp`;

/** Novedades recientes, con capturas reales de los overlays. */
export const novedades = [
  { id: 'corazones', title: 'Contador de corazones', desc: 'Barra de vidas estilo gamer que baja con cada regalo.', img: 'media/overlays/corazones.webp', tag: 'Nuevo' },
  { id: 'nivel-fan', title: 'Subida de nivel de fan', desc: 'Animación cuando un fan sube de nivel en tu LIVE.', img: 'media/overlays/nivel-fan.webp', tag: 'Nuevo' },
  { id: 'creditos', title: 'Créditos del live', desc: 'Cierra tu transmisión como película, con tus donadores.', img: 'media/overlays/creditos.webp', tag: 'Nuevo' },
  { id: 'arbol', title: 'Árbol de Navidad', desc: 'Esferas con la foto de quien envía el regalo.', img: 'media/overlays/arbol.webp', tag: 'Navidad' },
  { id: 'combo', title: 'Combo de regalos', desc: '7 diseños para mostrar rachas de regalos en pantalla.', img: 'media/overlays/combo.webp', tag: '7 diseños' },
  { id: 'navidad', title: 'Jarrón navideño', desc: 'Se llena con cada regalo, con luces y nieve.', img: 'media/overlays/navidad.webp', tag: 'Navidad' },
  { id: 'metas', title: 'Barras de meta PRO', desc: 'Metas de monedas, likes y seguidores con efectos.', img: 'media/overlays/metas.webp', tag: 'PRO' },
  { id: 'ranking', title: 'Ranking rotatorio', desc: 'Top likes y top diamantes que se alternan solos.', img: 'media/overlays/ranking.webp', tag: 'Top' },
] as const;

export const extras = [
  { id: 'streamdeck', title: 'Plugin de Stream Deck', desc: 'Dispara acciones, sonidos y videos desde tu Elgato Stream Deck con un toque.', img: 'media/app/streamdeck.webp' },
  { id: 'android', title: 'App para Android', desc: 'Stickers, sonidos y alertas desde tu celular, sincronizados con tu PC.', img: 'media/app/android.webp' },
] as const;

export const giftReactions = [
  {
    id: 'mari0',
    emoji: '🍄',
    name: 'Mari0',
    result: 'Spawn de enemigos en el nivel',
    detail: 'El chat tira un regalo y Mari0 se llena de acción.',
    accent: 'cyan',
  },
  {
    id: 'mslug',
    emoji: '🎖️',
    name: 'Metal Slug',
    result: 'Oleada de enemigos en pantalla',
    detail: 'Un regalo dispara una oleada. El LIVE se pone intenso.',
    accent: 'gold',
  },
  {
    id: 'cubo',
    emoji: '💣',
    name: 'Cubo TNT',
    result: 'Explosión y spawn en Bedrock',
    detail: 'El Cubo TNT estalla y el chat ve el caos en vivo.',
    accent: 'pink',
  },
] as const;

export const features = [
  {
    icon: '🎮',
    title: 'Regalos → Acciones en juego',
    desc: 'Cada rosa, león o regalo dispara spawns, efectos y comandos en tiempo real dentro del juego.',
  },
  {
    icon: '📺',
    title: 'Overlays listos para OBS / Live Studio',
    desc: 'Copia el enlace, pégalo en OBS o Live Studio. Contadores, metas, batallas y alertas visuales.',
  },
  {
    icon: '🔊',
    title: 'Alertas de sonido y video',
    desc: 'Personaliza qué regalo reproduce un sonido, imagen o clip en tu stream.',
  },
  {
    icon: '⚔️',
    title: 'Batallas de regalos y likes',
    desc: 'Competencias en vivo con barras animadas que enganchan al chat.',
  },
  {
    icon: '🔗',
    title: 'Webhook y TTS',
    desc: 'Integra herramientas externas y deja que TikTok lea los mensajes en voz alta.',
  },
  {
    icon: '💻',
    title: 'App de escritorio (.exe)',
    desc: `Instala Livecoins ${APP_VERSION} en Windows. Juegos locales + relay a la nube.`,
  },
];

export function gameImageUrl(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export type GameItem = {
  id: string;
  name: string;
  /** Ruta en el servidor Livecoins, ej. /img/minecraft-card.jpg */
  img: string;
  webp?: string;
  premium?: boolean;
  badge?: string;
};

/** Mismo orden y arte que la pestaña Juegos del panel Livecoins */
export const games: GameItem[] = [
  { id: 'minecraft', name: 'Minecraft', img: '/img/minecraft-card.jpg', webp: '/img/minecraft-card.webp' },
  { id: 'mcservidor', name: 'Servidor Minecraft', img: '/img/mcservidor-card.png', badge: 'Servidor local' },
  { id: 'mcparkour', name: 'Minecraft Parkour', img: '/img/mcparkour-card.jpg', webp: '/img/mcparkour-card.webp' },
  { id: 'mckoth', name: 'Minecraft KOTH', img: '/img/mckoth-card.jpg', webp: '/img/mckoth-card.webp' },
  { id: 'mcfarm', name: 'Minecraft Farm', img: '/img/mcfarm-card.jpg', webp: '/img/mcfarm-card.webp' },
  { id: 'mcshooter', name: 'Minecraft Shooters', img: '/img/mcshooter-card.png' },
  { id: 'bedrock', name: 'Cubo TNT · Bedrock', img: '/img/bedrock-card.jpg', webp: '/img/bedrock-card.webp' },
  { id: 'sandbox', name: 'Sandbox', img: '/img/sandbox-card.jpg', webp: '/img/sandbox-card.webp' },
  { id: 'roblox', name: 'Golden Keycaps · Roblox', img: '/img/roblox.png' },
  { id: 'roblox3', name: 'Roblox Parkour', img: '/img/roblox3.png' },
  { id: 'mario', name: 'Super Mario Bros X2', img: '/img/mariobros-card.jpg', webp: '/img/mariobros-card.webp' },
  { id: 'smb3', name: 'Super Mario Bros. 3', img: '/img/smb3-card.png' },
  { id: 'smw', name: 'Super Mario World', img: '/img/smw-card.jpg' },
  { id: 'mari0', name: 'Mari0', img: '/img/mari0-card.png', badge: 'Nueva versión' },
  { id: 'pvz', name: 'Plants vs Zombies', img: '/img/plantasvszombies-card.jpg', webp: '/img/plantasvszombies-card.webp', badge: 'v2.6' },
  { id: 'pvzhybrid', name: 'PvZ Pack', img: '/img/pvzhybrid-card.jpg', webp: '/img/pvzhybrid-card.webp', premium: true },
  { id: 'pvzfusion', name: 'PvZ Fusion', img: '/img/pvzfusion-card.jpg', premium: true },
  { id: 'repo', name: 'R.E.P.O.', img: '/img/repo-card.jpg', webp: '/img/repo-card.webp', premium: true, badge: 'UPDATE v12.0' },
  { id: 'l4d', name: 'Left 4 Dead 2', img: '/img/l4d2-card.png', premium: true },
  { id: 'gtavkoth', name: 'King of the Hill · GTA V', img: '/img/gtavkoth-card.png', premium: true },
  { id: 'gtavchaos', name: 'GTA V Chaos Mod', img: '/img/gtavchaos-card.png', premium: true },
  { id: 'gtavchiliad', name: 'Monte Chiliad · GTA V', img: '/img/gtavchiliad-card.png', premium: true },
  { id: 'unturned', name: 'Unturned', img: '/img/unturned-card.png', premium: true },
  { id: 'flappy', name: 'FlappyBird', img: '/img/flappy-card.png' },
  { id: 'mk64', name: 'Mario Kart 64', img: '/img/mk64-card.png' },
  { id: 'ctr', name: 'Crash Team Racing', img: '/img/ctr-card.jpg', webp: '/img/ctr-card.webp', premium: true },
  { id: 'mslug', name: 'Metal Slug', img: '/img/metalslug.png', badge: 'Nueva versión' },
  { id: 'gdash', name: 'Geometry Dash', img: '/img/gdash/gdash-card.jpg', webp: '/img/gdash/gdash-card.webp', premium: true },
];

export const featuredGameIds = [
  'pvzfusion',
  'gtavchaos',
  'repo',
  'l4d',
  'ctr',
  'minecraft',
  'mk64',
  'flappy',
  'mari0',
  'gdash',
] as const;

export function publicAsset(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean.split('/').map(encodeURIComponent).join('/')}`;
}

export const appTabs = [
  { id: 'juegos', label: 'Guante AI', icon: '🎬', video: 'Guante1.webm' },
  { id: 'overlays', label: 'Guantess AI', icon: '🎬', video: 'guantess-alpha.webm' },
  { id: 'alertas', label: 'Quiereme AI', icon: '🎬', video: 'Quiereme.webm' },
  { id: 'batallas', label: 'Kitty AI', icon: '🎬', video: 'Kitty x3.webm' },
  { id: 'webhook', label: 'Nivel 30 AI', icon: '🎬', video: 'nivel30.webm' },
] as const;

export type AppTabId = (typeof appTabs)[number]['id'];

export const planFree = [
  'Alertas de sonido (hasta 5)',
  'Videos y batallas básicas',
  'Overlays esenciales',
  'Juegos principales (Mario, PvZ, MC…)',
  '1 perfil de configuración',
  'Panel web gratis',
];

export const planPremium = [
  'Todo ilimitado — sin topes',
  'PvZ Pack, PvZ Fusion, R.E.P.O., L4D2, CTR, GD',
  '40+ overlays desbloqueados',
  'TTS de TikTok',
  'Perfiles ilimitados',
  'App PC con todos los juegos',
  'Soporte prioritario por WhatsApp',
];

export const planAgency = [
  'Todo el Plan Premium incluido',
  '$0 mientras pertenezcas a la agencia',
  'Soporte 1 a 1 para tu LIVE',
  'Entrenamiento de habilidades LIVE',
  'Oportunidades para crecer en TikTok',
  'Activación de Livecoins sin pago mensual',
];

export const downloadSteps = [
  'Descarga el instalador para Windows',
  'Ejecuta Livecoins Setup y sigue el asistente',
  'Inicia sesión con tu cuenta de TikTok LIVE',
  'Conecta overlays en OBS y configura tus juegos',
];
