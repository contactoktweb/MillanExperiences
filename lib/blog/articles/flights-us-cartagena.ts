import type { SeedPost } from "../types"

// Flight facts checked on 2026-12-26 (United press release and launch coverage).
export const flightsUsCartagena: SeedPost = {
  slug: "direct-flights-houston-washington-cartagena",
  // Photo by @josefuentes: https://unsplash.com/photos/mCSGTRHYflE
  image: "https://images.unsplash.com/photo-1656130727374-e99edc2b8ba4?w=2400",
  publishedAt: "2026-12-26",
  updatedAt: "2026-12-26",
  keywords: [
    "direct flights from Houston to Cartagena",
    "nonstop flights Houston to Cartagena Colombia",
    "direct flights Washington DC to Cartagena",
    "United Airlines Cartagena",
    "Cartagena long weekend",
  ],
  related: [
    { href: "/luxury-villas", label: { en: "Private Villas", es: "Villas Privadas" } },
    { href: "/yachts-catamarans", label: { en: "Yachts & Catamarans", es: "Yates y Catamaranes" } },
    { href: "/services/concierge", label: { en: "Concierge", es: "Concierge" } },
  ],
  content: {
    en: {
      title: "Direct Flights from Houston and Washington, D.C. to Cartagena",
      metaTitle: "Direct Flights to Cartagena from Houston & Washington DC",
      description:
        "United now flies nonstop to Cartagena, Colombia, from Houston and Washington Dulles four days a week. Here are the days, the flight times and how to turn them into a long weekend.",
      metaDescription:
        "United flies nonstop to Cartagena from Houston (IAH) and Washington (IAD) four days a week. See the days, flight times and a long weekend plan.",
      category: "Travel Planning",
      imageAlt: "Colonial balconies and the cathedral tower in Cartagena, Colombia",
      takeaways: [
        "United Airlines has flown nonstop to Cartagena (CTG) from Houston Intercontinental (IAH) and Washington Dulles (IAD) since December 17, 2026.",
        "Each city has four flights a week, on Tuesday, Thursday, Saturday and Sunday, in both directions.",
        "The flight takes a little over four hours from Houston and just under five from Washington.",
        "Thursday to Sunday gives you three nights; Thursday to Tuesday gives you five.",
        "U.S. citizens do not need a visa for a short tourist stay, but everyone must complete the free Check-Mig form.",
      ],
      body: [
        {
          type: "p",
          text: "Until this winter, flying from Houston or Washington to Cartagena meant a connection. That changed on December 17, 2026, when [United launched nonstop service from both cities](https://www.nasdaq.com/press-release/united-announces-new-nonstop-flights-houston-and-washington-dc-cartagena-2026-06-29). You can now have breakfast at home and watch the sunset from the Walled City.",
        },
        { type: "h2", id: "schedule", text: "Which days do the direct flights operate?" },
        {
          type: "p",
          text: "Both routes fly **four times a week: Tuesday, Thursday, Saturday and Sunday**. United announced them as year-round services.",
        },
        {
          type: "ul",
          items: [
            "**Houston (IAH) to Cartagena (CTG):** leaves in the morning and lands in the early afternoon, after a little over four hours.",
            "**Washington Dulles (IAD) to Cartagena (CTG):** leaves early in the morning and lands around lunchtime, after just under five hours.",
            "**Return flights:** both depart Cartagena in the afternoon, so your last morning is still yours.",
          ],
        },
        {
          type: "tip",
          title: "Before you book",
          text: "We checked these details on December 26, 2026. Airlines adjust days and times through the year, so confirm your dates with United before you reserve a villa or a boat.",
        },
        { type: "h2", id: "connections", text: "Flying from another U.S. city" },
        {
          type: "p",
          text: "Houston and Washington are two of United's hubs, and the airline says the new flights connect Cartagena with more than 70 U.S. destinations. That makes one short connection realistic from much of the country. Cartagena also has nonstop service from Miami with American, Atlanta with Delta, Fort Lauderdale with JetBlue, and New York JFK.",
        },
        { type: "h2", id: "how-many-days", text: "How many days do you need?" },
        {
          type: "ul",
          items: [
            "**Three nights, Thursday to Sunday:** the Walled City, one day on the water and two good dinners.",
            "**Three nights, Saturday to Tuesday:** the same plan, with quieter islands on Monday.",
            "**Five nights, Thursday to Tuesday:** enough time to sleep on a [private island](/private-islands) as well as in the city.",
          ],
        },
        { type: "h2", id: "long-weekend", text: "A long weekend, Thursday to Sunday" },
        {
          type: "ol",
          items: [
            "**Thursday:** land in the early afternoon, private transfer to your villa and a first dinner cooked by a [private chef](/blog/private-chef-cartagena-guide), so nobody has to go out tired.",
            "**Friday:** a full day at the Rosario Islands by private boat. Our [yacht charter guide](/blog/cartagena-yacht-charter-guide) helps you choose between a speedboat, a yacht and a catamaran.",
            "**Saturday:** a walk through the Walled City and Getsemaní with a private guide, a slow afternoon by the pool and a table at one of [our favourite restaurants](/blog/best-restaurants-cartagena).",
            "**Sunday:** breakfast at the villa, last purchases and the afternoon flight home.",
          ],
        },
        { type: "h2", id: "arrival", text: "Documents and arrival" },
        {
          type: "p",
          text: "U.S. citizens can visit Colombia as tourists without a visa, and [stays are usually authorised for up to 90 days](https://colombia.travel/es/informacion-practica/visa-y-embajadas). Everyone also completes [Check-Mig](https://apps.migracioncolombia.gov.co/pre-registro/en), the online form from Colombia's migration authority. It is free, opens 72 hours before the flight and is needed again when you leave. Any website that asks you to pay for it is not the official one.",
        },
        {
          type: "p",
          text: "The airport is close to the Walled City, so a pre-arranged transfer gets you to your door quickly, traffic permitting.",
        },
        { type: "h2", id: "groups", text: "Travelling as a group" },
        {
          type: "p",
          text: "Direct flights matter most when many people travel together: fewer connections mean fewer delays and lost bags. They make Cartagena easier for [bachelor and bachelorette parties](/bachelor-bachelorette-parties), for [wedding guests](/weddings) and for [company incentive trips](/blog/incentive-travel-cartagena-guide). For a group, choose the flight day first and then the villa and the boats around it.",
        },
      ],
      faqs: [
        {
          question: "Are there direct flights from Houston to Cartagena, Colombia?",
          answer:
            "Yes. United Airlines flies nonstop from Houston Intercontinental (IAH) to Cartagena (CTG) on Tuesday, Thursday, Saturday and Sunday. The route started on December 17, 2026.",
        },
        {
          question: "Are there direct flights from Washington, D.C. to Cartagena?",
          answer:
            "Yes. United Airlines flies nonstop from Washington Dulles (IAD) on Tuesday, Thursday, Saturday and Sunday, also since December 17, 2026.",
        },
        {
          question: "How long is the flight to Cartagena?",
          answer: "A little over four hours from Houston and just under five hours from Washington Dulles.",
        },
        {
          question: "Do U.S. citizens need a visa for Cartagena?",
          answer:
            "Not for a short tourist stay, which is usually authorised for up to 90 days. You need a valid passport and the free Check-Mig form. Confirm the current rules before you travel.",
        },
        {
          question: "Is a weekend in Cartagena worth it from Houston or Washington?",
          answer:
            "Yes. With flights on Thursday and Sunday you get three nights, enough for the Walled City, a day at the Rosario Islands and two memorable dinners.",
        },
      ],
      cta: {
        title: "You choose the flight. We plan the rest.",
        text: "Send us your flight dates and the size of your group. We will propose the villa, the boat and the dinners, with the transfer waiting when you land.",
        label: "Plan my trip",
        href: "/contact",
      },
    },
    es: {
      title: "Vuelos directos a Cartagena desde Houston y Washington",
      metaTitle: "Vuelos directos a Cartagena desde Houston y Washington",
      description:
        "United ya vuela sin escalas a Cartagena desde Houston y Washington Dulles cuatro días por semana. Te contamos los días, la duración y cómo convertirlos en un fin de semana largo.",
      metaDescription:
        "United vuela sin escalas a Cartagena desde Houston (IAH) y Washington (IAD) cuatro días por semana. Días, duración y plan de fin de semana.",
      category: "Planificación de viaje",
      imageAlt: "Balcones coloniales y la torre de la catedral en Cartagena, Colombia",
      takeaways: [
        "United Airlines vuela sin escalas a Cartagena (CTG) desde Houston Intercontinental (IAH) y Washington Dulles (IAD) desde el 17 de diciembre de 2026.",
        "Cada ciudad tiene cuatro vuelos por semana, los martes, jueves, sábados y domingos, en ambos sentidos.",
        "El vuelo dura un poco más de cuatro horas desde Houston y casi cinco desde Washington.",
        "De jueves a domingo tienes tres noches; de jueves a martes, cinco.",
        "Los extranjeros y los colombianos deben llenar el formulario Check-Mig, que es gratuito.",
      ],
      body: [
        {
          type: "p",
          text: "Hasta hace poco, volar desde Houston o Washington a Cartagena implicaba una escala. Eso cambió el 17 de diciembre de 2026, cuando [United empezó a volar directo desde las dos ciudades](https://www.aviacionline.com/espanol/aviacion-comercial/latinoamerica-y-el-caribe/colombia/united-airlines-inauguro-sus-vuelos-a-cartagena-desde-houston-y-washington-d-c-_a6b24215d1aa56c5981d86d11). Ahora puedes desayunar en casa y ver el atardecer desde la Ciudad Amurallada.",
        },
        { type: "h2", id: "dias", text: "¿Qué días hay vuelos directos?" },
        {
          type: "p",
          text: "Las dos rutas operan **cuatro veces por semana: martes, jueves, sábados y domingos**. United las anunció como servicios para todo el año.",
        },
        {
          type: "ul",
          items: [
            "**Houston (IAH) a Cartagena (CTG):** sale en la mañana y llega temprano en la tarde, después de un poco más de cuatro horas.",
            "**Washington Dulles (IAD) a Cartagena (CTG):** sale temprano y llega cerca del mediodía, después de casi cinco horas.",
            "**Regreso:** los dos vuelos salen de Cartagena en la tarde, así que todavía aprovechas la última mañana.",
          ],
        },
        {
          type: "tip",
          title: "Antes de reservar",
          text: "Revisamos estos datos el 26 de diciembre de 2026. Las aerolíneas ajustan días y horarios durante el año, así que confirma tus fechas con United antes de reservar villa o bote.",
        },
        { type: "h2", id: "conexiones", text: "Si vienes de otra ciudad de Estados Unidos" },
        {
          type: "p",
          text: "Houston y Washington son dos centros de conexión de United, y la aerolínea dice que los nuevos vuelos enlazan a Cartagena con más de 70 destinos del país. Cartagena también tiene vuelos sin escalas desde Miami con American, Atlanta con Delta, Fort Lauderdale con JetBlue y Nueva York (JFK).",
        },
        { type: "h2", id: "cuantos-dias", text: "¿Cuántos días necesitas?" },
        {
          type: "ul",
          items: [
            "**Tres noches, de jueves a domingo:** la Ciudad Amurallada, un día en el mar y dos buenas cenas.",
            "**Tres noches, de sábado a martes:** el mismo plan, con las islas más tranquilas el lunes.",
            "**Cinco noches, de jueves a martes:** alcanza para dormir en una [isla privada](/private-islands) además de la ciudad.",
          ],
        },
        { type: "h2", id: "fin-de-semana", text: "Un fin de semana largo, de jueves a domingo" },
        {
          type: "ol",
          items: [
            "**Jueves:** llegada temprano en la tarde, traslado privado a la villa y primera cena con [chef privado](/blog/private-chef-cartagena-guide), para que nadie tenga que salir cansado.",
            "**Viernes:** día completo en las Islas del Rosario en bote privado. Nuestra [guía de alquiler de yates](/blog/cartagena-yacht-charter-guide) te ayuda a elegir entre lancha, yate y catamarán.",
            "**Sábado:** recorrido por la Ciudad Amurallada y Getsemaní con guía privado, tarde de piscina y mesa en uno de [nuestros restaurantes favoritos](/blog/best-restaurants-cartagena).",
            "**Domingo:** desayuno en la villa, últimas compras y vuelo de regreso en la tarde.",
          ],
        },
        { type: "h2", id: "llegada", text: "Documentos y llegada" },
        {
          type: "p",
          text: "Los ciudadanos estadounidenses pueden entrar a Colombia como turistas sin visa, y [la estadía suele autorizarse hasta por 90 días](https://colombia.travel/es/informacion-practica/visa-y-embajadas). Todos los viajeros llenan además el [Check-Mig](https://apps.migracioncolombia.gov.co/pre-registro), el formulario en línea de Migración Colombia. Es gratuito, se habilita 72 horas antes del vuelo y se vuelve a llenar para salir. Si una página te cobra por hacerlo, no es la oficial.",
        },
        {
          type: "p",
          text: "El aeropuerto queda cerca de la Ciudad Amurallada, así que con un traslado reservado llegas rápido, según el tráfico.",
        },
        { type: "h2", id: "grupos", text: "Si viajas en grupo" },
        {
          type: "p",
          text: "Un vuelo directo se nota más cuando viajan muchos: menos escalas son menos retrasos y maletas perdidas. Por eso Cartagena queda más fácil para [despedidas](/bachelor-bachelorette-parties), para los [invitados de una boda](/weddings) y para los [viajes de incentivo de una empresa](/blog/incentive-travel-cartagena-guide). Para un grupo, define primero el día del vuelo y después la villa y los botes.",
        },
      ],
      faqs: [
        {
          question: "¿Hay vuelos directos de Houston a Cartagena?",
          answer:
            "Sí. United Airlines vuela sin escalas desde Houston Intercontinental (IAH) a Cartagena (CTG) los martes, jueves, sábados y domingos. La ruta empezó el 17 de diciembre de 2026.",
        },
        {
          question: "¿Hay vuelos directos de Washington a Cartagena?",
          answer:
            "Sí. United Airlines vuela sin escalas desde Washington Dulles (IAD) los martes, jueves, sábados y domingos, también desde el 17 de diciembre de 2026.",
        },
        {
          question: "¿Cuánto dura el vuelo?",
          answer: "Un poco más de cuatro horas desde Houston y casi cinco horas desde Washington Dulles.",
        },
        {
          question: "¿Los estadounidenses necesitan visa para viajar a Cartagena?",
          answer:
            "No para una estadía corta de turismo, que suele autorizarse hasta por 90 días. Se necesita pasaporte vigente y el formulario Check-Mig, que es gratuito. Confirma las reglas vigentes antes de viajar.",
        },
        {
          question: "¿Vale la pena ir solo un fin de semana?",
          answer:
            "Sí. Con vuelos el jueves y el domingo tienes tres noches: alcanza para la Ciudad Amurallada, un día en las Islas del Rosario y dos cenas memorables.",
        },
      ],
      cta: {
        title: "Tú eliges el vuelo. Nosotros planeamos el resto.",
        text: "Envíanos las fechas de tu vuelo y el tamaño de tu grupo. Te proponemos la villa, el bote y las cenas, con el traslado esperándote al aterrizar.",
        label: "Planear mi viaje",
        href: "/contact",
      },
    },
  },
}
