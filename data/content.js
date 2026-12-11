// All copy is verbatim from udanayogainspanish.com (see docs/source-audit/03-content-inventory.md),
// trimmed to its first sentences where the plan says so. Original spellings are kept.
import fees from './fees-2027.json';
import faq from './faq.json';

export { fees, faq };

export const nav = [
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'formaciones', label: 'Formaciones' },
  { id: 'fechas', label: 'Fechas y tarifas' },
  { id: 'vida', label: 'Vida en Bali' },
  { id: 'preguntas', label: 'Preguntas' },
];

export const contacts = {
  phone: '+34 634 370 707',
  phoneName: 'Anamas',
  waNumber: '34634370707',
  wa: 'https://wa.me/34634370707',
  email: 'anaudanayoga@gmail.com',
  socials: [
    { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/udanayoga.in.spanish' },
    { id: 'facebook', label: 'Facebook', href: 'https://m.facebook.com/profile.php?id=100088347447465' },
    { id: 'youtube', label: 'YouTube', href: 'https://m.youtube.com/@udanayoga.in.spanish' },
  ],
};

export const hero = {
  title: 'Formación en español de yoga en Bali',
  lead: 'Hatha & Vinyasa Yoga de 100, 200 y 300 horas, Sky Flow Yoga y Terapia de Sonido en Bali, la Isla de los Dioses. Yoga Alliance Accredited School.',
  slides: [
    { src: '/img/hero-1', alt: 'Alumnos sentados en círculo alrededor de un mandala de flores en la shala de Udana Yoga', pos: '50% 60%', thread: { cx: 0.5, cy: 0.7, rot: 0, mirror: false, size: 0.55 } },
    { src: '/img/hero-2', alt: 'Práctica de yoga sobre el césped rodeada de jungla en Bali', pos: '50% 55%', thread: { cx: 0.7, cy: 0.38, rot: 90, mirror: true, size: 0.5 } },
    { src: '/img/hero-3', alt: 'Grupo de alumnos vestidos de blanco detrás de un mandala de flores', pos: '50% 50%', thread: { cx: 0.42, cy: 0.82, rot: -30, mirror: false, size: 0.6 } },
    { src: '/img/hero-4', alt: 'Shala en un jardín balinés con una estatua de Ganesha', pos: '50% 50%', thread: { cx: 0.62, cy: 0.3, rot: 180, mirror: true, size: 0.52 } },
  ],
  pillars: [
    { title: 'Profesores nativos', text: 'Clases traducidas al español por profesores de yoga especializados.' },
    { title: 'Formación intensiva', text: 'Diseñados para cultivar y perfeccionar su capacidad de enseñar yoga y práctica personal.' },
    { title: 'Certificación Internacional', text: 'Recibirás el certificado avalado por la Yoga Alliance USA y Yoga Alliance Internacional.' },
  ],
};

export const about = {
  title: ['Aprende y comparte sin ', 'fronteras'],
  intro:
    'En Udanayogainspanish, ofrecemos formaciones únicas en Bali, en colaboración con Udana Yoga Academy, una escuela reconocida y respetada internacionalmente. Nuestros cursos están homologados por Yoga Alliance, lo que garantiza que recibirás una educación de calidad y una certificación válida a nivel global.',
  special: [
    'Enseñanza en español, con maestros nativos.',
    'Autenticidad balinesa, combinando yoga, cultura y ceremonias locales.',
    'Certificación internacional (Yoga Alliance).',
    'Inmersión completa en la naturaleza y el bienestar.',
  ],
  story:
    'Nuestro proyecto empezó en el 2019 cuando la Escuela Udana Yoga Bali nos propuso colaborar con ellos, para transmitir los conocimientos del Yoga en Español. No hay fronteras cuando hay una pasión por transmitir las enseñanzas de yoga.',
  badges: 'Homologado por Yoga Alliance',
  teachers: [
    {
      id: 'putu',
      name: 'Putu Dwijendra',
      role: 'Fundador de Udana Yoga Academy',
      creds: 'E-RYT 200 – 500',
      img: '/img/t-putu.webp',
      bio: [
        'Putu Dwijendra nacido en Bali comenzó a enseñar yoga después de recibir la certificación internacional de Sivananda Yoga Vedanta Ashram en Kerala, sur de la India en 2006.',
        'Para él, el yoga es un viaje hacia la auto comprensión en lugar de solo posar.',
      ],
    },
    {
      id: 'tomoko',
      name: 'Tomoko Kubota',
      role: 'Yoga Aéreo, Soulful Hatha Yoga y Yoga Infantil',
      creds: 'E-RYT 200, YACEP, Yoga aereo',
      img: '/img/t-tomoko.webp',
      bio: [
        'Con más de 10 años de experiencia en la práctica y enseñanza de yoga, ha desarrollado una profunda comprensión de la conexión mente-cuerpo.',
        'Su estilo de enseñanza se basa en la compasión, la paciencia y la empatía.',
      ],
    },
    {
      id: 'anamas',
      name: 'Anamas',
      role: 'Udana Yoga en Español',
      creds: 'E-RYT 200, YACEP, Yoga aereo, Sound Healing',
      img: '/img/t-anamas.webp',
      bio: [
        'Soy española y mi camino en el yoga comenzó en 2004, cuando viajé a India para realizar mi primera formación de 200 horas en Hatha Yoga.',
        'Más tarde, en Bali, tuve la fortuna de conocer a mi gran maestro, Putu Dwijendra.',
      ],
    },
  ],
};

const hathaModules = [
  ['Hatha yoga', ['Udana Namaskar', 'Serie de asanas', 'Beneficios de las asanas y sus contraindicaciones.']],
  ['Pranayama', ['Respiración torácica versus respiraciones diafragmáticas.', 'Prana y Pranayama', 'Tipos de prácticas de Pranayama.']],
  ['Nadis', ['Ida y Pingala.', 'Prácticas principales de Pranayama.']],
  ['Filosofía del yoga', ['Qué es el Yoga.', 'Los cinco koshas (cuerpos).', 'Qué es la conciencia.', 'Las cuatro facultades de la mente.', 'Cinco etapas de la mente.']],
  ['Vayus', ['Ocho miembros del Yoga de Patanjali.', 'Estado de vigilia en la ciencia yóguica.', 'Estado de sueño en la ciencia yóguica.']],
  ['Udana Serie', ['Primera serie completa.']],
  ['Anatomía yóguica', ['Anatomía y fisiología desde el Yoga.', 'Sistema respiratorio y respiración yóguica.', 'Kriyas', 'Conexion de las prácticas de Pranayama entre sistema digestivo e inmunológico', 'La estructura de la columna vertebral y su movimiento en el Yoga.', 'Tipos de contracción en el sistema muscular.', 'Conocer la estructura básica y los tipos de articulaciones para evitar lesiones durante las clases de asana.']],
  ['Meditación', ['Meditación.', 'Dharana y Dhyana.', 'Tipos de meditación.']],
  ['Ajuste y alineación', ['La realización correcta de una asana.', 'Los fundamentos de la práctica de asanas extensión lateral, flexión hacia adelante, extensión hacia atrás y torsiones.', 'Corregir posturas verbalmente y a través de ajustes', 'Diferentes variaciones de las asanas.', 'Limitaciones, contraindicaciones y beneficios de las asanas de Yoga.', 'Shat Kriya (purificación yóguica)']],
  ['Mantra y Mudra', ['Mudras según Hatha Yoga.', 'Tipos de Mudras.', 'Beneficios físicos, mentales y espirituales de Mudra.']],
  ['Metodología de enseñanza', ['Filosofía y principios.', 'Etapas evolutivas del practicante y cada una de las técnicas.', 'Planificar una clase de Yoga.', 'Secuencias para la práctica y la enseñanza.', 'Principios de postura y contrapostura']],
];

const advancedModules = [
  ['Práctica avanzada de asanas', ['Exploración profunda de posturas avanzadas como inversiones, equilibrios sobre brazos y transiciones complejas.', 'Refinamiento de los principios de alineación con un fuerte enfoque en la seguridad y la conciencia.', 'Desarrollo de secuenciaciones inteligentes, incluyendo clases con posturas madres (peak pose) y clases temáticas.', 'Ajustes manuales (hands-on): cómo asistir a los alumnos de forma segura y efectiva.', 'Adaptación de posturas para diferentes cuerpos, lesiones y niveles.']],
  ['Filosofía y ética del yoga', ['Estudio profundo de textos clásicos como los Yoga Sutras de Patanjali y el Hatha Yoga Pradipika.', 'Exploración de conceptos clave: ego, apego, disciplina y autorrealización.', 'Integración de los principios éticos del yoga en la vida diaria y en la enseñanza.', 'Comprensión del rol del profesor de yoga más allá de la práctica física.']],
  ['Pranayama y cuerpo sutil', ['Exploración de prácticas avanzadas de respiración que influyen en el sistema nervioso y en el estado mental.', 'Introducción al uso de bandhas (cierres energéticos) y mudras (gestos energéticos) para estabilidad interna y concentración.', 'Prácticas avanzadas de limpieza energética (como Nadi Shodhana con visualización y mantras semilla bija).', 'Trabajo con los 7 chakras en sincronización con la respiración.']],
  ['Shat Kriya (purificación yóguica)', ['Mudras según Hatha Yoga.', 'Tipos de Mudras.', 'Beneficios físicos, mentales y espirituales de Mudra.']],
  ['Anatomía y biomecánica', ['La realización correcta de una asana.', 'Corregir posturas verbalmente y a través de ajustes', 'Diferentes variaciones de las asanas.', 'Limitaciones, contraindicaciones y beneficios de las asanas de Yoga.']],
  ['Meditación y trabajo interno', ['Exploración de técnicas de meditación basadas en los 7 chakras para desarrollar: enfoque, conciencia, claridad mental, creatividad, expansión de la conciencia.', 'Prácticas de autoindagación para observar la conciencia individual y conectar con la conciencia universal.']],
  ['Metodología de enseñanza', ['Desarrollar nuevas herramientas de metodología y pedagogía para enseñar con mayor seguridad y confianza.', 'Mejorar tu capacidad para guiar, acompañar y transmitir las enseñanzas del yoga.']],
];

const hathaIncludes = ['Material del curso', 'Tres comidas al día (Desayuno, almuerzo, cena)', 'Alojamiento durante todo el curso.', 'Durante todo el dia hay agua destilada e infusiones.', 'Pareo Balines', 'T-shirt, bolsa, botella de acero inoxidable.', 'Acceso a la biblioteca online.'];

const weeks = [
  { title: 'Primera Semana', text: 'La primera semana se trata de escuchar y comprender los procedimientos para practicar. Prithvi lo fundamental. Estudiarás la historia del yoga, las ocho extremidades del yoga, la anatomía física, la alineación de la postura, Asana, Pranayama, la secuencia de Udana, la metodología de enseñanza.' },
  { title: 'Segunda Semana', text: 'Pranamaya o el Cuerpo Energético. Comienzas a estudiar Hatha yoga Pradipika y exploras tu energía a través de Panca Vayu (5 Pranas), la conciencia de la respiración, Sat Karma, Los cuatro bandhas, Yoga Nidra tradicional, Udana Namaskar, Udana Flow.' },
  { title: 'Tercera y Cuarta Semana', text: 'Suksma Sarira es el comienzo del viaje interior. El cuerpo de 7 cakras, Filosofía del yoga sutra Patanjali, el flujo de cakra, Pancha Kosha (5 capas del cuerpo), los 5 estados de la mente, Yoga Mudra, Yoga prenatal Intro, análisis del cuerpo, balance de brazos.' },
];

const soundStops = [
  { title: 'Instrumentos', text: 'Los instrumentos terapéuticos: conocimiento y práctica con diferentes tipos de cuencos, gongs, campanas y otros instrumentos.' },
  { title: 'Chakras y voz', text: 'Chakras y cuerpo energético: exploración de la relación entre sonido, centros energéticos y equilibrio interior. Mantras y voz: introducción al poder de la vibración vocal.' },
  { title: 'Creación de sesiones', text: 'Aprenderás a diseñar y facilitar experiencias de Sound Healing individuales y grupales.' },
];

// programme explorer (§3). feeId links to data/fees-2027.json for "Fechas y precios" and the booking form.
export const programmes = [
  {
    id: '100',
    tab: '100 h',
    name: 'Hatha Vinyasa · 100 horas',
    img: '/img/f-100.webp',
    alt: 'Clase de yoga en la shala de bambú de Udana Yoga',
    desc: 'La formación de Yoga de 100 horas corresponde a las dos primeras semanas del curso de 200 horas de Udana Yoga, están diseñados para cultivar y perfeccionar su capacidad de enseñar yoga y práctica personal.',
    facts: ['12 noches · 13 días', '7:00 am – 6:00 pm, seis días a la semana', 'Certificado de 100 horas (educación continua Yoga Alliance)'],
    stopsLabel: 'Semana a semana',
    stops: weeks.slice(0, 2),
    temario: { modules: hathaModules, includes: hathaIncludes },
    feeId: 'ttc-100',
  },
  {
    id: '200',
    tab: '200 h',
    name: 'Hatha Vinyasa · 200 horas',
    img: '/img/f-200.webp',
    alt: 'Alumnos celebrando alrededor de un mandala de flores en la shala',
    desc: 'La Formación de 200 horas de Profesores de Yoga de Udana Yoga está diseñada para cultivar y perfeccionar tu capacidad de enseñar yoga y tu práctica personal. Ya sea que tengas la intención de enseñar yoga o no, esta es una oportunidad maravillosa para dedicar tiempo a tu propio crecimiento.',
    facts: ['25 noches · 26 días', '7:00 am – 6:00 pm, seis días a la semana', 'Certificado de 200 RYS para enseñar Yoga en todo el mundo'],
    stopsLabel: 'Semana a semana',
    stops: weeks,
    temario: { modules: hathaModules, includes: hathaIncludes },
    feeId: 'ttc-200',
    sound: {
      name: '200 horas + Baño de Sonido',
      img: '/img/f-sound-add.webp',
      alt: 'Cuencos tibetanos preparados para un baño de sonido',
      desc: 'Te invitamos a vivir una experiencia única en Bali, donde la formación de 200 horas de Yoga se une al poder terapéutico del sonido, creando un viaje profundo de autoconocimiento, crecimiento personal y expansión de la conciencia.',
      facts: ['28 noches · 29 días', 'Hatha & Vinyasa + Sound Healing', 'Certificado de 200 horas y de Sound Healing'],
      feeId: 'ttc-200-sound',
    },
  },
  {
    id: '300',
    tab: '300 h',
    name: 'Hatha Vinyasa · 300 horas',
    img: '/img/f-300.webp',
    alt: 'Alumna en postura del guerrero en la shala',
    desc: 'La formación de 300 horas de Udana Yoga Academy es una oportunidad para profundizar en tu camino del yoga, ampliar tus conocimientos y seguir evolucionando tanto a nivel personal como profesional. Esta formación está dirigida a profesores que ya cuentan con una certificación de 200 horas.',
    facts: ['28 noches · 29 días', 'Requisito: certificación de 200 horas', 'Total de 500 horas de formación (RYT 500)'],
    stopsLabel: 'Contenido',
    stops: [
      { title: 'Asanas avanzadas', text: 'Exploración profunda de posturas avanzadas como inversiones, equilibrios sobre brazos y transiciones complejas.' },
      { title: 'Filosofía y ética', text: 'Estudio profundo de textos clásicos como los Yoga Sutras de Patanjali y el Hatha Yoga Pradipika.' },
      { title: 'Cuerpo sutil', text: 'Trabajo con los 7 chakras en sincronización con la respiración. Se estudia cómo se limpian, equilibran y activan los chakras.' },
    ],
    temario: { modules: advancedModules, includes: hathaIncludes },
    feeId: 'ttc-300',
    sound: {
      name: '300 horas + Baño de Sonido',
      img: '/img/f-sound-add.webp',
      alt: 'Cuencos tibetanos preparados para un baño de sonido',
      desc: 'Profundiza en tu camino como profesor de yoga y descubre el poder transformador del sonido. Los últimos 3 días estarán dedicados íntegramente a la formación de Sound Healing. Al finalizar, recibirás un certificado de Sound Healing.',
      facts: ['31 noches · 32 días', 'Hatha & Vinyasa + Sound Healing', 'RYT 500 en total y certificado de Sound Healing'],
      feeId: 'ttc-300-sound',
    },
  },
  {
    id: 'sky',
    tab: 'Sky Flow 50 h',
    name: 'Sky Flow Yoga · 50 horas',
    img: '/img/f-sky.webp',
    alt: 'Clase de yoga aéreo con hamacas de colores',
    desc: 'Sky Flow Yoga es una práctica de yoga aéreo que combina movimiento, respiración, equilibrio y fluidez utilizando una hamaca de tela suspendida en el aire como soporte. En Udana Yoga ofrecemos formaciones de Sky Flow Yoga de 50 horas, guiadas por Ibu Tomoko.',
    facts: ['6 días (sin alojamiento) o 6 noches · 7 días', '8:30 AM – 17:00 PM', 'Homologado por Yoga Alliance USA y la Alianza Internacional de Yoga'],
    stopsLabel: 'Contenido del curso',
    stops: [
      { title: 'Filosofía e historia', text: '¿Cómo estructurar la práctica? Partes elementales para una secuencia de Yoga Aéreo. Posturas y contra posturas. Tiempos.' },
      { title: 'Anatomía aplicada', text: 'Sistemas óseo y muscular. Sistemas respiratorio, circulatorio, digestivo y excretor. Sistemas nervioso, endocrino e inmunológico.' },
      { title: 'Fly posturas', text: 'Dos aspectos fundamentales: suspensión e ingravidez. Instalación, colocación y cuidados del columpio. Primeras prácticas.' },
    ],
    temario: {
      modules: [
        ['Filosofía e historia', ['Desarrollo de la práctica de yoga aéreo.', '¿Cómo estructurar la práctica?', 'Partes elementales para una secuencia de Yoga Aéreo.', 'Objetivo específico o general.', 'Posturas y contra posturas.', 'Tiempos.']],
        ['Anatomía aplicada y beneficios de la práctica de yoga', ['Sistemas óseo y muscular.', 'Sistemas respiratorio, circulatorio, digestivo y excretor.', 'Sistemas nervioso, endocrino e inmunológico.']],
        ['Fly posturas y pranayama, ajustes', ['Influencias.', 'Objetivos y beneficios a nivel físico, mental, emocional y espiritual.', 'Dos aspectos fundamentales: suspensión e ingravidez.', 'Instalación, colocación y cuidados del columpio.', 'Primeras prácticas.']],
        ['Metodología de enseñanza', ['Aprenderás cómo usar hábilmente el columpio, cómo guiar de manera segura a las personas dentro y fuera de las posturas.']],
      ],
      includes: ['Material de temario.', 'Bolsa y camiseta de la escuela.', 'Dos comidas al dia, snacks, agua filtrada.', 'Certificado.'],
    },
    feeId: 'skyflow-50-stay',
  },
  {
    id: 'sound',
    tab: 'Sound Healing',
    name: 'Terapia de Sonido · Sound Healing',
    img: '/img/f-sound.webp',
    alt: 'Cuencos de sonido junto a la piscina durante una sesión de Sound Healing',
    desc: 'La formación de Sound Healing es una experiencia inmersiva de aprendizaje y transformación personal, diseñada para descubrir el poder del sonido y las vibraciones como herramientas de sanación, equilibrio y expansión de la conciencia. Una formación abierta a todos.',
    facts: ['3 noches · 4 días', '8:00 am – 6:00 pm', 'Keramas Sacred River · guiada por Ibu Tomoko'],
    stopsLabel: '¿Qué aprenderás?',
    stops: soundStops,
    temario: {
      modules: [
        ['Introducción al Sound Healing', ['Historia, fundamentos y principios de la sanación a través del sonido.']],
        ['El poder de las vibraciones', ['Cómo el sonido y las frecuencias interactúan con nuestro cuerpo y nuestra percepción.']],
        ['Los instrumentos terapéuticos', ['Conocimiento y práctica con diferentes tipos de cuencos, gongs, campanas y otros instrumentos.']],
        ['Chakras y cuerpo energético', ['Exploración de la relación entre sonido, centros energéticos y equilibrio interior.']],
        ['Mantras y voz', ['Introducción al poder de la vibración vocal y su aplicación en la práctica.']],
        ['Técnicas de aplicación', ['Cómo utilizar los instrumentos de forma consciente, combinando ritmos, frecuencias e intensidades.']],
        ['Creación de sesiones', ['Aprenderás a diseñar y facilitar experiencias de Sound Healing individuales y grupales.']],
        ['Práctica vivencial', ['Experimentarás diferentes baños de sonido y aprenderás a acompañar procesos de relajación y conexión interior.']],
      ],
      includes: ['Manual de formación', 'Uso de instrumentos durante el curso', 'Prácticas guiadas', 'Certificado de participación', 'Acompañamiento durante la formación', 'Tres comidas al día (Desayuno, almuerzo, cena)', 'Alojamiento durante todo el curso.'],
    },
    feeId: 'sound-healing',
  },
];

export const objetivo =
  'Escuchar, comprender, practicar, experimentar y expresar para compartir o enseñar, son los principales pilares que uno debe considerar para convertirse en el mejor maestro de yoga.';

export const rooms = [
  { id: 'individual', label: 'Individual' },
  { id: 'compartida', label: 'Compartida' },
  { id: 'doble_privada_2pax', label: 'Doble privada · 2 pax' },
];

// short display names for the fees ledger (source names in fees-2027.json)
export const feeNames = {
  'skyflow-50-day': ['Sky Flow Yoga 50 h', '6 días · sin alojamiento'],
  'skyflow-50-stay': ['Sky Flow Yoga 50 h', '6 noches · 7 días'],
  'ttc-100': ['TTC 100 h', '12 noches · 13 días'],
  'ttc-200': ['TTC 200 h', '25 noches · 26 días'],
  'ttc-200-sound': ['TTC 200 h + Baño de Sonido', '28 noches · 29 días'],
  'ttc-300': ['TTC 300 h', '28 noches · 29 días'],
  'ttc-300-sound': ['TTC 300 h + Baño de Sonido', '31 noches · 32 días'],
  'sound-healing': ['Baño de Sonido', '3 noches · 4 días'],
};

export const life = {
  title: 'La vida de estudiante',
  lead: 'Sentirse como en casa. Nuestra filosofía es «Ya tienes todo lo que necesitas para empezar», Un lugar de fortaleza, crecimiento y expansión.',
  themes: [
    {
      id: 'tribu',
      label: 'Únete a nuestra tribu',
      text: 'Nuestros compañeros se convierten verdaderamente en una familia que comparten sus corazones, practicas y culturas. Te sentiras acompañado en todo momento no hay fronteras porque hablamos el mismo idioma.',
      imgs: [
        ['v-tribu-1', 'Dos alumnas se abrazan en la shala'],
        ['v-tribu-2', 'Grupo de alumnos sonrientes en Bali'],
        ['v-tribu-3', 'Alumnos vestidos de blanco alrededor de un mandala de flores'],
        ['v-tribu-4', 'Alumnas con fajas amarillas ceremoniales'],
        ['v-tribu-5', 'Graduación con certificados alrededor de un mandala'],
      ],
    },
    {
      id: 'dias',
      label: '¿Cómo son los días en la escuela?',
      text: 'La formación cuenta con seis días de clase a la semana, un día de actividad combinado con descanso. Las jornadas comienzan con la primera clase a las 7:00 de la mañana. La segunda semana y la cuarta semana habrá examen teórico y practico.',
      imgs: [
        ['v-day-1', 'Alumnos practicando en la shala de bambú'],
        ['v-day-2', 'Clase de asanas sobre esterillas en la shala'],
        ['v-day-3', 'Alumno en el jardín de la escuela'],
        ['v-day-4', 'Profesor ajustando la postura de una alumna'],
        ['v-day-5', 'Postura de yoga en pareja en la playa al atardecer'],
      ],
    },
    {
      id: 'comida',
      label: 'Tu alimentación',
      text: 'Ofrecemos una dieta vegetariana o vegana con opciones sin gluten y sin lactosa. La comida es siempre sana y nutritiva, basada en técnicas tradicionales Balinesas.',
      imgs: [
        ['v-food-1', 'Platos vegetarianos balineses servidos en hojas de plátano'],
        ['v-food-2', 'Infusiones y hierbas frescas preparadas para los alumnos'],
        ['v-food-3', 'Restaurante al aire libre entre la jungla'],
        ['v-food-4', 'Alumna meditando en la shala'],
        ['v-food-5', 'Alumno con faja amarilla en el jardín'],
      ],
    },
    {
      id: 'cultura',
      label: 'Inmersión cultural',
      text: 'Las inmersiones culturales son parte de nuestros yoga TTC, tienes la oportunidad de presenciar y experimentar la cultura local. Bali te sumerge en una extraña mezcla de sentimientos, atrapándotela con su magia.',
      imgs: [
        ['v-cult-1', 'Bendición de un sacerdote balinés a los alumnos'],
        ['v-cult-2', 'Ritual de purificación en el agua de un templo'],
        ['v-cult-3', 'Ceremonia de fuego durante la formación'],
        ['v-cult-4', 'Alumna junto a un estanque de carpas koi'],
        ['v-cult-5', 'Templo balinés junto a un estanque sagrado'],
      ],
    },
    {
      id: 'alojamiento',
      label: 'Alojamiento',
      text: 'Seleccionamos los alojamientos con los servicios necesarios para que te sientas cómodo. Un pequeño paraiso dentro del Paraiso. Disponemos de habitaciones compartidas y privadas.',
      imgs: [
        ['v-stay-1', 'Bungalós con tejado de paja junto a la piscina'],
        ['v-stay-2', 'Piscina rodeada de jardín tropical'],
        ['v-stay-3', 'Jardín del alojamiento con palmeras'],
        ['v-stay-4', 'Sendero entre la vegetación hacia las habitaciones'],
        ['v-stay-5', 'Habitación con cama doble y mosquitera'],
      ],
    },
  ],
};

export const testimonials = [
  { name: 'Rosa G.', course: 'TTC 200H', text: 'Mi experiencia en Bali haciendo un curso de yoga fue verdaderamente transformadora. La atmósfera mágica de la isla, combinada con la enseñanza experta de los instructores, me permitió sumergirme profundamente en mi práctica de yoga. Aprendí nuevas posturas, técnicas de respiración y meditación que me ayudaron a conectar con mi cuerpo y mente de una manera más profunda.' },
  { name: 'Laura Sanchez', course: 'TTC 200H', text: 'Mi viaje a Bali para hacer un curso de yoga con Udana Yoga superó todas mis expectativas. Los profesores son apasionados y conocedores, y su dedicación a la enseñanza del yoga era evidente en cada clase. Me fui de Bali sintiéndome renovada, fortalecida y llena de inspiración.' },
  { name: 'Javier A.', course: 'TTC 50H', text: 'Además de aprender nuevas posturas y técnicas, también exploramos la filosofía del yoga y cómo aplicarla en nuestra vida diaria. Bali es un lugar mágico y espiritual, y junto con la guía del equipo de profesores españoles fue fácil conectar con el Maestro Putu Balines.' },
  { name: 'Romi H.', course: 'TTC 200H', text: 'El curso de yoga en Bali con el Maestro Putu fue una experiencia transformadora. Su conocimiento profundo y auténtico de la filosofía y las prácticas del yoga me permitieron profundizar en mi práctica personal y comprender el verdadero significado del yoga. Recomiendo encarecidamente este curso a cualquier persona que desee ampliar su comprensión del yoga.' },
  { name: 'Maria G.', course: 'TTC 100H', text: 'El curso de yoga en Bali con Udana Yoga una experiencia increíblemente enriquecedora. Aprendí mucho sobre diferentes estilos de yoga, técnicas de respiración y meditación. El Maestro Putu tiene una manera única de transmitir su sabiduría ancestral, y su presencia tranquila y amorosa te inspira a sumergirte más profundamente en tu práctica.' },
];

export const footerLine = ['Yoga chitta vittri nirodhah', 'Yoga es el cese de fluctuaciones mentales'];
