import { siteConfig } from '../site.config'

/**
 * The meetups behind the featured talks, from the public event pages of the Meetup group on
 * December 24, 2026. `signups` is the number Meetup shows as attendees: people who registered,
 * not a count at the door.
 *
 * Two events of that group never took place and are left out: January 17, 2018 was cancelled,
 * and the CSS workshop of October 16, 2019 moved to November 6.
 */
interface Talk {
  title: string
  /** Language of the title, which stays as it was announced. */
  lang?: 'en'
  speakers?: readonly string[]
}

export interface Meetup {
  /** Identifier of the event on Meetup. */
  id: string
  date: string
  place: string
  signups: number
  talks: readonly Talk[]
  /** Community or company that hosted it with us. */
  partner?: string
  video?: string
}

const eafit = 'Universidad EAFIT'
const rutaN = 'Ruta N'
const globant = 'Globant'

export const meetups: readonly Meetup[] = [
  {
    id: '311748062',
    date: '2025-11-18',
    place: eafit,
    signups: 15,
    talks: [
      { title: 'Level Up: From CRUD APIs to AI Agents', lang: 'en', speakers: ['Andres Duque'] },
      {
        title: 'Root Cause Detection in UX Error Incidents',
        lang: 'en',
        speakers: ['Sergio Andres Manrique Murillo']
      }
    ]
  },
  {
    id: '307458705',
    date: '2025-04-29',
    place: eafit,
    signups: 48,
    talks: [
      { title: 'De construir puentes y finanzas a construir apps en React', speakers: ['Mauricio Arroyave'] },
      { title: '¡Del componente a la conversación!', speakers: ['Vanessa Aristizabal'] }
    ]
  },
  {
    id: '302886185',
    date: '2024-08-28',
    place: eafit,
    signups: 53,
    partner: 'MedellínJS',
    talks: [
      { title: 'React para desarrollar extensiones de navegador', speakers: ['Sebastian Gomez'] },
      { title: '¡Crea tu propia etiqueta HTML!', speakers: ['Christian Camilo Galeano'] }
    ]
  },
  {
    id: '301793225',
    date: '2024-06-26',
    place: eafit,
    signups: 54,
    partner: 'MedellínJS',
    talks: [
      { title: 'Tu dev del futuro te habla', speakers: ['Alexandra Triviño'] },
      { title: 'Automatización de procesos en el frontend con React', speakers: ['Santiago Molina'] }
    ]
  },
  {
    id: '300364960',
    date: '2024-04-23',
    place: eafit,
    signups: 103,
    talks: [
      { title: 'Un enfoque práctico para tomar decisiones técnicas', speakers: ['Jhon Buendia'] },
      { title: 'Cómo crear proyectos altamente escalables', speakers: ['Johnatan Botero Sanchez'] }
    ]
  },
  {
    id: '299385656',
    date: '2024-02-29',
    place: eafit,
    signups: 74,
    talks: [
      { title: 'Navegando por los mares cambiantes de Next.js', speakers: ['Sebastian Gomez'] },
      { title: 'Nueva arquitectura de React Native', speakers: ['Mauricio Arroyave'] }
    ]
  },
  {
    id: '298624910',
    date: '2024-01-24',
    place: eafit,
    signups: 148,
    video: 'https://www.youtube.com/watch?v=UtBZP93cOUs',
    talks: [
      { title: 'Despega en entrevistas técnicas', speakers: ['Santiago Molina'] },
      { title: 'Optimiza tu perfil profesional en GitHub', speakers: ['Yulimar Duque'] }
    ]
  },
  {
    id: '297531502',
    date: '2023-11-30',
    place: eafit,
    signups: 111,
    talks: [
      { title: 'Volviendo al pasado con Server Actions', speakers: ['Mauricio Arroyave'] },
      { title: 'Reactópolis: el universo multifacético de React', speakers: ['David Leal Peláez'] }
    ]
  },
  {
    id: '275857788',
    date: '2021-01-27',
    place: 'YouTube',
    signups: 151,
    video: 'https://www.youtube.com/watch?v=jQPZ8hKyeMk',
    talks: [
      { title: 'Aprende JavaScript creando tu propio React', speakers: ['Leonidas Esteban'] },
      { title: 'Manejo de estilos en server-side rendering con Next.js', speakers: ['Santiago Molina'] }
    ]
  },
  {
    id: '266222484',
    date: '2019-11-06',
    place: rutaN,
    signups: 39,
    partner: 'Medellín CSS',
    talks: [{ title: 'Taller: CSS mantenible y Clean Architecture', speakers: ['Jhon Buendia', 'Andrea Córdoba'] }]
  },
  {
    id: '264397229',
    date: '2019-09-04',
    place: rutaN,
    signups: 68,
    talks: [
      { title: 'React Hooks', lang: 'en', speakers: ['Santiago Molina'] },
      { title: 'Understanding the Problem Domain Model', lang: 'en', speakers: ['Jhon Buendia'] }
    ]
  },
  {
    id: '263258795',
    date: '2019-07-25',
    place: 'Ayurá Motor, Envigado',
    signups: 80,
    partner: 'Women Who Code Medellín',
    talks: [{ title: 'Sesión de algoritmia: HackerRank y Codility para entrevistas', speakers: ['Jorman Bustos'] }]
  },
  {
    id: '261884573',
    date: '2019-06-13',
    place: rutaN,
    signups: 137,
    talks: [
      { title: 'Cracking the JavaScript Code Interview', lang: 'en', speakers: ['Esteban Contreras'] },
      { title: 'Components State, Life Cycle & Events', lang: 'en', speakers: ['Linda Gutiérrez'] }
    ]
  },
  {
    id: '261553373',
    date: '2019-05-21',
    place: 'Seedspace',
    signups: 47,
    talks: [{ title: 'Hack Night: React Libraries', lang: 'en', speakers: ['Chirag Patel'] }]
  },
  {
    id: '259947335',
    date: '2019-03-26',
    place: rutaN,
    signups: 38,
    talks: [
      {
        title: 'The future of the state management in JavaScript & React',
        lang: 'en',
        speakers: ['Guillermo Rodas']
      },
      { title: 'Storybook: construye componentes de UI a prueba de balas', speakers: ['Santiago Molina'] }
    ]
  },
  {
    id: '255626564',
    date: '2018-10-24',
    place: 'WeWork',
    signups: 32,
    talks: [{ title: 'Aprende a realizar tests unitarios con React', speakers: ['Santiago Molina'] }]
  },
  {
    id: '255072739',
    date: '2018-09-28',
    place: 'Workia Astorga',
    signups: 11,
    partner: 'Medellín DataScience Fem',
    talks: [{ title: 'Workshop Fem: Data visualization with Chart.js', lang: 'en' }]
  },
  {
    id: '252814562',
    date: '2018-07-19',
    place: 'Seedspace',
    signups: 52,
    talks: [{ title: '<React.AdvancedDiscussion />', lang: 'en' }]
  },
  {
    id: '250889939',
    date: '2018-05-24',
    place: rutaN,
    signups: 87,
    talks: [
      { title: 'Introducción a React Router', speakers: ['Robin Hurtado'] },
      { title: 'Aplicaciones nativas para iOS y Android con React Native' }
    ]
  },
  {
    id: '248580279',
    date: '2018-03-22',
    place: rutaN,
    signups: 138,
    partner: 'Talos Digital',
    talks: [{ title: 'RxJS es la evolución de las promesas' }]
  },
  {
    id: '247501282',
    date: '2018-02-24',
    place: globant,
    signups: 87,
    talks: [{ title: 'Taller de React desde 0' }, { title: 'React Native in real', lang: 'en' }]
  },
  {
    id: '247501237',
    date: '2018-02-23',
    place: globant,
    signups: 60,
    talks: [{ title: 'Integrando ReactJS, Redux e Immutable', speakers: ['Yeison Arango'] }]
  },
  {
    id: '247501256',
    date: '2018-02-22',
    place: globant,
    signups: 43,
    talks: [{ title: 'State management: no solo de Redux vive el hombre', speakers: ['Joaquin Trujillo'] }]
  },
  {
    id: '247501126',
    date: '2018-02-21',
    place: globant,
    signups: 51,
    talks: [{ title: 'React Native con Expo', speakers: ['Mauricio Arroyave'] }]
  },
  {
    id: '247160023',
    date: '2018-02-20',
    place: globant,
    signups: 89,
    talks: [
      { title: 'React without ES6 and JSX', lang: 'en', speakers: ['Luisa Vaca'] },
      { title: 'Netflix’s Redux-Observable', lang: 'en', speakers: ['Pedro León Rueda'] }
    ]
  },
  {
    id: '240665894',
    date: '2017-07-06',
    place: 'Medellín',
    signups: 102,
    talks: [{ title: 'De cero a React', speakers: ['Jeison Higuita'] }]
  }
]

