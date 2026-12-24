import { meetups } from './data/meetups'
import { siteConfig } from './site.config'

export type Locale = 'es' | 'en'
export const locales = ['es', 'en'] as const

export const homePath = (locale: Locale) => (locale === 'es' ? '/' : '/en/')

const intlLocale = { es: 'es-CO', en: 'en-US' } as const
export const formatNumber = (value: number, locale: Locale) => {
  // Spanish leaves four-digit numbers ungrouped by default. Group them, as Colombia writes them.
  return new Intl.NumberFormat(intlLocale[locale], { useGrouping: 'always' }).format(value)
}

export const formatDay = (date: string, locale: Locale) =>
  new Intl.DateTimeFormat(intlLocale[locale], { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    new Date(`${date}T00:00:00Z`)
  )

const members = (locale: Locale) => formatNumber(siteConfig.members.count, locale)

/** Meetups that were not about React. The identifier links each one to its place among the featured talks. */
const topics = [
  { id: '248580279', es: 'RxJS', en: 'RxJS' },
  { id: '255072739', es: 'Chart.js', en: 'Chart.js' },
  { id: '263258795', es: 'Algoritmos', en: 'Algorithms' },
  { id: '266222484', es: 'CSS mantenible', en: 'Maintainable CSS' },
  { id: '300364960', es: 'Decisiones técnicas', en: 'Technical decisions' },
  { id: '302886185', es: 'Web Components', en: 'Web Components' },
  { id: '311748062', es: 'Agentes de IA', en: 'AI agents' }
] as const

export const topicsFor = (locale: Locale) =>
  topics.map(topic => ({
    id: topic.id,
    label: topic[locale],
    year: meetups.find(meetup => meetup.id === topic.id)?.date.slice(0, 4)
  }))

export const copy = {
  es: {
    meta: {
      title: 'ReactJS Colombia | Se viene una comunidad nueva',
      description:
        'Encuentros gratuitos en Medellín desde 2017. ReactJS Colombia paró en 2026 y prepara para 2027 una comunidad nueva, sin atarse a un framework.',
      imageAlt: 'Puntos amarillos, azules y rojos que forman 2027 sobre «La próxima comunidad todavía no tiene nombre»'
    },
    skip: 'Saltar al contenido',
    nav: { label: 'Principal', menu: 'Menú', close: 'Cerrar menú', home: 'ReactJS Colombia, inicio' },
    sections: { why: 'Por qué', next: 'Lo que viene', talks: 'Charlas', people: 'Personas' },
    language: { label: 'English', lang: 'en' },
    newTab: '(se abre en otra pestaña)',
    hero: {
      title: 'La próxima comunidad todavía no tiene nombre.',
      lead: 'ReactJS Colombia hizo una pausa en 2026. Para 2027 estamos preparando algo nuevo: un lugar para quienes construyen software, uses el framework que uses.',
      meetup: 'Unirme en Meetup',
      instagram: 'Seguir en Instagram',
      note: `Cada punto es una de las ${members('es')} personas del grupo en Meetup.`
    },
    why: {
      title: 'El nombre nos quedó corto.',
      lead: 'Empezamos hablando de React. Con los años también hablamos de todo esto, hasta llegar a los agentes de IA en el backend.',
      close: 'Por eso la próxima comunidad no va a llevar un framework en el nombre.'
    },
    next: {
      title: 'Lo que ya sabemos, y lo que falta',
      items: [
        {
          term: 'Nombre',
          blank: true,
          detail: 'Sin decidir. Si se te ocurre uno, cuéntanos en Instagram.'
        },
        { term: 'Cuándo', detail: 'La idea es 2027. Todavía no hay fecha.' },
        { term: 'Temas', detail: 'Lo que ayude a construir mejor software, en cualquier lenguaje o framework.' },
        { term: 'Quiénes', detail: 'El equipo de ReactJS Colombia y quien quiera sumarse.' },
        { term: 'Cómo ayudar', detail: 'Escríbenos por Instagram si quieres dar una charla u organizar con nosotros.' }
      ]
    },
    talks: {
      title: 'Charlas destacadas',
      lead: 'Cada bandera lleva un punto por cada persona inscrita.',
      signups: 'inscritos',
      with: 'con',
      video: 'Ver el video',
      older: 'Charlas de',
      to: 'a',
      onMeetup: 'en Meetup'
    },
    people: {
      title: 'Gracias a toda esta gente',
      leads: 'Organizadores principales',
      photos: {
        'Andres Duque': 'Andres Duque, con gafas de sol, en un bosque',
        'Santiago Molina': 'Santiago Molina con su bebé en brazos'
      },
      about: {
        'Andres Duque': 'Trabaja en software e IA, y coorganiza encuentros de Python, Rust y Go.',
        'Santiago Molina': 'Lidera equipos de ingeniería y crea herramientas para desarrolladores, como Lumen.'
      },
      organizers: 'También organizaron',
      speakers: 'Dieron las charlas destacadas',
      supporters: 'Pusieron casa, comida o manos'
    },
    close: {
      title: '¿Nos vemos en 2027?',
      lead: 'Cuando haya nombre y fecha, lo contamos primero en Meetup e Instagram.'
    },
    footer: {
      label: 'Pie de página',
      made: 'Un sitio de',
      with: 'hecho con'
    },
    notFound: {
      title: 'Esta página no existe',
      lead: 'Puede que el enlace esté mal escrito o que ya no esté disponible.',
      home: 'Ir al inicio'
    }
  },
  en: {
    meta: {
      title: 'ReactJS Colombia | A new community is on the way',
      description:
        'Free meetups in Medellín since 2017. ReactJS Colombia paused in 2026 and is preparing a new community for 2027, tied to no single framework.',
      imageAlt: 'Yellow, blue and red dots forming 2027 above “The next community doesn’t have a name yet”'
    },
    skip: 'Skip to content',
    nav: { label: 'Main', menu: 'Menu', close: 'Close menu', home: 'ReactJS Colombia, home' },
    sections: { why: 'Why', next: 'What’s next', talks: 'Talks', people: 'People' },
    language: { label: 'Español', lang: 'es' },
    newTab: '(opens in a new tab)',
    hero: {
      title: 'The next community doesn’t have a name yet.',
      lead: 'ReactJS Colombia took a break in 2026. For 2027 we’re preparing something new: a place for people who build software, whatever framework they use.',
      meetup: 'Join on Meetup',
      instagram: 'Follow on Instagram',
      note: `Each dot is one of the ${members('en')} people in our Meetup group.`
    },
    why: {
      title: 'We outgrew the name.',
      lead: 'We started out talking about React. Over the years we also talked about all of this, right up to AI agents on the backend.',
      close: 'So the next community won’t have a framework in its name.'
    },
    next: {
      title: 'What we know, and what we don’t',
      items: [
        { term: 'Name', blank: true, detail: 'Undecided. If you think of one, tell us on Instagram.' },
        { term: 'When', detail: 'We’re aiming for 2027. There’s no date yet.' },
        { term: 'Topics', detail: 'Whatever helps people build better software, in any language or framework.' },
        { term: 'Who', detail: 'The ReactJS Colombia team, and anyone who wants to join in.' },
        { term: 'How to help', detail: 'Message us on Instagram if you’d like to give a talk or organize with us.' }
      ]
    },
    talks: {
      title: 'Featured talks',
      lead: 'Each flag has one dot for every person who signed up.',
      signups: 'signed up',
      with: 'with',
      video: 'Watch the video',
      older: 'Talks from',
      to: 'to',
      onMeetup: 'on Meetup'
    },
    people: {
      title: 'Thanks to all these people',
      leads: 'Main organizers',
      photos: {
        'Andres Duque': 'Andres Duque, wearing sunglasses, in a forest',
        'Santiago Molina': 'Santiago Molina holding his baby son'
      },
      about: {
        'Andres Duque': 'Works in software and AI, and co-organizes Python, Rust and Go meetups.',
        'Santiago Molina': 'Leads engineering teams and builds developer tools such as Lumen.'
      },
      organizers: 'Also organized',
      speakers: 'Gave the featured talks',
      supporters: 'Lent a room, food or a hand'
    },
    close: {
      title: 'See you in 2027?',
      lead: 'Once there’s a name and a date, Meetup and Instagram will hear first.'
    },
    footer: {
      label: 'Footer',
      made: 'A site by',
      with: 'made with'
    },
    notFound: {
      title: 'This page doesn’t exist',
      lead: 'The link may be mistyped, or the page may be gone.',
      home: 'Go to the home page'
    }
  }
} as const satisfies Record<Locale, unknown>
