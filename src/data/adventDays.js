/**
 * Contenido de los 24 días del Calendario de Adviento.
 *
 * Tipos soportados (`type`):
 * - 'letter'   : Carta o nota romántica con firma.
 * - 'coupon'   : Vale canjeable ("Vale por...") con botón para sellar/canjear.
 * - 'memory'   : Tarjeta estilo Polaroid para un recuerdo o foto especial.
 * - 'playlist' : Canción o soundtrack especial con frase de letra y link opcional.
 * - 'date'     : Plan o cita sorpresa con detalles de hora/vibra.
 * - 'prompt'   : Secreto o pregunta linda que se revela al tocar la tarjeta.
 *
 * Paletas de color de la puertita (`palette`):
 * 'blush' | 'cream' | 'burgundy' | 'champagne' | 'sage'
 *
 * Motivos visuales de la puertita (`motif`):
 * 'wax-seal' | 'ribbon' | 'heart' | 'star' | 'mistletoe' | 'envelope' | 'mug' | 'sparkles'
 */

export const CATEGORY_LABELS = {
  letter: 'Carta de Amor',
  coupon: 'Vale Romántico',
  memory: 'Recuerdo Especial',
  playlist: 'Nuestra Canción',
  date: 'Cita Sorpresa',
  prompt: 'Mensaje Secreto',
};

