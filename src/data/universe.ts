export interface SonicArtist {
  name: string;
  vibe: string;
  side: 'dark' | 'melancholy';
  note: string;
}

export const sonicArtists: SonicArtist[] = [
  {
    name: 'Deftones',
    vibe: 'Guitarras densas, ensueño oscuro y gravedad nocturna',
    side: 'dark',
    note: 'Esa atmósfera pesada y flotante donde tu lado oscuro y tu ternura chocan en cámara lenta.',
  },
  {
    name: 'Nirvana',
    vibe: 'Distorsión cruda y honestidad sin filtro',
    side: 'dark',
    note: '“Adoro las canciones de Nirvana, llevo rato escuchándolas” — 30 de junio de 2026.',
  },
  {
    name: 'Måneskin',
    vibe: 'Fuego eléctrico, bajo marcado y complicidad desde junio',
    side: 'dark',
    note: '“Qué genial que igual escuches Måneskin, eres la segunda persona que me dice que los conoce jajaja” — 4 de junio de 2026.',
  },
  {
    name: 'Mon Laferte',
    vibe: 'Melancolía intensa, poesía desgarrada y bolero nocturno',
    side: 'melancholy',
    note: 'Para el corazón de poeta que siente cada letra hasta los huesos.',
  },
];

export interface SweetDetail {
  title: string;
  detail: string;
  badge: string;
}

export const sweetEssence: SweetDetail[] = [
  {
    title: 'Aroma a fresas',
    detail: 'Tu sello particular: suave, cálido y dulce incluso en medio de los días más grises.',
    badge: 'Esencia',
  },
  {
    title: 'Fresas con chocolate & pasteles',
    detail: 'El antojo eterno que siempre aparece a media tarde o después de un día largo.',
    badge: 'Postre favorito',
  },
  {
    title: 'Galletas de chocolate & gatitos',
    detail: 'El lema oficial de nuestro rincón en VSCO e Instagram: “kitties and chocolate cookies”.',
    badge: 'arthur.etzi',
  },
  {
    title: 'Helado de galleta, chocoflan y lechita de fresa',
    detail: 'Tu botiquín dulce oficial junto a My Melody y Pompompurin.',
    badge: 'Dulcería',
  },
  {
    title: 'Attack on Titan',
    detail: 'La lealtad, la bufanda roja, la fantasía y las ganas de mirar qué hay más allá de las murallas.',
    badge: 'Anime favorito',
  },
  {
    title: 'Nuestros mil nombres',
    detail: 'Castorsita (850 veces), Kachorrita (493), Luzecita (142), Bambi y Lunita.',
    badge: '346,836 mensajes',
  },
];