/** The two main organizers and their own websites. */
export const leadOrganizers = [
  { name: 'Andres Duque', url: 'https://www.aduquehd.com/' },
  { name: 'Santiago Molina', url: siteConfig.links.santiago }
] as const

/** Everyone else the event pages name as a host. */
export const organizers = [
  'Linda Gutiérrez',
  'Nelson Martinez',
  'Yulimar Duque',
  'Jhon Buendia',
  'Yurley Sanchez',
  'Esteban Contreras',
  'Carolina Londoño',
  'Paula Andrea Alzate Muñoz',
  'Angelica Castrillon'
] as const

/** Communities, venues and sponsors thanked in the event descriptions. */
export const supporters = [
  'Universidad EAFIT',
  'Ruta N',
  'JetBridge',
  'Globant',
  'Toptal',
  'MedellínJS',
  'Medellín CSS',
  'Women Who Code Medellín',
  'Medellín DataScience Fem',
  'Talos Digital',
  'Seedspace',
  'WeWork',
  'Kiwi Campus'
] as const

export const speakers = [...new Set(meetups.flatMap(meetup => meetup.talks.flatMap(talk => talk.speakers ?? [])))].sort(
  (a, b) => a.localeCompare(b, 'es')
)

export const meetupUrl = (id: string) => `https://www.meetup.com/react-js-medellin/events/${id}/`

/** Meetups grouped by year, newest first. */
export const meetupsByYear = () => {
  const years = new Map<number, Meetup[]>()
  for (const meetup of meetups) {
    const year = Number(meetup.date.slice(0, 4))
    years.set(year, [...(years.get(year) ?? []), meetup])
  }
  return [...years].map(([year, items]) => ({ year, items }))
}
