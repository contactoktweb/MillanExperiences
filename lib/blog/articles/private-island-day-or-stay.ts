import type { SeedPost } from "../types"

// Park fee and insurance checked on 2027-01-01. Island sizes: /private-islands.
export const privateIslandDayOrStay: SeedPost = {
  slug: "private-island-cartagena-day-or-overnight",
  // Millan Experiences photo (crop of isla-mambo.webp)
  image: "/millan/blog-isla-mambo.webp",
  publishedAt: "2027-01-01",
  updatedAt: "2027-01-01",
  keywords: [
    "private island Cartagena",
    "private island rental Cartagena",
    "private island day trip Cartagena",
    "isla privada Cartagena",
    "pasadía isla privada Cartagena",
    "alquiler de isla privada Islas del Rosario",
  ],
  related: [
    { href: "/private-islands", label: { en: "Private Islands", es: "Islas Privadas" } },
    { href: "/speedboats", label: { en: "Speedboats", es: "Lanchas" } },
    { href: "/services/private-chef", label: { en: "Private Chef", es: "Chef Privado" } },
  ],
  content: {
    en: {
      title: "Private Island in Cartagena: Day Trip or Overnight?",
      metaTitle: "Private Island in Cartagena: Day Trip or Overnight?",
      description:
        "A day on a private island or a few nights? How the two plans compare, which one suits your group and what to ask before you book in the Rosario Islands.",
      metaDescription:
        "Renting a private island near Cartagena: compare a day trip with an overnight stay, see island sizes for 14 to 20 guests and what to ask before you book.",
      category: "Private Islands",
      imageAlt: "Terracotta island house with a thatched roof and an open-air bar facing the sea at Isla Mambo",
      takeaways: [
        "Choose a day trip if you have three or four nights in Cartagena, or if the city is the main reason for your visit.",
        "Stay overnight if you have five nights or more, or if the group wants time together without a schedule. Two nights is a good minimum.",
        "The islands we work with sleep between 14 and 20 guests, in 5 to 7 bedrooms.",
        "The price depends on the island, the date, the number of guests, the boat and the food. Ask for one quote that includes all five.",
        "The crossing takes about 45 minutes to an hour by speedboat, and the sea is usually calmer in the morning.",
      ],
      body: [
        {
          type: "p",
          text: "You can enjoy a private island near Cartagena in two ways: go for the day and return to the city before sunset, or stay and have the island to yourselves at night. Both are good plans. The right one depends on how many nights you have, who is travelling and what you are celebrating.",
        },
        { type: "h2", id: "compare", text: "Day trip or overnight: the main differences" },
        {
          type: "ul",
          items: [
            "**Time on the island:** a day trip gives you roughly five to six hours between crossings. Two nights give you one full day with no boats to catch, plus two evenings.",
            "**The best moment:** on a day trip it is a long lunch by the water. On a stay it is the sunset, dinner outside and the sea early in the morning.",
            "**Luggage:** a beach bag for the day; a small suitcase for a stay. You can leave the rest at your hotel or villa in the city.",
            "**What you organise:** boat and lunch for the day; boat, all the meals, drinks and room distribution for a stay.",
            "**If the weather changes:** a day trip can be moved to another day if your dates allow it. With a stay, it is the crossing time that may have to change.",
          ],
        },
        { type: "h2", id: "day-trip", text: "When a day trip is the better choice" },
        {
          type: "ul",
          items: [
            "You have a short trip and do not want to change accommodation.",
            "Part of the group prefers the restaurants and the [nightlife](/blog/best-rooftops-bars-clubs-cartagena) of the city.",
            "You want to see more than one place: snorkelling, a swim stop and lunch on the island.",
            "You are travelling with someone who sleeps better close to city services.",
          ],
        },
        { type: "h3", text: "What the day looks like" },
        {
          type: "ol",
          items: [
            "**8:00 to 9:00 a.m.** Leave the marina on a private [speedboat](/speedboats).",
            "**Around 10:00 a.m.** Arrive, swim and settle in.",
            "**1:00 p.m.** Lunch, with a [private chef](/blog/private-chef-cartagena-guide) if you like.",
            "**3:00 to 3:30 p.m.** Head back in good light. The captain sets the final time according to the sea.",
          ],
        },
        { type: "h2", id: "overnight", text: "When it is worth staying the night" },
        {
          type: "ul",
          items: [
            "**Birthdays and family reunions:** everyone under one roof and one long table.",
            "**Bachelor and bachelorette groups:** privacy, music and a pool, without moving twelve people around the city. Our [group guide](/blog/cartagena-bachelor-bachelorette-party-guide) has more ideas.",
            "**Small weddings:** guests can arrive the day before and nobody has to cross the sea at night.",
            "**Company retreats:** a morning session, an afternoon at sea and no distractions. See our [incentive travel guide](/blog/incentive-travel-cartagena-guide).",
          ],
        },
        {
          type: "p",
          text: "With a single night you spend much of the time arriving and leaving. We suggest two: the full day in the middle is the one you came for.",
        },
        { type: "h2", id: "sizes", text: "How many people fit on a private island?" },
        {
          type: "p",
          text: "These are the islands on our [private islands page](/private-islands), all in the Rosario Islands:",
        },
        {
          type: "ul",
          items: [
            "**Isla Tamba:** up to 20 guests, 7 bedrooms.",
            "**Isla Coco:** up to 18 guests, 7 bedrooms.",
            "**Isla Boni:** up to 17 guests, 6 bedrooms.",
            "**Isla Del Mar:** up to 16 guests, 7 bedrooms.",
            "[Isla Mambo](/private-islands/isla-mambo): up to 14 guests, 7 bedrooms.",
            "**Isla Amores:** up to 14 guests, 5 bedrooms.",
          ],
        },
        {
          type: "p",
          text: "Those numbers are for sleeping. If you want to invite more people for the day, ask first, because each island has its own limit. For couples and groups of four or six, a [private villa](/luxury-villas) in the city with one day on the islands often makes more sense.",
        },
        { type: "h2", id: "price", text: "What the price depends on" },
        {
          type: "p",
          text: "There is no single rate for a private island. Five things move it: the island, the date, the number of guests, the boat and the food and drinks. Christmas, New Year and Easter week are the most requested dates and may have a minimum number of nights.",
        },
        {
          type: "p",
          text: "Two small costs are often forgotten. The islands are inside a national park, and the entrance fee for 2027 is [14,500 Colombian pesos per person](https://www.minuto30.com/suben-los-precios-para-visitar-los-parques-naturales-tarifas-2027/2466852/). The park also [requires accident insurance](https://www.eluniversal.com.co/cartagena/2026/06/16/playa-blanca-exige-seguro-obligatorio-parques-nacionales-verifica-cumplimiento/) from visitors at Playa Blanca, so check whether it applies to your route.",
        },
        { type: "h2", id: "questions", text: "Eight questions to ask before you book" },
        {
          type: "ol",
          items: [
            "Is the whole island ours, or are there other guests?",
            "Is the boat included, both ways and for how many people?",
            "Who cooks, and are groceries and drinks part of the price?",
            "What staff stay on the island?",
            "How are electricity, air conditioning and Wi-Fi at night?",
            "Until what time can we play music?",
            "What happens if the port authority closes the sea because of the weather?",
            "What are the deposit and cancellation terms?",
          ],
        },
        {
          type: "tip",
          title: "Our advice",
          text: "Do not put the island on the last day of your trip. Leave at least one night in the city before your flight, in case the wind delays the crossing.",
        },
        {
          type: "p",
          text: "For beaches, snorkelling and the best season, read our [Rosario Islands guide](/blog/rosario-islands-private-island-guide).",
        },
      ],
      faqs: [
        {
          question: "Can you rent a private island in Cartagena for one day?",
          answer:
            "Yes. Some islands can be booked for the day, with a private boat from Cartagena and lunch on the island. Availability depends on the island and the date, so ask in advance.",
        },
        {
          question: "How much does it cost to rent a private island in Cartagena?",
          answer:
            "It depends on the island, the date, the number of guests, the boat and the food. Ask for a quote that includes all five so you can compare options fairly.",
        },
        {
          question: "How many nights should we stay on a private island?",
          answer:
            "Two nights is a good minimum: you get one full day without crossings. Three work well for celebrations and company retreats.",
        },
        {
          question: "How do you get to a private island from Cartagena?",
          answer:
            "By private boat from a marina in the city. A speedboat takes about 45 minutes to an hour to the Rosario Islands, depending on the sea.",
        },
        {
          question: "How many people can sleep on a private island?",
          answer:
            "The islands we work with sleep between 14 and 20 guests, in 5 to 7 bedrooms. Day visitors may be possible with prior approval.",
        },
      ],
      cta: {
        title: "Tell us your dates and we will find the island.",
        text: "Share the number of guests and whether you prefer a day or a stay. We will send the islands that fit, with the boat and the food included in one proposal.",
        label: "Find my island",
        href: "/contact",
      },
    },
    es: {
      title: "Isla privada en Cartagena: ¿pasadía o estadía?",
      metaTitle: "Isla privada en Cartagena: ¿pasadía o estadía?",
      description:
        "¿Un día en una isla privada o varias noches? Comparamos los dos planes, cuál le sirve a tu grupo y qué preguntar antes de reservar en las Islas del Rosario.",
      metaDescription:
        "Alquiler de isla privada en Cartagena: compara pasadía y estadía, islas para 14 a 20 huéspedes y qué preguntar antes de reservar en las Islas del Rosario.",
      category: "Islas privadas",
      imageAlt: "Casa color terracota con techo de palma y bar al aire libre frente al mar en Isla Mambo",
      takeaways: [
        "Elige pasadía si tienes tres o cuatro noches en Cartagena o si la ciudad es el motivo principal del viaje.",
        "Quédate a dormir si tienes cinco noches o más, o si el grupo quiere estar junto y sin horarios. Dos noches es un buen mínimo.",
        "Las islas con las que trabajamos alojan entre 14 y 20 huéspedes, en 5 a 7 habitaciones.",
        "El precio depende de la isla, la fecha, el número de personas, el bote y la comida. Pide una sola cotización que incluya las cinco cosas.",
        "El trayecto en lancha toma entre 45 minutos y una hora, y el mar suele estar más tranquilo en la mañana.",
      ],
      body: [
        {
          type: "p",
          text: "Una isla privada cerca de Cartagena se puede disfrutar de dos formas: ir por el día y volver a la ciudad antes del atardecer, o quedarse y tener la isla para ustedes en la noche. Los dos planes son buenos. El indicado depende de cuántas noches tienes, quiénes viajan y qué celebran.",
        },
        { type: "h2", id: "comparacion", text: "Pasadía o estadía: las diferencias" },
        {
          type: "ul",
          items: [
            "**Tiempo en la isla:** en un pasadía son unas cinco o seis horas entre los dos trayectos. Con dos noches tienes un día completo sin pensar en botes y dos atardeceres.",
            "**El mejor momento:** en el pasadía, un almuerzo largo junto al agua. En la estadía, el atardecer, la cena al aire libre y el mar temprano en la mañana.",
            "**Equipaje:** un bolso de playa para el día; una maleta pequeña para la estadía. Lo demás se puede quedar en tu hotel o villa en la ciudad.",
            "**Lo que se organiza:** bote y almuerzo para el día; bote, todas las comidas, bebidas y reparto de habitaciones para la estadía.",
            "**Si cambia el clima:** el pasadía se puede mover a otro día si tus fechas lo permiten. En la estadía, lo que puede cambiar es la hora del trayecto.",
          ],
        },
        { type: "h2", id: "pasadia", text: "Cuándo conviene el pasadía" },
        {
          type: "ul",
          items: [
            "El viaje es corto y no quieres cambiar de alojamiento.",
            "Parte del grupo prefiere los restaurantes y la [vida nocturna](/blog/best-rooftops-bars-clubs-cartagena) de la ciudad.",
            "Quieren conocer más de un lugar: snorkel, una parada para nadar y almuerzo en la isla.",
            "Viajas con alguien que duerme más tranquilo cerca de los servicios de la ciudad.",
          ],
        },
        { type: "h3", text: "Cómo es el día" },
        {
          type: "ol",
          items: [
            "**8:00 a 9:00 a. m.** Salida de la marina en [lancha privada](/speedboats).",
            "**Hacia las 10:00 a. m.** Llegada, baño de mar y a instalarse.",
            "**1:00 p. m.** Almuerzo, con [chef privado](/blog/private-chef-cartagena-guide) si lo prefieren.",
            "**3:00 a 3:30 p. m.** Regreso con buena luz. El capitán define la hora final según el mar.",
          ],
        },
        { type: "h2", id: "estadia", text: "Cuándo vale la pena quedarse a dormir" },
        {
          type: "ul",
          items: [
            "**Cumpleaños y reuniones familiares:** todos bajo el mismo techo y en una sola mesa.",
            "**Despedidas de soltero y soltera:** privacidad, música y piscina, sin mover a doce personas por la ciudad. En nuestra [guía de despedidas](/blog/cartagena-bachelor-bachelorette-party-guide) hay más ideas.",
            "**Bodas pequeñas:** los invitados pueden llegar el día anterior y nadie tiene que cruzar el mar de noche.",
            "**Retiros de empresa:** una sesión en la mañana, mar en la tarde y ninguna distracción. Mira la [guía de viajes de incentivo](/blog/incentive-travel-cartagena-guide).",
          ],
        },
        {
          type: "p",
          text: "Con una sola noche, buena parte del tiempo se va en llegar y salir. Recomendamos dos: el día completo del medio es el que hace valer el viaje.",
        },
        { type: "h2", id: "capacidad", text: "¿Cuántas personas caben en una isla privada?" },
        {
          type: "p",
          text: "Estas son las islas de nuestra [página de islas privadas](/private-islands), todas en las Islas del Rosario:",
        },
        {
          type: "ul",
          items: [
            "**Isla Tamba:** hasta 20 huéspedes, 7 habitaciones.",
            "**Isla Coco:** hasta 18 huéspedes, 7 habitaciones.",
            "**Isla Boni:** hasta 17 huéspedes, 6 habitaciones.",
            "**Isla Del Mar:** hasta 16 huéspedes, 7 habitaciones.",
            "[Isla Mambo](/private-islands/isla-mambo): hasta 14 huéspedes, 7 habitaciones.",
            "**Isla Amores:** hasta 14 huéspedes, 5 habitaciones.",
          ],
        },
        {
          type: "p",
          text: "Esas cifras son para dormir. Si quieres invitar a más personas por el día, pregunta antes, porque cada isla tiene su límite. Para parejas y grupos de cuatro o seis suele tener más sentido una [villa privada](/luxury-villas) en la ciudad con un día de islas.",
        },
        { type: "h2", id: "precio", text: "De qué depende el precio" },
        {
          type: "p",
          text: "No hay una tarifa única para una isla privada. La mueven cinco cosas: la isla, la fecha, el número de personas, el bote y la comida con las bebidas. Navidad, Año Nuevo y Semana Santa son las fechas más pedidas y pueden tener un mínimo de noches.",
        },
        {
          type: "p",
          text: "Hay dos costos pequeños que se suelen olvidar. Las islas están dentro de un parque nacional, y la entrada para 2027 cuesta [14.500 pesos colombianos por persona](https://www.minuto30.com/suben-los-precios-para-visitar-los-parques-naturales-tarifas-2027/2466852/). Además, el parque [exige un seguro de accidentes](https://www.eluniversal.com.co/cartagena/2026/06/16/playa-blanca-exige-seguro-obligatorio-parques-nacionales-verifica-cumplimiento/) a quienes visitan Playa Blanca: confirma si aplica a tu recorrido.",
        },
        { type: "h2", id: "preguntas", text: "Ocho preguntas antes de reservar" },
        {
          type: "ol",
          items: [
            "¿La isla es solo para nosotros o hay otros huéspedes?",
            "¿El bote está incluido, ida y vuelta, y para cuántas personas?",
            "¿Quién cocina? ¿El mercado y las bebidas están en el precio?",
            "¿Qué personal se queda en la isla?",
            "¿Cómo funcionan la luz, el aire acondicionado y el wifi en la noche?",
            "¿Hasta qué hora se puede poner música?",
            "¿Qué pasa si la Capitanía de Puerto cierra el mar por el clima?",
            "¿Cuáles son las condiciones de anticipo y cancelación?",
          ],
        },
        {
          type: "tip",
          title: "Nuestro consejo",
          text: "No dejes la isla para el último día del viaje. Pasa al menos una noche en la ciudad antes del vuelo, por si el viento retrasa el regreso.",
        },
        {
          type: "p",
          text: "Para playas, snorkel y la mejor temporada, lee nuestra [guía de las Islas del Rosario](/blog/rosario-islands-private-island-guide).",
        },
      ],
      faqs: [
        {
          question: "¿Se puede alquilar una isla privada en Cartagena por un día?",
          answer:
            "Sí. Algunas islas se pueden reservar por el día, con bote privado desde Cartagena y almuerzo en la isla. Depende de la isla y de la fecha, así que conviene preguntar con anticipación.",
        },
        {
          question: "¿Cuánto cuesta alquilar una isla privada en Cartagena?",
          answer:
            "Depende de la isla, la fecha, el número de personas, el bote y la comida. Pide una cotización que incluya las cinco cosas para comparar bien.",
        },
        {
          question: "¿Cuántas noches conviene quedarse en una isla privada?",
          answer:
            "Dos noches es un buen mínimo, porque dejan un día completo sin trayectos. Tres funcionan bien para celebraciones y retiros de empresa.",
        },
        {
          question: "¿Cómo se llega a una isla privada desde Cartagena?",
          answer:
            "En bote privado desde una marina de la ciudad. En lancha se tarda entre 45 minutos y una hora hasta las Islas del Rosario, según el mar.",
        },
        {
          question: "¿Cuántas personas pueden dormir en una isla privada?",
          answer:
            "Las islas con las que trabajamos alojan entre 14 y 20 huéspedes, en 5 a 7 habitaciones. Los visitantes de día se pueden consultar con anticipación.",
        },
      ],
      cta: {
        title: "Dinos las fechas y encontramos la isla.",
        text: "Cuéntanos cuántas personas son y si prefieren un día o una estadía. Te enviamos las islas que encajan, con el bote y la comida en una sola propuesta.",
        label: "Buscar mi isla",
        href: "/contact",
      },
    },
  },
}
