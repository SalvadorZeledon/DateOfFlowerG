import type { InvitationConfig } from '../types/invitation';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  A ROUTE FOR MARGARITA · CONFIGURACIÓN CENTRAL
 * ─────────────────────────────────────────────────────────────────────────────
 *  Casi todo lo que quieras cambiar vive en este archivo: nombres, textos,
 *  fotos, destinos, WhatsApp, música y animaciones.
 *
 *  · Las rutas de imágenes y audio son relativas a la carpeta /public.
 *  · Las dos paradas ya tienen lugar elegido (Simmer Garden La Majada y 1961
 *    Los Naranjos Bar) con fotos y enlaces de Google Maps.
 *  · Las cadenas de los títulos usan "\n" para marcar saltos de línea en el
 *    diseño editorial. El campo "emphasis" resalta una parte de ese texto.
 * ─────────────────────────────────────────────────────────────────────────────
 */
const recipientName = 'Margarita';
const recipientFullName = 'Margarita Viscarra';
const creatorName = 'Salvador';

export const invitationConfig: InvitationConfig = {
  meta: {
    title: 'A Route for Margarita',
    description:
      'Una invitación diferente: dos paradas, una tarde y la oportunidad de conocernos.',
    brand: 'A Route for Margarita',
    edition: 'N.º 001',
  },

  recipient: {
    name: recipientName,
    fullName: recipientFullName,
  },

  creator: {
    name: creatorName,
  },

  profile: {
    photo: {
      // Reemplaza el SVG por tu fotografía (por ejemplo "images/profile/salvador.jpg").
      src: 'images/profile/salvador.svg',
      alt: 'Retrato ilustrado provisional de Salvador',
    },
  },

  whatsapp: {
    // Formato internacional de El Salvador (503), solo dígitos.
    // Si se deja vacío, WhatsApp se abrirá para que Margarita elija el contacto.
    phoneNumber: '50373084864',
    message:
      'Hola, Salvador. Ya vi la sorpresa y me gustaría que coordináramos nuestra salida 🌼',
  },

  audio: {
    // Archivo local dentro de /public. Déjalo vacío ("") para ocultar el reproductor.
    src: 'audio/margarita-theme.mp3',
    title: 'Una canción para ti',
    initialVolume: 0.5,
  },

  features: {
    music: true,
    floatingPetals: true,
    parallax: true,
    scrollProgress: true,
    optionalStopInfo: true,
  },

  animations: {
    daisyBloomDuration: 1.25,
    daisyStagger: 0.055,
    revealDuration: 0.7,
    revealDistance: 24,
    routeSpring: {
      stiffness: 90,
      damping: 26,
      mass: 0.4,
    },
    petals: {
      ambientMobile: 5,
      ambientDesktop: 10,
      celebration: 30,
    },
  },

  welcome: {
    eyebrow: `Una invitación de ${creatorName}`,
    title: `Para\n${recipientName}`,
    emphasis: recipientName,
    subtitle: 'Algunas preguntas merecen una manera diferente de hacerse.',
    cta: 'Descubrir la sorpresa',
    musicNote: 'Dale play, te dedico esta canción.',
    musicPlayingNote: 'suena para ti',
    handwrittenNote: 'hecha a mano, con código y un poquito de valentía',
    metaLeft: 'Capítulo 00 · Bienvenida',
    metaRight: 'N.º 001',
  },

  intro: {
    label: '01 · Punto de partida',
    title: `Hola,\n${recipientName}.`,
    emphasis: `${recipientName}.`,
    paragraphs: [
      'Probablemente no esperabas recibir una página web dedicada a ti.',
      'Pero hay cosas o situaciones que me resultan difíciles de confrontar, sobre todo cuando se trata de alguien como tú, que eres tan linda como carismática.',
      'Así que me decanté por algo que se me da mejor: construir una interfaz web.',
    ],
    highlight: 'interfaz web.',
    handwrittenNote: 'sí, una página web entera.',
    stampTop: 'HECHO CON CALMA',
    stampBottom: 'Y ALGUNOS NERVIOS',
    stampCenter: 'Hecha para ti',
    scrollHint: 'Sigue el sendero',
  },

  about: {
    label: '02 · Quién te escribe',
    title: 'Antes de continuar,\ndéjame presentarme.',
    emphasis: 'presentarme.',
    lead: `Soy ${creatorName}.`,
    body: 'Aunque probablemente ya sabes mi nombre, creo que todavía no hemos tenido la oportunidad de conocernos realmente.',
    interestsTitle: 'Cosas que probablemente me vas a escuchar mencionar:',
    interests: [
      {
        id: 'tech',
        icon: 'code',
        title: 'Tecnología y programación',
        note: 'Intento ser muy tecnovanguardista: estudié ingeniería y me dedico al desarrollo de software.',
      },
      {
        id: 'talks',
        icon: 'conversation',
        title: 'Buenas conversaciones',
        note: 'Soy muy geek: me gustan los cómics, las películas y las buenas historias. Presumo de tener mucha cultura pop y conocimiento general, así que conmigo siempre habrá tema de conversación.',
      },
      {
        id: 'music',
        icon: 'music',
        title: 'Música',
        note: 'Estudié música algunos años y disfruto de casi todo género. Para pensar, para caminar y para los trayectos largos.',
      },
      {
        id: 'beer',
        icon: 'beer',
        title: 'Cerveza',
        note: 'Disfruto de una buena cerveza, ya sea en el frío o en el calor: siempre me alegra. Y algo que sé de la cerveza es que es mejor cuando se comparte.',
      },
    ],
    quote:
      'Y aparentemente también soy el tipo de persona que programa una página web completa porque no supo cómo invitarte a salir.',
    quoteEmphasis: 'programa una página web completa',
    quoteNote: 'sí, lo sé, es raro. Pero creo que vale la pena intentarlo.',
    photoCaption: `${creatorName}, en su hábitat natural.`,
    photoNote: 'la foto también se puede actualizar',
    scrollHint: 'Falta lo más bonito',
  },

  why: {
    label: '03 · Sin prisa',
    title: 'Hay algo de ti\nque me llama\nla atención.',
    emphasis: 'la atención.',
    paragraphs: [
      'Siempre que te veo y me miras con esos ojos tan serios y empapados en indiferencia, siempre pienso y noto que no soy de tu agrado y, si es el caso, pues… está bien.',
      'No soy el tipo más social, pero créeme que no soy mala persona, y a pesar de que casi no te conozco, he logrado ver un poco de tu personalidad a través de tus publicaciones.',
      'Y me da la impresión de que, así como tienes mucho carácter para saber darte a respetar, también noto que eres muy carismática y que tu sonrisa es contagiosa jajaja xD.',
      'La verdad sé poco de ti, pero creo que somos más parecidos de lo que pensamos y quizá, cuando nos conozcamos, nos caigamos mal o tal vez terminemos siendo muy buenos amigos. Pero eso solo lo sabremos si aceptas esta bonita invitación.',
    ],
    highlight: 'esta bonita invitación.',
    handwrittenNote: 'con calma, no llevamos prisa',
  },

  adventure: {
    label: '04 · El plan (más o menos)',
    title: 'Tengo una pequeña\naventura en mente.',
    emphasis: 'aventura',
    subtitle: 'Dos paradas, una tarde y la oportunidad de conocernos.',
    handwrittenNote: 'el plan es flexible, como debe ser.',
    scrollCue: 'Desliza para trazar la ruta',
    photoBadgeLabel: '',
    mapsLinkLabel: 'Ver ubicación en Google Maps',
    startLabel: 'Salida',
    startNote: 'Una tarde cualquiera, con ganas de conocernos.',
    endLabel: 'Llegada',
    endNote: 'Lo importante no es el lugar.',
    stops: [
      {
        id: 'lunch',
        number: 1,
        kicker: 'Primera parada',
        time: '12:30 p. m.',
        activity: 'Podríamos comer rico, tomar algo y conversar sin prisa en el jardín.',
        title: 'Un jardín bonito para empezar.',
        description:
          'Me gustaría invitarte a Simmer Garden La Majada. La comida es buena y el jardín es bonito. Creo que sería un buen lugar para sentarnos a conversar, comer bien y tomar algo sin prisa.',
        illustration: 'lunch',
        illustrationAlt: 'Ilustración de una mesa con un plato de pasta y flores',
        photos: [
          {
            src: 'images/destinations/lunch/simmer-garden.jpg',
            alt: 'Sendero de piedra entre plantas que lleva a la terraza de Simmer Garden',
          },
        ],
        establishment: {
          name: 'Simmer Garden La Majada',
          location: 'La Majada',
          provisional: false,
          provisionalLabel: 'Provisional',
          mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=13.84782%2C-89.70218',
        },
        moreInfo: {
          label: 'Descubrir más',
          content:
            'Si te gusta la idea, podríamos ir con calma y tener tiempo de sobra para conocernos y conversar de cualquier cosa.',
        },
        mapCaption: 'comer rico y conversar sin prisa',
      },
      {
        id: 'drinks',
        number: 2,
        kicker: 'Segunda parada',
        time: '5:30 p. m.',
        activity: 'Podríamos tomar la carretera de Los Naranjos de regreso y pasar por el bar.',
        title: 'De regreso, un brindis por estrenar.',
        description:
          'De regreso, me gustaría invitarte a tomar algo en 1961 Los Naranjos Bar. Nunca he ido y, si te animas, me gustaría conocerlo contigo.',
        illustration: 'drinks',
        illustrationAlt: 'Ilustración de dos bebidas y notas musicales al atardecer',
        photos: [
          {
            src: 'images/destinations/drinks/1961-los-naranjos.jpg',
            alt: 'Terraza y mesas al aire libre de 1961 Los Naranjos Bar',
          },
        ],
        establishment: {
          name: '1961 Los Naranjos Bar',
          location: 'Carretera Los Naranjos',
          provisional: false,
          provisionalLabel: 'Provisional',
          mapsUrl: 'https://maps.app.goo.gl/XLQCib13F5pTVeTT7',
        },
        moreInfo: {
          label: 'Descubrir más',
          content:
            'Si nos dan ganas de hacer otra parada, podríamos cerrar la tarde con buena conversación y algo de tomar, lo que se nos antoje.',
        },
        mapCaption: 'un brindis por estrenar',
      },
    ],
    closingMessage:
      'El itinerario es solamente una idea. Lo importante no son los lugares, sino tener la oportunidad de conocerte.',
    closingNote: 'si te animas, armamos el plan juntos.',
  },

  ticket: {
    label: '05 · Boleto para salir conmigo',
    title: 'Tu boleto\npara salir conmigo.',
    emphasis: 'salir conmigo.',
    handwrittenNote: 'guárdalo, por si acaso.',
    brand: 'A Route for Margarita',
    documentTitle: 'Boleto para salir conmigo',
    documentSubtitle: 'Válido para una tarde, una conversación y lo que surja.',
    fields: [
      { id: 'guest', label: 'Invitada', value: recipientName },
      { id: 'companion', label: 'Acompañante', value: creatorName },
      { id: 'date', label: 'Fecha', value: 'Cuando ambos podamos' },
      { id: 'destinations', label: 'Destinos', value: 'Dos paradas, una cita' },
      { id: 'dressCode', label: 'Código de vestimenta', value: 'Sé tú misma' },
      { id: 'expectations', label: 'Expectativas', value: 'Pasarla bien' },
    ],
    numberLabel: 'Número de boleto',
    numberValue: 'MARGARITA-001',
    stubEyebrow: 'Cita para dos',
    stubTitle: 'Una tarde\npara conocernos',
    stubNote: 'Conservar como recuerdo. No hace falta imprimirlo.',
    stampTop: 'A ROUTE FOR MARGARITA',
    stampBottom: 'PRIMERA CITA',
    stampCenter: 'Válido para una buena conversación',
    finePrint: 'Sin fecha fija · Sin código de barras real · Con muchas ganas',
  },

  final: {
    label: '06 · La pregunta',
    intro:
      'Después de todo este pequeño recorrido, supongo que solamente queda hacerte una pregunta.',
    question: `${recipientFullName}, ¿te gustaría salir conmigo a comer o tomar algo?`,
    emphasis: `${recipientFullName},`,
    secondary:
      'No sé qué tan bueno sea invitando a alguien a salir, pero espero que al menos hayas disfrutado mi manera de intentarlo.',
    yesLabel: 'Sí, me gustaría 🌼',
    noLabel: 'No, gracias',
    note: 'sin presión, de verdad.',
    signature: `— ${creatorName}`,
  },

  accepted: {
    eyebrow: 'Respuesta recibida · Sí',
    title: '¡Tenemos una cita pendiente!',
    body: 'Me alegra mucho que quieras compartir un poquito de tu tiempo conmigo. Ahora solamente nos falta elegir el día.',
    ticketCaption: 'Aquí tienes tu boleto otra vez, ahora con la fecha por definir.',
    whatsappCta: 'Coordinemos nuestra salida',
    whatsappHint:
      'Se abrirá un chat conmigo en WhatsApp con un mensaje listo para enviar. Puedes editarlo antes de mandarlo.',
    signature: `— ${creatorName}`,
  },

  declined: {
    eyebrow: 'Respuesta recibida',
    title: 'Gracias por tomarte el tiempo de llegar hasta aquí.',
    body: 'Independientemente de tu respuesta, espero que este pequeño detalle haya conseguido sacarte una sonrisa. Fue bonito crearlo para ti.',
    signature: `— ${creatorName}`,
  },

  footer: {
    note: `A Route for ${recipientName} · Hecha a mano (y en código) por ${creatorName}.`,
  },
};