export const adventDays = [
  {
    day: 1,
    type: 'letter',
    palette: 'burgundy',
    motif: 'wax-seal',
    title: 'Empieza nuestra cuenta regresiva',
    teaser: 'Un primer abrazo en palabras',
    greeting: 'Mi amor,',
    message:
      'Quise hacerte este pequeño calendario para recordarte cada día de diciembre cuánto iluminas mi vida. Desde hoy hasta Navidad, aquí habrá un pedacito de nosotros esperando por ti.',
    signature: 'Siempre tuyo/a',
    extraNote: 'Día 1: solo para recordarte que eres mi lugar favorito.',
  },
  {
    day: 2,
    type: 'coupon',
    palette: 'cream',
    motif: 'ribbon',
    title: 'Vale por una noche de pelis y manta',
    teaser: 'Snacks infinitos incluidos',
    couponTitle: 'Maratón acogedor juntos',
    message:
      'Tú eliges la película (incluso si ya la vimos mil veces), yo me encargo de las palomitas, el chocolate caliente y de no soltarte en toda la noche.',
    validNote: 'Canjeable cualquier noche fría de este mes ♥',
  },
  {
    day: 3,
    type: 'playlist',
    palette: 'blush',
    motif: 'sparkles',
    title: 'La canción que me recuerda a ti',
    teaser: 'Dale play en tu cabeza (o aquí)',
    songTitle: 'Tu canción favorita aquí',
    artist: 'Artista especial',
    lyricQuote: '“Porque contigo hasta el silencio suena bonito.”',
    message:
      'Cada vez que suena esta melodía, no puedo evitar sonreír pensando en la primera vez que la escuchamos juntos.',
    linkUrl: '',
    linkLabel: 'Escuchar canción',
  },
  {
    day: 4,
    type: 'prompt',
    palette: 'champagne',
    motif: 'heart',
    title: 'Tres cosas que amo de ti',
    teaser: 'Toca para revelar',
    secretReveal:
      '1. Cómo se te iluminan los ojos cuando hablas de algo que amas. 2. Tu risa contagiosa. 3. La paz que siento cada vez que me abrazas.',
    message: 'Aunque en realidad la lista nunca termina...',
  },
  {
    day: 5,
    type: 'memory',
    palette: 'sage',
    motif: 'mistletoe',
    title: 'Aquel día inolvidable',
    teaser: 'Una foto en mi mente',
    memoryDate: 'Un día precioso',
    memoryLocation: 'Nuestro rincón',
    imageUrl: '',
    caption:
      'Aquí podemos poner una foto linda de los dos o recordar ese momento exacto en el que supimos que éramos el uno para el otro.',
  },
  {
    day: 6,
    type: 'date',
    palette: 'blush',
    motif: 'mug',
    title: 'Cita de café y postres',
    teaser: 'Un plan dulce para los dos',
    dateWhen: 'Este fin de semana',
    dateVibe: 'Dulce y sin prisas',
    message:
      'Salgamos a caminar un ratito, pedir algo calientito y hablar de mil tonterías sin mirar el reloj.',
  },
  {
    day: 7,
    type: 'letter',
    palette: 'cream',
    motif: 'envelope',
    title: 'Cuando tengas un día pesado',
    teaser: 'Guarda esta nota cerca',
    greeting: 'Para tus días grises,',
    message:
      'Si hoy el mundo se siente un poco ruidoso o cansado, respira hondo y acuérdate de que cuentas conmigo para absolutamente todo. Estoy muy orgulloso/a de ti.',
    signature: 'Tu fan #1',
  },
  {
    day: 8,
    type: 'coupon',
    palette: 'burgundy',
    motif: 'star',
    title: 'Vale por un masaje sin prisas',
    teaser: '100% relajación garantizada',
    couponTitle: 'Sesión de mimos y masaje',
    message:
      'Canjéalo cuando te duela la espalda, tengas frío o simplemente quieras dejarte consentir durante 30 minutos seguidos.',
    validNote: 'Sin fecha de caducidad ✨',
  },
  {
    day: 9,
    type: 'prompt',
    palette: 'champagne',
    motif: 'sparkles',
    title: 'Un deseo para nosotros',
    teaser: 'Descubre lo que pedí',
    secretReveal:
      'Que nunca nos falten motivos para reírnos hasta que nos duela la panza y mil aventuras nuevas por tachar juntos.',
    message: 'Y apenas vamos empezando a escribir nuestra historia.',
  },
  {
    day: 10,
    type: 'memory',
    palette: 'blush',
    motif: 'heart',
    title: 'Tu sonrisa favorita',
    teaser: 'Instantánea del corazón',
    memoryDate: 'Siempre',
    memoryLocation: 'Contigo',
    imageUrl: '',
    caption:
      'Podemos colocar aquí una foto tuya que me derrita o contar la anécdota más graciosa que hayamos vivido juntos.',
  },
  {
    day: 11,
    type: 'playlist',
    palette: 'sage',
    motif: 'ribbon',
    title: 'Soundtrack de invierno',
    teaser: 'Música para abrazarnos',
    songTitle: 'Canción cozy de diciembre',
    artist: 'Nuestra playlist',
    lyricQuote: '“Afuera hace frío, pero aquí adentro siempre es hogar.”',
    message: 'Guárdala para cuando vayamos en el coche o cocinemos juntos.',
    linkUrl: '',
    linkLabel: 'Abrir en Spotify',
  },
  {
    day: 12,
    type: 'letter',
    palette: 'cream',
    motif: 'wax-seal',
    title: 'Mitad de camino hacia Navidad',
    teaser: 'Ya van 12 sobres abiertos',
    greeting: 'Hola, mi vida:',
    message:
      'Ya vamos a mitad del calendario y solo quería detenerme a decirte gracias por hacer que cada día normal se sienta especial simplemente por estar tú.',
    signature: 'Con mil besos',
  },
  {
    day: 13,
    type: 'coupon',
    palette: 'blush',
    motif: 'mug',
    title: 'Vale por desayuno en la cama',
    teaser: 'Con tu bebida favorita',
    couponTitle: 'Mañana de realeza',
    message:
      'No muevas un dedo. Yo preparo algo rico para empezar la mañana y te llevo el desayuno con muchos besitos de buenos días.',
    validNote: 'Válido cualquier domingo perezoso ☕',
  },
  {
    day: 14,
    type: 'date',
    palette: 'burgundy',
    motif: 'mistletoe',
    title: 'Paseo bajo las luces',
    teaser: 'Plan nocturno romántico',
    dateWhen: 'Al caer la tarde',
    dateVibe: 'Luces navideñas & manos tomadas',
    message:
      'Vamos a ver las luces de diciembre tomados de la mano, sacar fotos borrosas y terminar con algo rico de cenar.',
  },
  {
    day: 15,
    type: 'prompt',
    palette: 'cream',
    motif: 'heart',
    title: 'Lo primero que pensé de ti',
    teaser: 'Confesión secreta',
    secretReveal:
      'Que tenías algo distinto a todo el mundo... y no me equivoqué ni un poquito.',
    message: 'Desde ese momento supe que quería conocerte mucho más.',
  },
  {
    day: 16,
    type: 'memory',
    palette: 'champagne',
    motif: 'star',
    title: 'Nuestra pequeña gran aventura',
    teaser: 'Un recuerdo dorado',
    memoryDate: 'Recuerdo #3',
    memoryLocation: 'Nuestro lugar',
    imageUrl: '',
    caption:
      'Espacio reservado para ese viaje, salida o tarde improvisada que nos quedó tatuada en la memoria.',
  },
  {
    day: 17,
    type: 'letter',
    palette: 'sage',
    motif: 'envelope',
    title: 'Pequeños detalles que adoro',
    teaser: 'Cositas tuyas que observo',
    greeting: 'Cosita linda,',
    message:
      'Adoro tus manías, cómo frunces la nariz, tus mensajes inesperados a mitad del día y la forma tan bonita que tienes de cuidar a quienes quieres.',
    signature: 'Quien te observa enamorado/a',
  },
  {
    day: 18,
    type: 'coupon',
    palette: 'blush',
    motif: 'ribbon',
    title: 'Vale por tu cena favorita',
    teaser: 'Yo invito o la cocino',
    couponTitle: 'Cena especial a tu elección',
    message:
      'Elige el restaurante que más te antoje o el platillo que quieras que preparemos juntos con música de fondo.',
    validNote: 'Incluye postre obligatorio 🍰',
  },
  {
    day: 19,
    type: 'playlist',
    palette: 'burgundy',
    motif: 'sparkles',
    title: 'Para bailar en la sala',
    teaser: 'Sin zapatos y sin pena',
    songTitle: 'Melodía para bailar lento',
    artist: 'Nuestro baile',
    lyricQuote: '“Si me das la mano, cualquier piso es pista de baile.”',
    message: 'Cuando suene esta, me debes un baile lento aunque estemos en pijama.',
    linkUrl: '',
    linkLabel: 'Reproducir tema',
  },
  {
    day: 20,
    type: 'prompt',
    palette: 'cream',
    motif: 'wax-seal',
    title: 'Pregunta para nuestra noche',
    teaser: 'Toca para leer el reto',
    secretReveal:
      '¿Cuál ha sido tu momento favorito nuestro de este año y qué aventura quieres que hagamos el próximo?',
    message: 'Cuéntamelo hoy cuando estemos juntos (o por mensaje largo).',
  },
  {
    day: 21,
    type: 'date',
    palette: 'champagne',
    motif: 'star',
    title: 'Noche de juegos y risas',
    teaser: 'Competencia amistosa',
    dateWhen: 'Esta semana',
    dateVibe: 'Divertida y coqueta',
    message:
      'Juegos de mesa, cartas o videojuegos: quien pierda le debe al otro diez besos y un abrazo gigante.',
  },
  {
    day: 22,
    type: 'memory',
    palette: 'blush',
    motif: 'mistletoe',
    title: 'Lo mejor del año fuiste tú',
    teaser: 'Casi llegamos al final',
    memoryDate: 'Todo el año',
    memoryLocation: 'En mi corazón',
    imageUrl: '',
    caption:
      'Mirando atrás todo este año, mis mejores días tienen algo en común: en todos estabas tú.',
  },
  {
    day: 23,
    type: 'coupon',
    palette: 'sage',
    motif: 'heart',
    title: 'Vale por un deseo sorpresa',
    teaser: 'Víspera de Nochebuena',
    couponTitle: 'Un deseo concedido',
    message:
      'Pide algo bonito que quieras hacer juntos antes de que termine el año y haremos todo para hacerlo realidad.',
    validNote: 'Especial de víspera navideña ✨',
  },
  {
    day: 24,
    type: 'letter',
    palette: 'burgundy',
    motif: 'wax-seal',
    title: '¡Feliz Nochebuena, mi amor!',
    teaser: 'El último sobre... el más grande',
    greeting: 'Mi mejor regalo de Navidad,',
    message:
      'Llegamos al día 24, pero esto no termina aquí. No hay regalo debajo del árbol que se compare con tenerte en mi vida. Gracias por este año hermoso, por tu amor y por ser mi persona favorita en todo el mundo. ¡Feliz Navidad!',
    signature: 'Te amo con todo mi corazón ♥',
    extraNote: 'Abre tu regalo físico / sorpresa especial de hoy ✨',
  },
];
