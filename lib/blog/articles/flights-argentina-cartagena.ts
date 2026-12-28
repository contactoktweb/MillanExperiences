import type { SeedPost } from "../types"

// Flight facts checked on 2026-12-26 (Aerolíneas Argentinas newsroom).
export const flightsArgentinaCartagena: SeedPost = {
  slug: "direct-flights-buenos-aires-cartagena",
  image: "/millan/blog-catamaran-bay.webp",
  publishedAt: "2026-12-26",
  updatedAt: "2026-12-28",
  keywords: [
    "vuelos directos a Cartagena desde Buenos Aires",
    "Aerolíneas Argentinas Cartagena de Indias",
    "vuelos a Cartagena de Indias desde Buenos Aires",
    "viajar a Cartagena desde Argentina",
    "direct flights Buenos Aires to Cartagena",
  ],
  related: [
    { href: "/private-islands", label: { en: "Private Islands", es: "Islas Privadas" } },
    { href: "/luxury-villas", label: { en: "Private Villas", es: "Villas Privadas" } },
    { href: "/speedboats", label: { en: "Speedboats", es: "Lanchas" } },
  ],
  content: {
    en: {
      title: "Direct Flights from Buenos Aires to Cartagena: Summer 2027",
      metaTitle: "Direct Flights from Buenos Aires to Cartagena in 2027",
      description:
        "Aerolíneas Argentinas flies nonstop from Aeroparque to Cartagena, Colombia, from January 1 to March 29, 2027. Here are the days, the times and how to plan a week on the Caribbean.",
      metaDescription:
        "Aerolíneas Argentinas flies nonstop from Buenos Aires (AEP) to Cartagena from January 1 to March 29, 2027. Days, times and a one-week plan.",
      category: "Travel Planning",
      imageAlt: "Catamaran anchored in calm turquoise water off a green coastline",
      takeaways: [
        "Aerolíneas Argentinas operates nonstop flights between Buenos Aires Aeroparque (AEP) and Cartagena (CTG) from January 1 to March 29, 2027.",
        "There are five flights a week: Monday, Thursday, Friday, Saturday and Sunday.",
        "The flight takes about seven hours, and Cartagena is two hours behind Buenos Aires.",
        "The season matches Cartagena's dry months: plenty of sun, little rain and a stronger breeze at sea.",
        "Argentine citizens do not need a visa for a short tourist stay; the free Check-Mig form is required.",
      ],
      body: [
        {
          type: "p",
          text: "For the 2027 summer, travellers from Buenos Aires can reach the Colombian Caribbean without a connection. [Aerolíneas Argentinas is flying nonstop from Aeroparque to Cartagena](https://www.news.somosaero.ar/novedades/aerolineas-argentinas-suma-rutas-a-cartagena-curazao-y-cabo-frio/) as a seasonal route, so it pays to choose dates early.",
        },
        { type: "h2", id: "schedule", text: "Days and times" },
        {
          type: "p",
          text: "The route runs **from January 1 to March 29, 2027, on Monday, Thursday, Friday, Saturday and Sunday**. These are the published local times:",
        },
        {
          type: "ul",
          items: [
            "**Buenos Aires (AEP) to Cartagena (CTG), AR1362:** departs 12:45, arrives 17:55.",
            "**Cartagena (CTG) to Buenos Aires (AEP), AR1363:** departs 20:15, arrives 05:20 the next day.",
          ],
        },
        {
          type: "p",
          text: "You land in time for dinner in the Walled City, and the evening return leaves you a full last day.",
        },
        {
          type: "tip",
          title: "Before you book",
          text: "We checked this information on December 26, 2026. Confirm days and times with the airline before you reserve accommodation or boats.",
        },
        { type: "h2", id: "weather", text: "What is Cartagena like from January to March?" },
        {
          type: "p",
          text: "It is the dry season: sunny days, highs of around 31°C and very little rain. The trade winds are also at their strongest, so the sea can be choppy, especially after midday. Leave early for the islands. Our [month-by-month weather guide](/blog/best-time-to-visit-cartagena) has the details.",
        },
        { type: "h2", id: "one-week", text: "A one-week plan" },
        {
          type: "ol",
          items: [
            "**Day 1:** arrival, private transfer and a relaxed dinner near your villa.",
            "**Days 2 and 3:** the Walled City, Getsemaní and San Felipe Castle, with time for the pool.",
            "**Day 4:** the Rosario Islands on a private [speedboat](/speedboats) or yacht.",
            "**Days 5 and 6:** two nights on a [private island](/private-islands), or a slower stay by the beach.",
            "**Day 7:** back to the city, lunch without a clock and the evening flight home.",
          ],
        },
        {
          type: "p",
          text: "For the full version, with money, plugs and festivals, see our [seven-day itinerary from Argentina](/blog/cartagena-itinerary-from-argentina).",
        },
        { type: "h2", id: "where-to-stay", text: "Where to stay" },
        {
          type: "p",
          text: "Couples usually enjoy a boutique hotel in the Walled City. For two families or a group of friends, a [private villa](/luxury-villas) keeps everybody together, with a pool, daily staff and the option of a chef. If you are undecided, compare the areas in our [neighbourhood guide](/blog/where-to-stay-in-cartagena-neighborhoods).",
        },
        { type: "h2", id: "documents", text: "Documents" },
        {
          type: "p",
          text: "Argentine citizens [can visit Colombia as tourists without a visa](https://colombia.travel/es/informacion-practica/visa-y-embajadas), usually for up to 90 days. You can enter with a valid physical DNI or a passport; the digital DNI is not accepted. You must also complete [Check-Mig](https://apps.migracioncolombia.gov.co/pre-registro/en), the free online form from Colombia's migration authority, within the 72 hours before each flight.",
        },
      ],
      faqs: [
        {
          question: "Are there direct flights from Buenos Aires to Cartagena, Colombia?",
          answer:
            "Yes. Aerolíneas Argentinas flies nonstop from Aeroparque (AEP) to Cartagena (CTG) from January 1 to March 29, 2027, on Monday, Thursday, Friday, Saturday and Sunday.",
        },
        {
          question: "How long is the flight from Buenos Aires to Cartagena?",
          answer: "About seven hours nonstop. Cartagena is two hours behind Buenos Aires.",
        },
        {
          question: "Do Argentines need a visa for Colombia?",
          answer:
            "No, not for a short tourist stay, which is usually authorised for up to 90 days. The free Check-Mig form must be completed before entering and leaving.",
        },
        {
          question: "How many days should I spend in Cartagena?",
          answer:
            "From Buenos Aires we suggest six or seven nights, divided between the city and the islands.",
        },
      ],
      cta: {
        title: "Your Caribbean week, already planned.",
        text: "Tell us your flight dates and who is travelling. We will arrange the villa or island, the boats and every transfer.",
        label: "Plan my trip",
        href: "/contact",
      },
    },
    es: {
      title: "Vuelos directos de Buenos Aires a Cartagena: verano 2027",
      metaTitle: "Vuelos directos a Cartagena desde Buenos Aires 2027",
      description:
        "Aerolíneas Argentinas vuela sin escalas de Aeroparque a Cartagena de Indias del 1 de enero al 29 de marzo de 2027. Días, horarios y cómo planear una semana en el Caribe colombiano.",
      metaDescription:
        "Aerolíneas Argentinas vuela directo de Buenos Aires (AEP) a Cartagena de Indias del 1 de enero al 29 de marzo de 2027. Días, horarios y plan.",
      category: "Planificación de viaje",
      imageAlt: "Catamarán anclado en agua turquesa y tranquila frente a una costa verde",
      takeaways: [
        "Aerolíneas Argentinas opera vuelos sin escalas entre Aeroparque (AEP) y Cartagena de Indias (CTG) del 1 de enero al 29 de marzo de 2027.",
        "Son cinco vuelos por semana: lunes, jueves, viernes, sábados y domingos.",
        "El vuelo dura unas siete horas, y en Cartagena son dos horas menos que en Buenos Aires.",
        "La temporada coincide con los meses secos de Cartagena: mucho sol, poca lluvia y más brisa en el mar.",
        "Los argentinos no necesitan visa para una estadía corta de turismo; sí deben llenar el formulario Check-Mig, que es gratuito.",
      ],
      body: [
        {
          type: "p",
          text: "En el verano de 2027 se puede llegar al Caribe colombiano desde Buenos Aires sin hacer escala. [Aerolíneas Argentinas vuela directo de Aeroparque a Cartagena de Indias](https://www.news.somosaero.ar/novedades/aerolineas-argentinas-suma-rutas-a-cartagena-curazao-y-cabo-frio/) como ruta de temporada, así que conviene definir las fechas con tiempo.",
        },
        { type: "h2", id: "dias-y-horarios", text: "Días y horarios" },
        {
          type: "p",
          text: "La ruta opera **del 1 de enero al 29 de marzo de 2027, los lunes, jueves, viernes, sábados y domingos**. Estos son los horarios publicados, en hora local:",
        },
        {
          type: "ul",
          items: [
            "**Buenos Aires (AEP) a Cartagena (CTG), AR1362:** sale 12:45 y llega 17:55.",
            "**Cartagena (CTG) a Buenos Aires (AEP), AR1363:** sale 20:15 y llega 05:20 del día siguiente.",
          ],
        },
        {
          type: "p",
          text: "Aterrizas a tiempo para cenar en la Ciudad Amurallada, y como el regreso es de noche, el último día se aprovecha completo.",
        },
        {
          type: "tip",
          title: "Antes de reservar",
          text: "Revisamos esta información el 26 de diciembre de 2026. Confirma días y horarios con la aerolínea antes de reservar alojamiento o botes.",
        },
        { type: "h2", id: "clima", text: "¿Cómo es Cartagena de enero a marzo?" },
        {
          type: "p",
          text: "Es la temporada seca: días de sol, máximas cercanas a 31 °C y muy poca lluvia. También es cuando los vientos alisios soplan más fuerte, y el mar puede estar movido, sobre todo después del mediodía. Para ir a las islas, sal temprano. En nuestra [guía del clima mes a mes](/blog/best-time-to-visit-cartagena) están los detalles.",
        },
        { type: "h2", id: "una-semana", text: "Plan para una semana" },
        {
          type: "ol",
          items: [
            "**Día 1:** llegada, traslado privado y cena tranquila cerca de la villa.",
            "**Días 2 y 3:** la Ciudad Amurallada, Getsemaní y el Castillo de San Felipe, con tiempo para la piscina.",
            "**Día 4:** Islas del Rosario en [lancha privada](/speedboats) o yate.",
            "**Días 5 y 6:** dos noches en una [isla privada](/private-islands), o una estadía más pausada frente al mar.",
            "**Día 7:** regreso a la ciudad, almuerzo sin reloj y vuelo en la noche.",
          ],
        },
        {
          type: "p",
          text: "La versión completa, con dinero, enchufes y festivales, está en nuestro [itinerario de 7 días desde Argentina](/blog/cartagena-itinerary-from-argentina).",
        },
        { type: "h2", id: "donde-alojarse", text: "Dónde alojarse" },
        {
          type: "p",
          text: "A las parejas les suele gustar un hotel boutique en la Ciudad Amurallada. Para dos familias o un grupo de amigos, una [villa privada](/luxury-villas) mantiene a todos juntos, con piscina, personal diario y la opción de sumar un chef. Si no te decides, compara las zonas en nuestra [guía de barrios](/blog/where-to-stay-in-cartagena-neighborhoods).",
        },
        { type: "h2", id: "documentos", text: "Documentos" },
        {
          type: "p",
          text: "Los argentinos [pueden entrar a Colombia como turistas sin visa](https://colombia.travel/es/informacion-practica/visa-y-embajadas), por lo general hasta por 90 días. Puedes entrar con DNI físico vigente o con pasaporte; el DNI digital no sirve. También hay que llenar el [Check-Mig](https://apps.migracioncolombia.gov.co/pre-registro), el formulario gratuito de Migración Colombia, dentro de las 72 horas anteriores a cada vuelo.",
        },
      ],
      faqs: [
        {
          question: "¿Hay vuelos directos a Cartagena desde Buenos Aires?",
          answer:
            "Sí. Aerolíneas Argentinas vuela sin escalas de Aeroparque (AEP) a Cartagena de Indias (CTG) del 1 de enero al 29 de marzo de 2027, los lunes, jueves, viernes, sábados y domingos.",
        },
        {
          question: "¿Cuánto dura el vuelo de Buenos Aires a Cartagena?",
          answer: "Unas siete horas sin escalas. En Cartagena son dos horas menos que en Buenos Aires.",
        },
        {
          question: "¿Los argentinos necesitan visa para Colombia?",
          answer:
            "No para una estadía corta de turismo, que suele autorizarse hasta por 90 días. Sí deben llenar el formulario Check-Mig, gratuito, antes de entrar y de salir.",
        },
        {
          question: "¿Cuántos días conviene quedarse en Cartagena?",
          answer: "Desde Buenos Aires sugerimos seis o siete noches, repartidas entre la ciudad y las islas.",
        },
      ],
      cta: {
        title: "Tu semana en el Caribe, ya planeada.",
        text: "Cuéntanos las fechas de tu vuelo y quiénes viajan. Nos encargamos de la villa o la isla, los botes y todos los traslados.",
        label: "Planear mi viaje",
        href: "/contact",
      },
    },
  },
}
