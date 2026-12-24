export type RouteKey =
  | 'welcome'
  | 'menu'
  | 'refugio'
  | 'poet'
  | 'music'
  | 'gallery'
  | 'reasons';

export interface RouteMeta {
  key: RouteKey;
  path: string;
  title: string;
  description: string;
  depth: number;
  label: string;
}

export const ROUTES: Record<RouteKey, RouteMeta> = {
  welcome: {
    key: 'welcome',
    path: '/',
    title: 'Luzecita | Tinta & Fresa',
    description:
      'Donde tu noche oscura en blanco y negro, tus guitarras y tu poesía se encuentran con tu lado dulce que huele a fresas.',
    depth: 0,
    label: 'Portada',
  },
  menu: {
    key: 'menu',
    path: '/universo',
    title: 'Nuestro Universo | Luzecita',
    description:
      'Explora cada rincón de Luzecita: Tu Refugio, La Cartita, Cuerdas y Melancolía, Galería VSCO y 1,000 razones reales.',
    depth: 1,
    label: 'Universo',
  },
  refugio: {
    key: 'refugio',
    path: '/refugio',
    title: 'Tu Refugio Seguro | Luzecita',
    description:
      'Sin importar lo que pase, todo va a estar bien. Tú eres buena. Mensajes reales, afirmaciones, respiración 4-4-6 y rincón Sanrio.',
    depth: 2,
    label: 'Tu Refugio',
  },
  poet: {
    key: 'poet',
    path: '/poeta',
    title: 'La Cartita & Mi Poeta | Luzecita',
    description:
      'Carta interactiva en hoja de libreta rayada con washi tape y antología poética rescatada de nuestras madrugadas.',
    depth: 2,
    label: 'Mi Poeta',
  },
  music: {
    key: 'music',
    path: '/musica',
    title: 'Cuerdas & Melancolía | Luzecita',
    description:
      'Playlists de Spotify, Deftones, Nirvana, Måneskin, Mon Laferte y 117 tarjetitas 5×5 cm imprimibles.',
    depth: 2,
    label: 'Música',
  },
  gallery: {
    key: 'gallery',
    path: '/galeria',
    title: 'Galería VSCO & Álbum | Luzecita',
    description:
      'Muro masonry estilo VSCO con el álbum compartido Etzi de Google Photos, retratos de @arthur-etzi, Museo Original y My Melody.',
    depth: 2,
    label: 'Galería',
  },
  reasons: {
    key: 'reasons',
    path: '/razones',
    title: '1,000 Razones Reales | Luzecita',
    description:
      'Mil mensajes reales curados de 346,836 textos, postres favoritos y aroma a fresas.',
    depth: 2,
    label: '1,000 Razones',
  },
};

export const ROUTE_LIST: RouteMeta[] = Object.values(ROUTES);

export function getRouteMetaByPath(pathname: string): RouteMeta {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return ROUTE_LIST.find((r) => r.path === normalized) ?? ROUTES.welcome;
}
