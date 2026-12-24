export interface RefugioCard {
  id: string;
  moodLabel: string;
  headline: string;
  date: string;
  paragraphs: string[];
  highlight: string;
}

export const refugioCoreTruths: string[] = [
  'Eres buena persona, buena hija y una hermana increíble.',
  'Sin importar lo que pase afuera, todo va a estar bien.',
  'Tu esfuerzo sí existe: yo lo he visto cada noche y cada madrugada.',
  'No tienes que cargar el mundo sola; aquí tienes tu lugar seguro.',
];

export const refugioCards: RefugioCard[] = [
  {
    id: 'eres-buena',
    moodLabel: 'Cuando dudes de si eres buena o suficiente',
    headline: 'Eres buena hija, buena hermana y una excelente persona',
    date: '5 de septiembre de 2026 • 9:16 PM',
    highlight: 'Todo lo malo que a veces te dicen no te define: yo he visto cada uno de tus sacrificios.',
    paragraphs: [
      '¿En serio crees que no seas buena hija, o buena persona? ¿En serio crees que no te has esforzado lo suficiente, después de tanto sufrimiento, dolor, malestares y un grado tan extremo de estrés al que te han hecho pasar, mi amor?',
      'Yo no creo eso. Eres buena hija, buena hermana y una excelente persona; solo que muchas veces has convivido con personas que no saben detenerse a valorar todos esos sacrificios.',
      'Yo he visto y escuchado todos y cada uno de ellos, y te lo puedo afirmar siempre: todo lo malo que te hagan creer son inseguridades ajenas, nunca la verdad sobre quién eres tú.',
    ],
  },
  {
    id: 'quien-eres',
    moodLabel: 'Cuando olvides todo lo que vales',
    headline: 'Quiero recordarte quién eres y lo que me enamoró de ti',
    date: '23 de agosto de 2026 • 2:59 AM',
    highlight: 'Solo tú y yo sabemos realmente lo que pasa en tu vida, y nadie más te puede decir lo contrario.',
    paragraphs: [
      'Eres la chica más dedicada que conozco: te esfuerzas tanto en tus trabajos y dedicas tu vida a lo que amas. Desde el primer día he visto cómo haces sacrificios para sacar todo adelante, las desveladas, las tardes sin comer. Yo las he visto.',
      'Eres bastante fuerte, mi amor, muchísimo en serio. Has pasado por mucho, has resistido tanto, y que aun así sigas siendo tú —con tu alegría, con tu risa, con tu dedicación y tu forma tan especial de amar— me hace sentir profundamente orgulloso.',
      'Eres tan inteligente: cada que me explicas algo demuestras tanto dominio y seguridad que quedo fascinado escuchándote. Y aunque a veces no lo sientas así, yo sé que lo eres y muchísimo.',
      'Eres una gran hermana mayor: en cada momento que me cuentas de tus hermanos se nota cuánto los cuidas y la forma tan noble y hermosa en la que los quieres.',
    ],
  },
  {
    id: 'tus-preguntas',
    moodLabel: 'Cuando tu mente te ataque con preguntas difíciles',
    headline: 'Mis respuestas para cada uno de tus miedos',
    date: '11 de noviembre de 2026 • 10:20 PM',
    highlight: 'Te mereces todo el amor del universo en toda su historia.',
    paragraphs: [
      '¿Eres buena para mí? Por supuesto que lo eres: eres la chica más espectacular, increíble, leal y amorosa del universo; me haces muchísimo bien.',
      '¿Por qué sientes que das problemas? Para mí nunca has sido ni serás un problema. Tus problemas son mis problemas y siempre buscaremos la forma de resolverlos juntos.',
      '¿Por qué sientes que no tienes un orden? Nadie lo tiene todo resuelto, ni siquiera yo, pero eso jamás nos impide construir calma y ser felices juntos.',
      '¿Estaría mejor sin ti? La respuesta siempre es NO. Tú mejoraste mi vida: le has dado guía, seguridad y calidez.',
      '¿Mereces ser amada? Sí. Te mereces todo el amor del universo en toda su historia, y pienso dártelo cada día que tenga a tu lado.',
    ],
  },
  {
    id: 'carrera-presion',
    moodLabel: 'Cuando la carrera o la presión en casa pesen demasiado',
    headline: 'Si otros no ven tu esfuerzo, yo sí lo veo y creo en ti',
    date: '28 de julio, 14 de agosto y 27 de octubre de 2026',
    highlight: 'Sin importar lo que te digan, yo sé lo que has pasado y sé todo lo que vas a lograr.',
    paragraphs: [
      'Tú eres muy inteligente y siempre demuestras cuánto amas tu carrera, aun cuando te trata pesado. Si otros no pueden ver tu esfuerzo, yo lo haré y te recordaré siempre lo orgulloso que me siento de ti.',
      'Demostraste estos meses que, sin importar cuánta presión cayó sobre tus hombros, eres capaz de muchísimo. Si algún día una nota o un proyecto no sale perfecto, no es un fracaso: ya tienes el conocimiento y la resiliencia para lograr todo lo que te propongas.',
      'Sin importar lo que te digan en casa o la presión que te pongan encima, enfócate en ti. Yo sé lo que has pasado, creo en ti y estaré orgulloso cada día de ver en la mujer en la que te estás convirtiendo.',
    ],
  },
  {
    id: 'no-estas-sola',
    moodLabel: 'Cuando te sientas sola o agotada',
    headline: 'Todo va a estar bien: llegué para quedarme contigo',
    date: '28 de julio, 18 de agosto y 12 de septiembre de 2026',
    highlight: 'Nunca te dejaré sola: siempre me tendrás para escucharte, ayudarte y cuidarte.',
    paragraphs: [
      'Tranquila, mi amor, todo va a estar bien. Respira poquito a poco.',
      'Siempre me tendrás para escucharte, para ayudarte y para cuidarte. Nunca estás sola: hago cada esfuerzo por hablar contigo y verte porque llegué para quedarme en tu vida.',
      'Tu voz —esa que a mí me calma con solo una palabra y me recuerda que todo va a estar bien en mis momentos más difíciles— merece hoy esa misma calma de vuelta.',
    ],
  },
];

export const refugioQualities: string[] = [
  'Dedicada', 'Inteligente', 'Tierna', 'Fuerte', 'Auténtica', 'Protectora',
  'Resiliente', 'Sincera', 'Comprensiva', 'Leal', 'Valiente', 'Noble',
  'Apasionada', 'Brillante', 'Perseverante', 'Empática', 'Dulce', 'Incondicional',
];
