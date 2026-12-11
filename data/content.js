// All copy comes from udanayogainspanish.com (see docs/source-audit/03-content-inventory.md),
// translated from Spanish to English and trimmed to its first sentences where the plan says so. No facts added.
import fees from './fees-2027.json';
import faq from './faq.json';

export { fees, faq };

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'trainings', label: 'Trainings' },
  { id: 'dates', label: 'Dates & fees' },
  { id: 'life', label: 'Life in Bali' },
  { id: 'faq', label: 'FAQ' },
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
  title: 'Yoga teacher training in Spanish, in Bali',
  lead: '100, 200 and 300 hour Hatha & Vinyasa Yoga, Sky Flow Yoga and Sound Therapy in Bali, the Island of the Gods. Yoga Alliance Accredited School.',
  slides: [
    { src: '/img/hero-1', alt: 'Students sitting in a circle around a flower mandala in the Udana Yoga shala', pos: '50% 60%', thread: { cx: 0.5, cy: 0.7, rot: 0, mirror: false, size: 0.55 } },
    { src: '/img/hero-2', alt: 'Yoga practice on the lawn surrounded by jungle in Bali', pos: '50% 55%', thread: { cx: 0.7, cy: 0.38, rot: 90, mirror: true, size: 0.5 } },
    { src: '/img/hero-3', alt: 'Group of students dressed in white behind a flower mandala', pos: '50% 50%', thread: { cx: 0.42, cy: 0.82, rot: -30, mirror: false, size: 0.6 } },
    { src: '/img/hero-4', alt: 'Shala in a Balinese garden with a Ganesha statue', pos: '50% 50%', thread: { cx: 0.62, cy: 0.3, rot: 180, mirror: true, size: 0.52 } },
  ],
  pillars: [
    { title: 'Native teachers', text: 'Classes translated into Spanish by specialised yoga teachers.' },
    { title: 'Intensive training', text: 'Designed to cultivate and refine your ability to teach yoga and your personal practice.' },
    { title: 'International certification', text: 'You will receive a certificate endorsed by Yoga Alliance USA and Yoga Alliance International.' },
  ],
};

export const about = {
  title: ['Learn and share without ', 'borders'],
  intro:
    'At Udanayogainspanish we offer unique trainings in Bali, in collaboration with Udana Yoga Academy, an internationally recognised and respected school. Our courses are accredited by Yoga Alliance, so you are guaranteed a quality education and a certification that is valid worldwide.',
  special: [
    'Teaching in Spanish, with native teachers.',
    'Balinese authenticity, combining yoga, culture and local ceremonies.',
    'International certification (Yoga Alliance).',
    'Complete immersion in nature and wellbeing.',
  ],
  story:
    'Our project began in 2019, when the Udana Yoga Bali school invited us to work with them to pass on the knowledge of yoga in Spanish. There are no borders when there is a passion for sharing the teachings of yoga.',
  badges: 'Accredited by Yoga Alliance',
  teachers: [
    {
      id: 'putu',
      name: 'Putu Dwijendra',
      role: 'Founder of Udana Yoga Academy',
      creds: 'E-RYT 200 – 500',
      img: '/img/t-putu.webp',
      bio: [
        'Born in Bali, Putu Dwijendra began teaching yoga after receiving his international certification from the Sivananda Yoga Vedanta Ashram in Kerala, South India, in 2006.',
        'For him, yoga is a journey towards self-understanding rather than just posing.',
      ],
    },
    {
      id: 'tomoko',
      name: 'Tomoko Kubota',
      role: 'Aerial Yoga, Soulful Hatha Yoga and Kids Yoga',
      creds: 'E-RYT 200, YACEP, Aerial Yoga',
      img: '/img/t-tomoko.webp',
      bio: [
        'With more than 10 years of experience practising and teaching yoga, she has developed a deep understanding of the mind-body connection.',
        'Her teaching style is based on compassion, patience and empathy.',
      ],
    },
    {
      id: 'anamas',
      name: 'Anamas',
      role: 'Udana Yoga en Español',
      creds: 'E-RYT 200, YACEP, Aerial Yoga, Sound Healing',
      img: '/img/t-anamas.webp',
      bio: [
        'I am Spanish, and my yoga path began in 2004, when I travelled to India for my first 200-hour Hatha Yoga training.',
        'Later, in Bali, I was fortunate to meet my great teacher, Putu Dwijendra.',
      ],
    },
  ],
};

