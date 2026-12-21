// ✏️ Todos los textos definitivos de L & P viven aquí.
const BASE_URL = import.meta.env.BASE_URL

const C = {
  nombre: 'Laura',
  monograma: 'L & P',
  anio: 2026, // Año de diciembre (el 1 de enero será anio + 1)
  pistasPorDia: {
    '12-22': `${BASE_URL}audio/12-22.mp3`,
    '12-23': `${BASE_URL}audio/12-23.mp3`,
    '12-24': `${BASE_URL}audio/12-24.mp3`,
    '12-25': `${BASE_URL}audio/12-25.mp3`,
    '12-26': `${BASE_URL}audio/12-26.mp3`,
    '12-27': `${BASE_URL}audio/12-27.mp3`,
    '12-28': `${BASE_URL}audio/12-28.mp3`,
    '12-29': `${BASE_URL}audio/12-29.mp3`,
    '12-30': `${BASE_URL}audio/12-30.mp3`,
    '12-31': `${BASE_URL}audio/12-31.mp3`,
    '01-01': `${BASE_URL}audio/01-01.mp3`,
  },
  fallbacksPorDia: {
    '12-28': `${BASE_URL}musica.mp3`,
  },
  avisoMusica: 'Toca para activar la música',

  pantallaBloqueada: {
    dedicatoria: 'Para mi amor, Laura',
    titulo: 'Esta carta fue escrita solo para abrirse en tu celular',
    subtitulo: 'Ábrela desde tu teléfono, en un momento tranquilo, hecho solo para ti.',
  },

  sobre: {
    titulo: 'Para mi amor, Laura',
    subtitulo: 'Toca el sello de L & P para abrir tu sorpresa',
  },

  cumple: {
    fechaEtiqueta: '22 de Diciembre',
    encabezado: '¡Feliz cumpleaños, mi cielo!',
    subtitulo: 'Pide un deseo en silencio y apaga cada vela para descubrir tu carta.',
    instruccionVelas: 'Toca cada llama para soplarla',
    velasRestantesSingular: 'Falta 1 vela por apagar',
    velasRestantesPlural: 'Faltan {n} velas por apagar',
    deseoCumplido: '¡Pide un deseo, mi amorcito!',
    subtituloDeseo:
      'Se que se cumplira ya que mi deseo ya si se cumplió teniéndote conmigo.',
    botonLeerCarta: 'Leer tu carta sin apuro',
    etiquetaLeida: 'Guardada en tu corazón',
  },

  cartaCumple: {
    encabezado: '22 de diciembre',
    saludo: 'Mi cielo,',
    parrafos: [
      'Hoy es uno de mis días favoritos del año porque nació la persona que me cambió la vida. Feliz cumpleaños, mi amor.',
      'Me hace tan feliz poder celebrar tu vida a tu lado. En este tiempo juntos me has enseñado lo bonito que es querer bonito, reír sin medida y sentirse en casa con solo abrazarte. Eres una mujer increíble, mi bb, y mereces un año lleno de calma, sueños cumplidos y momentos que te hagan brillar todavía más.',
      'Gracias por dejarme ser parte de tu historia. Prometo seguir cuidando tu sonrisa hoy y cada día que venga. Disfruta tu día al máximo, mi cielo… y recuerda que esta sorpresa no termina hoy.',
    ],
    despedida: 'Con todo mi amor,',
    firma: 'P.',
  },

  sorpresas: {
    tituloSeccion: 'Tus cartas secretas',
    etiquetaNuevo: 'Nuevo secreto disponible',
    etiquetaAbierto: 'Sello abierto · Toca para releer',
    titulosPorDia: {
      1: 'Una promesa oculta',
      2: 'Luces de Nochebuena',
      3: 'Carta de Navidad',
      4: 'Frasco de motivos',
      5: 'Carta por latidos',
      6: 'Nuestra canción',
      7: 'Cartas de promesas',
      8: 'Carta de gratitud',
      9: 'Víspera de Año Nuevo',
      10: 'Nuestros 9 Meses Juntos',
    },
  },

  // --- DÍA 23 DE DICIEMBRE ---
  dia23: {
    fecha: '23 de Diciembre',
    titulo: 'Una promesa oculta',
    subtitulo: 'Nuestro primer secreto después de tu cumpleaños, mi amor.',
    instruccionRaspa: 'Desliza tu dedo para descubrir tu primer secreto, mi bb.',
    etiquetaVale: 'Vale Especial',
    promesaTitulo: 'VALE POR:',
    promesaDetalle:
      'Lo que tu mas desees y que este a mi alcanse porfis, puede ser: Una cena romántica donde tú elijas / Una tarde de películas, comida favorita y muchos abrazos. — Sin fecha de vencimiento. Válido siempre que lo pidas.',
    notaAmor:
      'Porque tu cumpleaños merece celebrarse más de un solo día, mi amorcito. Solo dime cuándo lo quieres cobrar.',
  },

  // --- DÍA 24 DE DICIEMBRE ---
  dia24: {
    fecha: '24 de Diciembre',
    titulo: 'Luces de Nochebuena',
    subtitulo: 'Toca cada esfera del árbol para encender lo que iluminas en mi vida.',
    instruccionEsferas: 'Toca una esfera para encender su luz',
    progresoTexto: '{n} de 6 luces encendidas',
    cualidades: [
      'Tu sonrisa, porque tiene el poder de arreglarme hasta el día más pesado.',
      'La paz que siento cada vez que me abrazas, mi cielo.',
      'Tu forma de ser tan única, tierna y auténtica conmigo.',
      'Cómo haces que hasta los momentos más simples se vuelvan mis favoritos.',
      'Tu corazón tan bonito y la manera en que cuidas a quienes amas.',
      'El brillo en tus ojos cuando hablas de lo que te hace feliz, mi bb.',
    ],
    tituloNotaFinal: 'Feliz Nochebuena, mi amor',
    notaFinal:
      'Feliz Nochebuena, mi amor. Esta es nuestra primera Navidad juntos y no sabes cuánto agradezco que seas tú con quien la estoy viviendo. Eres la luz más bonita que pudo llegar a mi año.',
  },

  // --- DÍA 25 DE DICIEMBRE ---
  dia25: {
    fecha: '25 de Diciembre',
    titulo: 'Carta de Navidad',
    subtitulo: 'Nuestra primera Navidad juntos, mi cielo.',
    instruccionSello: 'Toca el sello de L & P para abrir la carta',
    saludo: 'Feliz Navidad, mi amorcito.',
    parrafos: [
      'Pensar que esta es nuestra primera Navidad juntos me llena el corazón. De todos los regalos que existen en estas fechas, ninguno se compara con tenerte en mi vida, poder tomarte de la mano y saber que nos elegimos todos los días.',
      'Ojalá esta sea solo la primera de muchísimas Navidades a tu lado, mi cielo. Gracias por hacer de este diciembre el más especial de todos. Te amo muchísimo, mi bb.',
    ],
    despedida: 'Con todo mi amor,',
    firma: 'P.',
  },

  // --- DÍA 26 DE DICIEMBRE ---
  dia26: {
    fecha: '26 de Diciembre',
    titulo: 'Frasco de motivos',
    subtitulo: 'Toca el frasco para sacar una razón por la que te amo.',
    instruccionFrasco: 'Toca el frasco de cristal para sacar un motivo',
    etiquetaMotivo: 'Razón para amarte',
    motivos: [
      'Porque contigo aprendí que mi felicidad, eres tú.',
      'Por cómo me haces reír incluso cuando no tengo ganas.',
      'Por la ternura que me das todos los días, mi amorcito.',
      'Porque me inspiras a ser una mejor versión de mí.',
      'Por tus mensajes que siempre me sacan una sonrisa.',
      'Porque a tu lado el tiempo pasa volando, mi bb.',
      'Por la confianza y la calma que siento cuando hablo contigo.',
      'Por lo hermosa que eres por fuera, pero todavía más por dentro.',
      'Porque celebras mis logros como si fueran tuyos.',
      'Por cada abrazo que me reinicia el alma, mi cielo.',
      'Porque incluso en silencio, estar contigo se siente perfecto.',
      'Simplemente porque eres tú, Laura, y no te cambiaría por nada.',
    ],
  },

  // --- DÍA 27 DE DICIEMBRE ---
  dia27: {
    fecha: '27 de Diciembre',
    titulo: 'Carta por latidos',
    subtitulo: 'Lee despacio, dejando que cada latido abra el siguiente recuerdo.',
    tituloCarta: 'Lo que me enamoró de ti',
    botonSeguir: 'Seguir leyendo',
    parrafos: [
      'A veces me pongo a pensar en qué momento exacto me enamoré tanto de ti, mi amor, y me doy cuenta de que no fue un solo instante, sino miles de pequeños detalles.',
      'Me enamoró la facilidad con la que conectamos, cómo las horas se hacían cortas hablando contigo y las ganas constantes que me daban de volver a verte.',
      'Me enamoró tu mirada, tu voz y esa forma tan tuya de hacerme sentir querido y valorado sin siquiera intentarlo, mi amorcito.',
      'Me enamoraste en los días buenos, pero también en los días tranquilos donde simplemente somos L y P disfrutando de existir juntos.',
      'Y lo más bonito de todo, mi bb, es que no solo me enamoré de ti una vez: me sigo enamorando de ti un poquito más cada día.',
    ],
    despedida: 'Cada latido es tuyo,',
    firma: 'P.',
  },

  // --- DÍA 28 DE DICIEMBRE ---
  dia28: {
    fecha: '28 de Diciembre',
    titulo: 'Nuestra canción',
    subtitulo: 'Hay melodías que llevan tu nombre en cada nota, mi amor.',
    cancionTitulo: 'Lo Arriesgo Todo',
    cancionArtista: 'Bruno Mars',
    fraseLetra:
      '“Pideme la luna, yo aprendo a volar, por tu amor no hay montaña que no pueda escalar\nEs loco pero si, yo te quiero a asi, lo arriesgo todo por ti”',
    cartaParrafos: [
      'Cada vez que escucho esta canción pienso automáticamente en ti, mi cielo. Porque dice exactamente lo que siento cuando te miro y no encuentro palabras suficientes. Guárdala en tu mente hoy, porque siempre que suene, es mi forma de recordarte cuánto te amo, mi amor.',
    ],
    notaPie: 'Cada nota de esta canción es nuestra.',
  },

  // --- DÍA 29 DE DICIEMBRE ---
  dia29: {
    fecha: '29 de Diciembre',
    titulo: 'Cartas de promesas',
    subtitulo: 'Toca cada constelación para descubrir una promesa para nosotros.',
    etiquetaReverso: 'Toca para revelar',
    promesas: [
      {
        titulo: 'Siempre',
        texto: 'Prometo cuidarte, escucharte y ser tu lugar seguro en los días buenos y en los difíciles.',
      },
      {
        titulo: 'Risas',
        texto: 'Prometo nunca dejar de buscarte motivos para reír y seguir conquistándote como el primer día, mi bb.',
      },
      {
        titulo: 'Aventuras',
        texto: 'Prometo que el próximo año estará lleno de nuevas citas, recuerdos inolvidables y metas cumplidas juntos.',
      },
      {
        titulo: 'Nosotros',
        texto: 'Prometo elegirte con paciencia, respeto y todo mi corazón, hoy y todos los días que nos toque caminar juntos, mi amorcito.',
      },
    ],
  },

  // --- DÍA 30 DE DICIEMBRE ---
  dia30: {
    fecha: '30 de Diciembre',
    titulo: 'Carta de gratitud',
    subtitulo: 'El año empieza a despedirse, pero todo lo vivido contigo se queda para siempre.',
    saludo: 'Mi amor,',
    parrafos: [
      'Se está terminando el año, mi amor, y si miro hacia atrás, lo mejor que me pasó en todo el 2026 tiene tu nombre.',
      'Gracias por haber llegado a mi vida, por cada risa compartida, por cada abrazo, por tu paciencia y por hacerme sentir tan afortunado de tenerte. No importa qué tan loco haya sido este año, terminarlo de tu mano hace que todo haya valido la pena.',
    ],
    pistaFinal:
      'Ya casi despedimos el año, mi cielo… pero recuerda que mañana y pasado todavía guardan lo más especial.',
    despedida: 'Con todo mi corazón,',
    firma: 'P.',
  },

  // --- DÍA 31 DE DICIEMBRE ---
  dia31: {
    fecha: '31 de Diciembre',
    titulo: 'Víspera de Año Nuevo',
    subtitulo: 'Esta noche despedimos el año mirando hacia el mismo cielo.',
    instruccionCielo: 'Toca el cielo para lanzar fuegos artificiales por nosotros, mi amor.',
    saludo: 'Último día del año, mi bb.',
    parrafos: [
      'Que este nuevo año que empieza nos encuentre igual de unidos, más fuertes y más felices que nunca. Gracias por haber sido mi persona favorita este año… y prepárate, porque a la medianoche no solo empieza un nuevo año, empieza una fecha muy nuestra.',
    ],
    textoCuentaRegresiva: 'Falta muy poco para el último y más importante secreto de L & P…',
    textoMedianoche: 'El último secreto de L & P ya te está esperando.',
  },

  // --- DÍA 1 DE ENERO (GRAN FINAL: 9 MESES JUNTOS) ---
  dia01: {
    fecha: '1 de Enero',
    badge: 'Nuestros 9 Meses Juntos',
    titulo: '¡Felices 9 meses, mi amor!',
    subtitulo: 'Empezar el año celebrando nuestra historia es el mejor regalo.',
    tituloLinea: 'La historia de L & P',
    linea: [
      {
        fecha: '23 de marzo',
        titulo: 'El primer paso',
        recuerdo: 'Todo comenzo cuando te atreviste a decirme que te fijaste en mi y pues yo tambien en ti.',
        icono: 'sparkles',
      },
      {
        fecha: '31 de marzo',
        titulo: 'Nuestra fecha no oficial',
        recuerdo: 'Nuestro primer beso y nuestra fecha no oficial.',
        icono: 'heart',
      },
      {
        fecha: '1 de Abril',
        titulo: 'El comienzo de L & P',
        recuerdo:
          'Por cosas que pasaron y nos hicieron mas fuertes es nuestro inicio de todo. El día que decidimos empezar esta historia juntos, sin imaginar lo feliz que me harías.',
        icono: 'wine',
      },
      {
        fecha: 'Diciembre',
        titulo: 'Tu cumple y nuestra primera Navidad',
        recuerdo:
          'Celebrar tu vida y vivir nuestra primera Navidad juntos cerró el año de la manera más mágica posible.',
        icono: 'compass',
      },
      {
        fecha: '1 de Enero',
        titulo: 'Hoy: 9 meses juntos',
        recuerdo:
          'Nueve meses eligiéndonos, creciendo juntos y construyendo el amor más bonito que he tenido.',
        icono: 'infinity',
      },
    ],
    cartaTitulo: 'Carta Final de 9 Meses',
    saludo: '¡Feliz Año Nuevo y felices 9 meses, mi amorcito!',
    parrafos: [
      'Por fin llegó el último secreto de esta página. Quise que cada día desde tu cumpleaños hasta hoy fuera un pequeño recordatorio de lo importante que eres para mí, porque empezar el año celebrando nuestros 9 meses juntos es el mejor inicio que podría pedir.',
      'Gracias por estos 9 meses maravillosos, mi cielo. Por cada momento que ya es recuerdo y por todos los que todavía nos faltan por vivir. Te amo con todo mi corazón, Laura. Que este nuevo año sea nuestro mejor capítulo, mi bb.',
    ],
    despedida: 'Siempre tuyo,',
    firma: 'P.',
    postal: {
      monograma: 'L & P',
      titulo: '9 Meses Juntos',
      fecha: '1 de Enero • Feliz Año Nuevo',
      frase:
        '“Nuestra primera Navidad, un nuevo año y 9 meses eligiéndote todos los días, mi amor.”',
      sugerenciaCaptura: 'Toma una captura de pantalla para guardar este recuerdo',
    },
  },

  misterio: {
    titulo: 'Esto no termina hoy, mi amor…',
    mensaje: 'Vuelve mañana para descubrir un nuevo secreto.',
    etiquetaContador: 'Próximo secreto en',
  },

  cierreFinal: {
    mensaje:
      'Felices 9 meses y feliz Año Nuevo, mi amor. Todas estas cartas de L & P siempre vivirán aquí para cuando quieras volver a leerlas.',
  },
}

export default C
