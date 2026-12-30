/*
  FAQs for pages whose Sanity schema has no FAQ field (event pages), keyed by
  slug. If the page ever gets questions in Sanity (seoFaq), those win.
  Answers only state what the site already offers. Flight facts checked on
  2026-12-26: update them if routes change (Buenos Aires ends 2027-03-29).
*/
import type { Locale } from "./blog/types"

export type PageFaq = {
  title: string
  description: string
  questions: { question: string; answer: string }[]
  cta: { label: string; href: string }
}

export const pageFaqs: Record<string, Record<Locale, PageFaq>> = {
  "corporate-groups": {
    en: {
      title: "Incentive trips and corporate retreats: your questions",
      description:
        "Millan Experiences plans incentive trips, executive retreats and team building in Cartagena, Colombia. One dedicated coordinator handles accommodation, transport, meals and activities, and a bilingual team is with your group on site.",
      questions: [
        {
          question: "What does Millan Experiences organise for companies in Cartagena?",
          answer:
            "Incentive trips, executive retreats and team building. We coordinate flights, hotels, ground transport, meals and activities through one dedicated contact, so your team does not have to deal with several suppliers.",
        },
        {
          question: "What is the difference between an incentive trip, a retreat and team building?",
          answer:
            "An incentive trip rewards people who reached a goal, so most of the agenda is enjoyment. An executive retreat gives a leadership team private space to think and decide. Team building uses shared activities, such as an island day, a cooking class or sailing, to strengthen a group. One program can combine the three.",
        },
        {
          question: "Where can a corporate group stay?",
          answer:
            "In private villas, in a block of hotel rooms or in a venue booked entirely for your company. The best option depends on the group size, the dates and how much privacy you need.",
        },
        {
          question: "What activities can the program include?",
          answer:
            "A day at the Rosario Islands by yacht or catamaran, private tours, cooking classes and group dinners with a private chef. You can add a photographer, spa and wellness, live music or a DJ, branded experiences and private aviation transfers.",
        },
        {
          question: "How much does a corporate trip to Cartagena cost?",
          answer:
            "There is no single price, because every program is tailor-made. The main factors are the number of guests, the dates, the type of accommodation and the private experiences you choose. If you share a budget per person, we design the proposal around it.",
        },
        {
          question: "Which cities have direct flights to Cartagena for a group?",
          answer:
            "In the United States, Houston, Washington, Miami, Atlanta, Fort Lauderdale and New York. From Buenos Aires there is a seasonal route from January 1 to March 29, 2027. Schedules change, so confirm them with the airline before fixing dates.",
        },
        {
          question: "What do you need to prepare a proposal?",
          answer:
            "The approximate number of guests, one or two possible date ranges, the city your group travels from and the goal of the trip. A budget per person helps us send a realistic program from the start.",
        },
      ],
      cta: { label: "Read the incentive travel guide", href: "/blog/incentive-travel-cartagena-guide" },
    },
    es: {
      title: "Viajes de incentivo y retiros corporativos: tus preguntas",
      description:
        "Millan Experiences organiza viajes de incentivo, retiros ejecutivos y team building en Cartagena, Colombia. Un solo coordinador se encarga del alojamiento, el transporte, las comidas y las actividades, y un equipo bilingüe acompaña al grupo en sitio.",
      questions: [
        {
          question: "¿Qué organiza Millan Experiences para empresas en Cartagena?",
          answer:
            "Viajes de incentivo, retiros ejecutivos y team building. Coordinamos vuelos, hoteles, transporte terrestre, comidas y actividades con un solo contacto, para que tu equipo no tenga que tratar con varios proveedores.",
        },
        {
          question: "¿Cuál es la diferencia entre un viaje de incentivo, un retiro y un team building?",
          answer:
            "Un viaje de incentivo premia a quienes cumplieron una meta, así que la mayor parte de la agenda es para disfrutar. Un retiro ejecutivo le da a la dirección un espacio privado para pensar y decidir. El team building une al grupo con actividades compartidas, como un día de isla, una clase de cocina o una salida a navegar. Un mismo programa puede combinar los tres.",
        },
        {
          question: "¿Dónde se puede alojar un grupo de empresa?",
          answer:
            "En villas privadas, en un bloque de habitaciones de hotel o en un lugar reservado por completo para tu empresa. La mejor opción depende del tamaño del grupo, las fechas y la privacidad que necesiten.",
        },
        {
          question: "¿Qué actividades puede incluir el programa?",
          answer:
            "Un día en las Islas del Rosario en yate o catamarán, tours privados, clases de cocina y cenas grupales con chef privado. Se puede sumar fotógrafo, spa y bienestar, música en vivo o DJ, experiencias con la marca de la empresa y traslados en aviación privada.",
        },
        {
          question: "¿Cuánto cuesta un viaje corporativo a Cartagena?",
          answer:
            "No hay un precio único, porque cada programa se hace a la medida. Lo que más influye es el número de personas, las fechas, el tipo de alojamiento y las experiencias privadas que elijas. Si nos das un presupuesto por persona, diseñamos la propuesta a partir de él.",
        },
        {
          question: "¿Desde qué ciudades hay vuelos directos a Cartagena para un grupo?",
          answer:
            "En Estados Unidos, desde Houston, Washington, Miami, Atlanta, Fort Lauderdale y Nueva York. Desde Buenos Aires hay una ruta de temporada del 1 de enero al 29 de marzo de 2027. Los horarios cambian, así que confírmalos con la aerolínea antes de fijar fechas.",
        },
        {
          question: "¿Qué necesitan para preparar una propuesta?",
          answer:
            "El número aproximado de personas, uno o dos rangos de fechas posibles, la ciudad desde donde viaja el grupo y el objetivo del viaje. Un presupuesto por persona nos ayuda a enviar un programa realista desde el principio.",
        },
      ],
      cta: { label: "Leer la guía de viajes de incentivo", href: "/blog/incentive-travel-cartagena-guide" },
    },
  },
}