const hathaModules = [
  ['Hatha yoga', ['Udana Namaskar', 'Asana series', 'Benefits and contraindications of the asanas.']],
  ['Pranayama', ['Chest breathing versus diaphragmatic breathing.', 'Prana and Pranayama', 'Types of Pranayama practice.']],
  ['Nadis', ['Ida and Pingala.', 'Main Pranayama practices.']],
  ['Yoga philosophy', ['What yoga is.', 'The five koshas (bodies).', 'What consciousness is.', 'The four faculties of the mind.', 'Five stages of the mind.']],
  ['Vayus', ['The eight limbs of Patanjali’s yoga.', 'The waking state in yogic science.', 'The dream state in yogic science.']],
  ['Udana Series', ['The complete first series.']],
  ['Yogic anatomy', ['Anatomy and physiology from a yoga perspective.', 'The respiratory system and yogic breathing.', 'Kriyas', 'How Pranayama practice connects the digestive and immune systems', 'The structure of the spine and its movement in yoga.', 'Types of contraction in the muscular system.', 'The basic structure and types of joints, to avoid injury in asana classes.']],
  ['Meditation', ['Meditation.', 'Dharana and Dhyana.', 'Types of meditation.']],
  ['Adjustment and alignment', ['Performing an asana correctly.', 'The fundamentals of lateral extensions, forward bends, backbends and twists.', 'Correcting postures verbally and through adjustments', 'Different variations of the asanas.', 'Limitations, contraindications and benefits of yoga asanas.', 'Shat Kriya (yogic purification)']],
  ['Mantra and Mudra', ['Mudras in Hatha Yoga.', 'Types of mudras.', 'Physical, mental and spiritual benefits of mudra.']],
  ['Teaching methodology', ['Philosophy and principles.', 'The practitioner’s stages of development and each of the techniques.', 'Planning a yoga class.', 'Sequences for practice and teaching.', 'Principles of posture and counterposture']],
];

const advancedModules = [
  ['Advanced asana practice', ['In-depth exploration of advanced postures such as inversions, arm balances and complex transitions.', 'Refining alignment principles with a strong focus on safety and awareness.', 'Building intelligent sequences, including peak-pose and themed classes.', 'Hands-on adjustments: how to assist students safely and effectively.', 'Adapting postures for different bodies, injuries and levels.']],
  ['Yoga philosophy and ethics', ['In-depth study of classical texts such as Patanjali’s Yoga Sutras and the Hatha Yoga Pradipika.', 'Exploring key concepts: ego, attachment, discipline and self-realisation.', 'Bringing yoga’s ethical principles into daily life and teaching.', 'Understanding the role of the yoga teacher beyond the physical practice.']],
  ['Pranayama and the subtle body', ['Advanced breathing practices that influence the nervous system and the state of mind.', 'Introduction to bandhas (energy locks) and mudras (energy gestures) for inner stability and concentration.', 'Advanced energy-cleansing practices (such as Nadi Shodhana with visualisation and bija seed mantras).', 'Working with the 7 chakras in sync with the breath.']],
  ['Shat Kriya (yogic purification)', ['Mudras in Hatha Yoga.', 'Types of mudras.', 'Physical, mental and spiritual benefits of mudra.']],
  ['Anatomy and biomechanics', ['Performing an asana correctly.', 'Correcting postures verbally and through adjustments', 'Different variations of the asanas.', 'Limitations, contraindications and benefits of yoga asanas.']],
  ['Meditation and inner work', ['Meditation techniques based on the 7 chakras to develop focus, awareness, mental clarity, creativity and expanded consciousness.', 'Self-inquiry practices to observe individual consciousness and connect with universal consciousness.']],
  ['Teaching methodology', ['New methodology and teaching tools to teach with more assurance and confidence.', 'Improving your ability to guide, support and pass on the teachings of yoga.']],
];

