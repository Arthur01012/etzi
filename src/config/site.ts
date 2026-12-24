import { sanrioStickers } from '../data/characters';

export const siteConfig = {
  name: 'Luzecita',
  fullTitle: 'Luzecita | Tinta & Fresa',
  tagline: 'tinta nocturna & aroma a fresas',
  description:
    'Un rincón interactivo de poesía, música, fotografía en blanco y negro y aroma a fresas. Para Yaretzi Luzcelli.',
  url: 'https://arthur01012.github.io/etzi/',
  themeColorDark: '#0d0b10',
  themeColorLight: '#fdf2f4',
  ogImage: './og-cover.png',
  icon: './apple-touch-icon.png',
  authors: {
    partner: 'Yaretzi Luzcelli',
    creator: 'Arturo',
    coupleLabel: 'Yaretzi + Arturo',
    messageCountLabel: '346,836 mensajes',
  },
  guideAvatar: sanrioStickers.myMelodyHappy,
  defaultTheme: 'ink' as 'ink' | 'strawberry',
  storageKeys: {
    theme: 'luzecita-theme',
  },
} as const;
