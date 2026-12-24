export interface PoemEntry {
  id: string;
  title: string;
  subtitle: string;
  author: 'Arturo' | 'Yaretzi Luzcelli';
  date: string;
  stanzas: string[];
  tag: string;
}

export const aotEpigraph = {
  quote: '“Este mundo es cruel… y sin embargo, contigo sigue siendo hermoso.”',
  sub: 'Más allá de todas las murallas y al otro lado del mar, mi libertad siempre fue encontrarte.',
};

export const poemsCollection: PoemEntry[] = [
  {
    id: 'olor-a-fresas',
    title: 'Olor a fresas, mi refugio',
    subtitle: 'Escrito en la madrugada de tu cumpleaños',
    author: 'Arturo',
    date: '17 de julio de 2026 • 12:06 AM',
    tag: 'Fresa & Luna',
    stanzas: [
      'Vamos junto a la luna, yo te llevo.\nMe enamoras con tu voz y con tus sueños.',
      'Tengamos una historia hermosa que, sin importar nada, valga totalmente la pena; sin arrepentimientos, hecha de verdad.',
      'Para alguien a quien no le importaban muchas cosas en este mundo, tú te volviste mi prioridad, imaginando las mañanas en las que despierte a tu lado.',
      'Mi delicada flor.\nOlor a fresas.\nUna calidez que me ha hecho sentir que toda mi vida tuve frío.\nUn refugio.\nTranquilidad.',
      'Brillas de entre todas las estrellas.\nMe pierdo tanto en tu mente, quisiera verte más.\nCuéntame una historia en la que todo pase y termine con un final feliz.',
    ],
  },
  {
    id: 'dos-lunas-y-cafe',
    title: 'Dos lunas oscuras y café por la mañana',
    subtitle: 'Las palabras de mi poeta',
    author: 'Yaretzi Luzcelli',
    date: '3 de octubre de 2026',
    tag: 'Mi Poeta',
    stanzas: [
      'Me puse a pensar en ti todo este tiempo, en cada parte de ti, no solo físico sino emocional: en tu forma tan hermosa de ser, en las risas que siempre me sacas, en lo cálido de tus abrazos.',
      'Tus hermosos ojos, que dices que no te gustan pero a mí me encantan: es como ver dos lunas; son oscuros, profundos, pero con un brillo único, como el café que siempre calma una mañana pesada.',
      'Tu risa, tan hermosa como la brisa de verano o las olas del mar; esa sonrisa tuya que amo tanto como amo las gotas de lluvia. Eres la calma después de una tormenta.',
      'No diré que eres mi salvavidas, pero sí la persona que saca a relucir mi verdadero yo, la persona que sanó mi corazón, la que me enseñó que el amor puede ser tranquilo, lleno de risas, apoyo incondicional y futuro.',
    ],
  },
  {
    id: 'nina-de-mis-ojos',
    title: 'La niña de mis ojos cansados',
    subtitle: 'De madrugada, viéndote luchar por tu futuro',
    author: 'Arturo',
    date: '18 de agosto de 2026 • 1:55 AM',
    tag: 'Tinta Nocturna',
    stanzas: [
      'Todos los días se levanta cargando con el peso de la vida, con silencios que dolieron por años, y aun así continúa: porque quiere un futuro brillante, quiere vivir sin límites, quiere sentir cada instante.',
      'La niña de mis ojos ama de una forma apasionada, sincera, cálida y real; ama con todo su ser, dispuesta a luchar por los suyos sin importar cuánto cueste.',
      'La niña de mis ojos es mi más grande orgullo y la luz que ilumina mis noches más oscuras.',
      'Nunca olvides que hay alguien en este mundo que te ama con todo el corazón, que está sumamente orgulloso de quién eres y de quién serás.',
    ],
  },
  {
    id: 'my-melody-fresa',
    title: 'Tú eres mi fresa',
    subtitle: 'Pequeño verso entre mensajes',
    author: 'Yaretzi Luzcelli',
    date: '11 de septiembre de 2026',
    tag: 'Dulzura',
    stanzas: [
      'Es lindo que me veas en cada pequeña cosa que me gusta…\ny ¿sabes algo? A My Melody le gustan las fresas,\ny tú eres mi fresa, mi amor:\nllenas de color y tranquilidad mi vida.',
    ],
  },
  {
    id: 'madrugada-y-cartas',
    title: 'Caja de cartas y tu voz a medianoche',
    subtitle: 'Cuando el insomnio se cura escuchándote',
    author: 'Arturo',
    date: '10 de agosto de 2026 • 6:56 AM',
    tag: 'Insomnio',
    stanzas: [
      '¿Alguna vez has despertado en la madrugada por sueños pesados que antes no te dejaban volver a dormir… pero esta vez todo se siente distinto?',
      'Esta vez buscas en tu caja las cartas que te escribió tu amada, te pones los audífonos y escuchas los audios que tienes guardados: riendo, llorando de felicidad o medio dormida, pero en cada uno dejando un “te amo” que vuelve a poner en paz la noche.',
    ],
  },
  {
    id: 'letania-yaretzi',
    title: 'Todo lo que amo cuando digo tu nombre',
    subtitle: 'Sin sentir caos, sin sentir miedo',
    author: 'Arturo',
    date: '26 de julio de 2026 • 12:35 AM',
    tag: 'Promesa',
    stanzas: [
      'Me mostraste que puedo amar sin sentir caos interno, sin sentirme insuficiente, sin sentirme condicionado ni demasiado intenso; me mostraste que amar no tiene por qué doler.',
      'Amo quién eres, amo cómo eres, amo lo que crees y quién serás.\nAmo tu sensibilidad, tus valores, tus ojitos.\nAmo a Yare, a mi Castorsita, a mi lugar seguro, a mi mejor amiga y compañera de aventuras.',
      'Simplemente quiero estar en tus brazos sintiendo que el mundo no es del todo malo, porque estás tú en él.',
    ],
  },
];