const hathaIncludes = ['Course materials', 'Three meals a day (breakfast, lunch, dinner)', 'Accommodation for the whole course.', 'Distilled water and herbal teas all day.', 'Balinese sarong', 'T-shirt, bag and stainless-steel bottle.', 'Access to the online library.'];

const weeks = [
  { title: 'Week one', text: 'The first week is about listening and understanding the procedures for practice. Prithvi, the fundamentals. You will study the history of yoga, the eight limbs of yoga, physical anatomy, postural alignment, asana, pranayama, the Udana sequence and teaching methodology.' },
  { title: 'Week two', text: 'Pranamaya, the energy body. You begin studying the Hatha Yoga Pradipika and explore your energy through Panca Vayu (the 5 pranas), breath awareness, Sat Karma, the four bandhas, traditional Yoga Nidra, Udana Namaskar and Udana Flow.' },
  { title: 'Weeks three and four', text: 'Suksma Sarira is the start of the inner journey. The 7-chakra body, the philosophy of Patanjali’s Yoga Sutras, chakra flow, Pancha Kosha (the 5 layers of the body), the 5 states of mind, Yoga Mudra, an introduction to prenatal yoga, body analysis and arm balances.' },
];

const soundStops = [
  { title: 'Instruments', text: 'Therapeutic instruments: knowledge and practice with different types of bowls, gongs, bells and other instruments.' },
  { title: 'Chakras and voice', text: 'Chakras and the energy body: exploring the relationship between sound, energy centres and inner balance. Mantras and voice: an introduction to the power of vocal vibration.' },
  { title: 'Creating sessions', text: 'You will learn to design and facilitate individual and group Sound Healing experiences.' },
];

