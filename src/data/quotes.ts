export interface FeaturedQuote {
  text: string;
  author: string;
}

export const featuredQuotes: FeaturedQuote[] = [
  {
    text: '“Mi paz, mi tranquilidad, mi calma y mi lugar seguro eres tú, mi amor.”',
    author: 'Yaretzi Luzcelli',
  },
  {
    text: '“Siempre te voy a amar en todas tus versiones posibles, amor.”',
    author: 'Yaretzi Luzcelli',
  },
  {
    text: '“Eternamente juntos, siempre. Solo tú y yo.”',
    author: 'Yaretzi Luzcelli',
  },
  {
    text: '“Cada latido es simplemente para ti.”',
    author: 'Yaretzi Luzcelli',
  },
  {
    text: '“Tú eres todo lo que necesito para vivir.”',
    author: 'Yaretzi Luzcelli',
  },
  {
    text: '“Admito que ayer lloré porque me dio tanta felicidad tenerte conmigo.”',
    author: 'Arturo',
  },
];

export interface PlaylistItem {
  title: string;
  src: string;
}

export const playlists: PlaylistItem[] = [
  {
    title: 'Playlist de Spotify para nosotros',
    src: 'https://open.spotify.com/embed/playlist/2UiSKv4Zmr0Wp0dWzJNQM3?utm_source=generator&si=4200a83d7776414a',
  },
  {
    title: 'Segunda playlist de Spotify para nosotros',
    src: 'https://open.spotify.com/embed/playlist/6o3z3zSA5VCG1jAIE3jSUM?utm_source=generator&theme=0',
  },
];