// programme explorer (§3). feeId links to data/fees-2027.json for "Dates & fees" and the booking form.
export const programmes = [
  {
    id: '100',
    tab: '100 h',
    name: 'Hatha Vinyasa · 100 hours',
    img: '/img/f-100.webp',
    alt: 'Yoga class in the Udana Yoga bamboo shala',
    desc: 'The 100-hour yoga training covers the first two weeks of the Udana Yoga 200-hour course, designed to cultivate and refine your ability to teach yoga and your personal practice.',
    facts: ['12 nights · 13 days', '7:00 am – 6:00 pm, six days a week', '100-hour certificate (Yoga Alliance continuing education)'],
    stopsLabel: 'Week by week',
    stops: weeks.slice(0, 2),
    temario: { modules: hathaModules, includes: hathaIncludes },
    feeId: 'ttc-100',
  },
  {
    id: '200',
    tab: '200 h',
    name: 'Hatha Vinyasa · 200 hours',
    img: '/img/f-200.webp',
    alt: 'Students celebrating around a flower mandala in the shala',
    desc: 'The Udana Yoga 200-hour Yoga Teacher Training is designed to cultivate and refine your ability to teach yoga and your personal practice. Whether or not you plan to teach, it is a wonderful chance to dedicate time to your own growth.',
    facts: ['25 nights · 26 days', '7:00 am – 6:00 pm, six days a week', '200 RYS certificate to teach yoga worldwide'],
    stopsLabel: 'Week by week',
    stops: weeks,
    temario: { modules: hathaModules, includes: hathaIncludes },
    feeId: 'ttc-200',
    sound: {
      name: '200 hours + Sound Bath',
      img: '/img/f-sound-add.webp',
      alt: 'Tibetan singing bowls set out for a sound bath',
      desc: 'We invite you to a unique experience in Bali, where the 200-hour yoga training meets the therapeutic power of sound: a deep journey of self-knowledge, personal growth and expanded awareness.',
      facts: ['28 nights · 29 days', 'Hatha & Vinyasa + Sound Healing', '200-hour and Sound Healing certificates'],
      feeId: 'ttc-200-sound',
    },
  },
  {
    id: '300',
    tab: '300 h',
    name: 'Hatha Vinyasa · 300 hours',
    img: '/img/f-300.webp',
    alt: 'Student in warrior pose in the shala',
    desc: 'The Udana Yoga Academy 300-hour training is a chance to go deeper on your yoga path, broaden your knowledge and keep growing personally and professionally. It is aimed at teachers who already hold a 200-hour certification.',
    facts: ['28 nights · 29 days', 'Requirement: 200-hour certification', '500 training hours in total (RYT 500)'],
    stopsLabel: 'Content',
    stops: [
      { title: 'Advanced asanas', text: 'In-depth exploration of advanced postures such as inversions, arm balances and complex transitions.' },
      { title: 'Philosophy and ethics', text: 'In-depth study of classical texts such as Patanjali’s Yoga Sutras and the Hatha Yoga Pradipika.' },
      { title: 'Subtle body', text: 'Working with the 7 chakras in sync with the breath: how the chakras are cleansed, balanced and activated.' },
    ],
    temario: { modules: advancedModules, includes: hathaIncludes },
    feeId: 'ttc-300',
    sound: {
      name: '300 hours + Sound Bath',
      img: '/img/f-sound-add.webp',
      alt: 'Tibetan singing bowls set out for a sound bath',
      desc: 'Go deeper on your path as a yoga teacher and discover the transforming power of sound. The last 3 days are devoted entirely to Sound Healing training, and you finish with a Sound Healing certificate.',
      facts: ['31 nights · 32 days', 'Hatha & Vinyasa + Sound Healing', 'RYT 500 in total plus a Sound Healing certificate'],
      feeId: 'ttc-300-sound',
    },
  },
  {
    id: 'sky',
    tab: 'Sky Flow 50 h',
    name: 'Sky Flow Yoga · 50 hours',
    img: '/img/f-sky.webp',
    alt: 'Aerial yoga class with colourful hammocks',
    desc: 'Sky Flow Yoga is an aerial yoga practice that combines movement, breath, balance and flow, using a fabric hammock suspended in the air for support. At Udana Yoga we offer 50-hour Sky Flow Yoga trainings, led by Ibu Tomoko.',
    facts: ['6 days (no accommodation) or 6 nights · 7 days', '8:30 am – 5:00 pm', 'Accredited by Yoga Alliance USA and the International Yoga Alliance'],
    stopsLabel: 'Course content',
    stops: [
      { title: 'Philosophy and history', text: 'How to structure the practice? The essential parts of an aerial yoga sequence. Postures and counterpostures. Timing.' },
      { title: 'Applied anatomy', text: 'Skeletal and muscular systems. Respiratory, circulatory, digestive and excretory systems. Nervous, endocrine and immune systems.' },
      { title: 'Fly postures', text: 'Two fundamentals: suspension and weightlessness. Installing, positioning and caring for the hammock. First practices.' },
    ],
    temario: {
      modules: [
        ['Philosophy and history', ['How aerial yoga practice developed.', 'How to structure the practice?', 'The essential parts of an aerial yoga sequence.', 'Specific or general goals.', 'Postures and counterpostures.', 'Timing.']],
        ['Applied anatomy and the benefits of yoga practice', ['Skeletal and muscular systems.', 'Respiratory, circulatory, digestive and excretory systems.', 'Nervous, endocrine and immune systems.']],
        ['Fly postures, pranayama and adjustments', ['Influences.', 'Physical, mental, emotional and spiritual goals and benefits.', 'Two fundamentals: suspension and weightlessness.', 'Installing, positioning and caring for the hammock.', 'First practices.']],
        ['Teaching methodology', ['You will learn to use the hammock skilfully and to guide people safely into and out of the postures.']],
      ],
      includes: ['Course syllabus materials.', 'School bag and T-shirt.', 'Two meals a day, snacks and filtered water.', 'Certificate.'],
    },
    feeId: 'skyflow-50-stay',
  },
  {
    id: 'sound',
    tab: 'Sound Healing',
    name: 'Sound Therapy · Sound Healing',
    img: '/img/f-sound.webp',
    alt: 'Sound bowls beside the pool during a Sound Healing session',
    desc: 'The Sound Healing training is an immersive experience of learning and personal transformation, designed to discover the power of sound and vibration as tools for healing, balance and expanded awareness. A training open to everyone.',
    facts: ['3 nights · 4 days', '8:00 am – 6:00 pm', 'Keramas Sacred River · led by Ibu Tomoko'],
    stopsLabel: 'What you will learn',
    stops: soundStops,
    temario: {
      modules: [
        ['Introduction to Sound Healing', ['History, foundations and principles of healing through sound.']],
        ['The power of vibration', ['How sound and frequencies interact with our body and our perception.']],
        ['Therapeutic instruments', ['Knowledge and practice with different types of bowls, gongs, bells and other instruments.']],
        ['Chakras and the energy body', ['Exploring the relationship between sound, energy centres and inner balance.']],
        ['Mantras and voice', ['An introduction to the power of vocal vibration and how to use it in practice.']],
        ['Application techniques', ['Using the instruments mindfully, combining rhythms, frequencies and intensities.']],
        ['Creating sessions', ['You will learn to design and facilitate individual and group Sound Healing experiences.']],
        ['Experiential practice', ['You will experience different sound baths and learn to support processes of relaxation and inner connection.']],
      ],
      includes: ['Training manual', 'Use of instruments during the course', 'Guided practice', 'Certificate of participation', 'Support throughout the training', 'Three meals a day (breakfast, lunch, dinner)', 'Accommodation for the whole course.'],
    },
    feeId: 'sound-healing',
  },
];

export const objetivo =
  'Listening, understanding, practising, experiencing and expressing in order to share or teach: these are the main pillars to consider on the way to becoming the best yoga teacher you can be.';

export const rooms = [
  { id: 'individual', label: 'Single' },
  { id: 'compartida', label: 'Shared' },
  { id: 'doble_privada_2pax', label: 'Private double' },
];

// short display names for the fees ledger (source names in fees-2027.json)
export const feeNames = {
  'skyflow-50-day': ['Sky Flow Yoga 50 h', '6 days'],
  'skyflow-50-stay': ['Sky Flow Yoga 50 h', '6 nights · 7 days'],
  'ttc-100': ['TTC 100 h', '12 nights · 13 days'],
  'ttc-200': ['TTC 200 h', '25 nights · 26 days'],
  'ttc-200-sound': ['TTC 200 h + Sound Bath', '28 nights · 29 days'],
  'ttc-300': ['TTC 300 h', '28 nights · 29 days'],
  'ttc-300-sound': ['TTC 300 h + Sound Bath', '31 nights · 32 days'],
  'sound-healing': ['Sound Bath', '3 nights · 4 days'],
};

export const life = {
  title: 'Student life',
  lead: 'Feel at home. Our philosophy is “You already have everything you need to begin”: a place of strength, growth and expansion.',
  themes: [
    {
      id: 'tribu',
      label: 'Join our tribe',
      text: 'Your classmates truly become a family, sharing their hearts, practices and cultures. You will feel supported at every moment, and there are no borders because we all speak the same language.',
      imgs: [
        ['v-tribu-1', 'Two students hugging in the shala'],
        ['v-tribu-2', 'Group of smiling students in Bali'],
        ['v-tribu-3', 'Students dressed in white around a flower mandala'],
        ['v-tribu-4', 'Students wearing yellow ceremonial sashes'],
        ['v-tribu-5', 'Graduation with certificates around a mandala'],
      ],
    },
    {
      id: 'dias',
      label: 'What are the days at school like?',
      text: 'The training has six days of classes a week and one day that combines an activity with rest. Each day starts with the first class at 7:00 am. In the second and fourth weeks there are theory and practical exams.',
      imgs: [
        ['v-day-1', 'Students practising in the bamboo shala'],
        ['v-day-2', 'Asana class on mats in the shala'],
        ['v-day-3', 'Student in the school garden'],
        ['v-day-4', 'Teacher adjusting a student’s posture'],
        ['v-day-5', 'Partner yoga pose on the beach at sunset'],
      ],
    },
    {
      id: 'comida',
      label: 'Your food',
      text: 'We offer a vegetarian or vegan diet with gluten-free and lactose-free options. The food is always healthy and nourishing, based on traditional Balinese techniques.',
      imgs: [
        ['v-food-1', 'Balinese vegetarian dishes served on banana leaves'],
        ['v-food-2', 'Herbal teas and fresh herbs prepared for the students'],
        ['v-food-3', 'Open-air restaurant in the jungle'],
        ['v-food-4', 'Student meditating in the shala'],
        ['v-food-5', 'Student with a yellow sash in the garden'],
      ],
    },
    {
      id: 'cultura',
      label: 'Cultural immersion',
      text: 'Cultural immersions are part of our yoga TTCs, giving you the chance to witness and experience local culture. Bali immerses you in a strange mix of feelings and captures you with its magic.',
      imgs: [
        ['v-cult-1', 'A Balinese priest blessing the students'],
        ['v-cult-2', 'Purification ritual in temple water'],
        ['v-cult-3', 'Fire ceremony during the training'],
        ['v-cult-4', 'Student beside a koi pond'],
        ['v-cult-5', 'Balinese temple beside a sacred pond'],
      ],
    },
    {
      id: 'alojamiento',
      label: 'Accommodation',
      text: 'We choose accommodation with everything you need to feel comfortable: a little paradise within Paradise. Shared and private rooms are available.',
      imgs: [
        ['v-stay-1', 'Thatched-roof bungalows beside the pool'],
        ['v-stay-2', 'Pool surrounded by a tropical garden'],
        ['v-stay-3', 'Accommodation garden with palm trees'],
        ['v-stay-4', 'Path through the greenery to the rooms'],
        ['v-stay-5', 'Room with a double bed and mosquito net'],
      ],
    },
  ],
};

export const testimonials = [
  { name: 'Rosa G.', course: 'TTC 200H', text: 'My experience in Bali doing a yoga course was truly transformative. The magical atmosphere of the island, combined with the expert teaching of the instructors, let me immerse myself deeply in my yoga practice. I learned new postures, breathing and meditation techniques that helped me connect with my body and mind more deeply.' },
  { name: 'Laura Sanchez', course: 'TTC 200H', text: 'My trip to Bali for a yoga course with Udana Yoga exceeded all my expectations. The teachers are passionate and knowledgeable, and their dedication to teaching yoga showed in every class. I left Bali feeling renewed, stronger and full of inspiration.' },
  { name: 'Javier A.', course: 'TTC 50H', text: 'As well as learning new postures and techniques, we also explored yoga philosophy and how to apply it in daily life. Bali is a magical, spiritual place, and with the guidance of the Spanish teaching team it was easy to connect with the Balinese master, Putu.' },
  { name: 'Romi H.', course: 'TTC 200H', text: 'The yoga course in Bali with Master Putu was a transformative experience. His deep, authentic knowledge of yoga philosophy and practice let me go deeper into my personal practice and understand the true meaning of yoga. I highly recommend this course to anyone who wants to broaden their understanding of yoga.' },
  { name: 'Maria G.', course: 'TTC 100H', text: 'The yoga course in Bali with Udana Yoga was an incredibly enriching experience. I learned a lot about different yoga styles and breathing and meditation techniques. Master Putu has a unique way of passing on his ancestral wisdom, and his calm, loving presence inspires you to go deeper into your practice.' },
];

export const footerLine = ['Yoga chitta vritti nirodhah', 'Yoga is the stilling of the fluctuations of the mind'];
