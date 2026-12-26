import type { SeedPost } from "../types"

export const privateChefGuide: SeedPost = {
  slug: "private-chef-cartagena-guide",
  // Photo by @ninjason: https://unsplash.com/photos/-eKZLpj7U0E
  image: "https://images.unsplash.com/photo-1572715376701-98568319fd0b?w=2400",
  publishedAt: "2026-12-26",
  updatedAt: "2026-12-26",
  keywords: [
    "private chef Cartagena",
    "private chef Cartagena Colombia",
    "villa with private chef Cartagena",
    "chef privado Cartagena",
    "private dinner Cartagena",
    "yacht chef Cartagena",
  ],
  related: [
    { href: "/services/private-chef", label: { en: "Private Chef", es: "Chef Privado" } },
    { href: "/luxury-villas", label: { en: "Private Villas", es: "Villas Privadas" } },
    { href: "/private-islands", label: { en: "Private Islands", es: "Islas Privadas" } },
  ],
  content: {
    en: {
      title: "Hiring a Private Chef in Cartagena: A Practical Guide",
      metaTitle: "How to Hire a Private Chef in Cartagena: Menus & Tips",
      description:
        "What a private chef service in Cartagena includes, which menus work best at a villa, on an island or aboard a yacht, what shapes the price and the details to confirm before you book.",
      metaDescription:
        "What a private chef in Cartagena includes, menu ideas with Caribbean dishes, what shapes the price and the questions to ask before you book.",
      category: "Food & Nightlife",
      imageAlt: "Chef finishing a plated dish by hand",
      takeaways: [
        "A private chef in Cartagena can cook at your villa, on a private island, aboard a yacht or at any venue with a suitable kitchen setup.",
        "With Millan Experiences, the service covers the custom menu, fresh ingredients, table setup, service staff and full kitchen cleanup.",
        "The price depends on the number of guests, the menu, the number of meals and the location, so it is quoted for each group.",
        "Share allergies and dietary needs from the start: vegan, gluten-free, halal and kosher menus can all be arranged with notice.",
        "For Christmas, New Year and Easter week, reserve the chef at the same time as the villa.",
      ],
      body: [
        {
          type: "p",
          text: "Some of the best meals in Cartagena never appear on a restaurant list. They happen on a rooftop in the Walled City, around a long table with the people you travelled with, while somebody else takes care of the shopping, the cooking and the dishes. This guide explains how hiring a [private chef in Cartagena](/services/private-chef) works, what to eat and what to settle before you confirm.",
        },
        { type: "h2", id: "what-is-included", text: "What does a private chef service include?" },
        {
          type: "p",
          text: "It varies between providers, so always ask for it in writing. When we arrange a chef for our guests, the service includes:",
        },
        {
          type: "ul",
          items: [
            "**A menu designed for your group**, agreed before the day.",
            "**Fresh, locally sourced ingredients**, bought by the chef.",
            "**Table setup and presentation**, not just the cooking.",
            "**Service staff** for the meal.",
            "**Full kitchen cleanup** once dinner is over.",
          ],
        },
        {
          type: "p",
          text: "Wine and cocktail pairing can be added, as can a chef for several days or catering for a larger event.",
        },
        { type: "h2", id: "how-it-works", text: "How it works, step by step" },
        {
          type: "ol",
          items: [
            "**Tell us the basics:** dates, number of guests, where you are staying and the occasion.",
            "**Share the details that matter:** allergies, diets, children's tastes and dishes you would love to try.",
            "**Receive a menu and a quote**, then adjust it until it feels right.",
            "**Enjoy the day:** the chef arrives with everything ready, cooks, serves with the team and leaves the kitchen clean.",
          ],
        },
        { type: "h2", id: "what-to-eat", text: "What to eat: menu ideas from the Colombian Caribbean" },
        {
          type: "p",
          text: "Chefs can prepare Italian, Mediterranean, Asian or a classic barbecue. Still, we suggest keeping at least one meal for local cooking. These are dishes to ask about:",
        },
        {
          type: "ul",
          items: [
            "**Posta negra cartagenera:** beef slow-cooked in a dark, slightly sweet sauce, the city's signature main course.",
            "**Arroz con coco:** coconut rice, the natural partner for almost any fish.",
            "**Fried whole fish with patacones:** a beach classic, served with crisp green plantain.",
            "**Cazuela de mariscos:** a rich seafood stew made with coconut milk.",
            "**Arepa de huevo and carimañolas:** fried corn and cassava bites that work beautifully as a starter or a late breakfast.",
            "**Ceviche with tropical fruit:** light, fresh and ideal for a hot afternoon.",
          ],
        },
        { type: "h2", id: "where", text: "Villa, island or yacht: what changes" },
        { type: "h3", text: "At a private villa" },
        {
          type: "p",
          text: "This is the simplest setting. The kitchen is equipped, the table is a few steps away and nobody has to organise transport for the group. It works for a welcome dinner, for daily breakfasts or for the whole stay. A chef is not included by default in a [villa rental](/blog/cartagena-villa-rental-faq), so add it when you book.",
        },
        { type: "h3", text: "On a private island" },
        {
          type: "p",
          text: "On a [private island](/private-islands) in the Rosario Islands, planning matters more, because ingredients travel by boat. Close the menu early and mention any special drinks or products in advance: there is no supermarket around the corner.",
        },
        { type: "h3", text: "Aboard a yacht" },
        {
          type: "p",
          text: "Space and movement set the rules at sea. Ceviches, grilled seafood, salads and fruit work better than elaborate plated courses. If you are choosing a boat with lunch on board in mind, our [yacht charter guide](/blog/cartagena-yacht-charter-guide) explains the differences between a speedboat, a yacht and a catamaran.",
        },
        { type: "h2", id: "price", text: "What shapes the price of a private chef in Cartagena?" },
        {
          type: "p",
          text: "There is no single rate, because a family breakfast and a tasting menu for twenty are different jobs. The main factors are:",
        },
        {
          type: "ul",
          items: [
            "**Number of guests**, which also decides how much service staff is needed.",
            "**The menu:** lobster, imported beef or wine pairing raise the cost of ingredients.",
            "**Number of meals:** one dinner, or breakfast and dinner every day.",
            "**Location:** islands and boats involve extra transport and time.",
            "**The date:** holidays have the highest demand.",
          ],
        },
        {
          type: "tip",
          title: "Insider tip",
          text: "When you compare quotes, check whether each one includes ingredients, service staff and cleanup. A lower figure that leaves them out can end up costing more.",
        },
        { type: "h2", id: "questions-to-ask", text: "Questions to ask before you book" },
        {
          type: "ul",
          items: [
            "Are ingredients included, or are they charged separately?",
            "How many people will serve, and for how many hours?",
            "How are serious allergies handled in the kitchen?",
            "Is the kitchen at the villa or on the boat suitable for this menu?",
            "What happens if the number of guests changes?",
          ],
        },
        { type: "h2", id: "chef-or-restaurant", text: "Private chef or restaurant?" },
        {
          type: "p",
          text: "Do both. Cartagena has a restaurant scene worth exploring, and we keep a list of [our favourite tables](/blog/best-restaurants-cartagena). Save the chef for the first night, when everybody is tired from the flight, for the evening after a boat day, and for the celebration itself: a birthday, a proposal or a [bachelorette dinner](/blog/cartagena-bachelor-bachelorette-party-guide) feels different when the place is yours.",
        },
      ],
      faqs: [
        {
          question: "How much does a private chef cost in Cartagena?",
          answer:
            "It depends on the number of guests, the menu, the number of meals and the location. Millan Experiences prepares a quote for each group, with the menu and everything included stated before you confirm.",
        },
        {
          question: "Are groceries and cleanup included?",
          answer:
            "With Millan Experiences, yes: the service includes fresh ingredients, table setup, service staff and full kitchen cleanup. Other providers may charge for these separately, so ask before booking.",
        },
        {
          question: "Can a private chef cook on a yacht or a private island?",
          answer:
            "Yes. Chefs can cook at a villa, on an island, on a boat or at any private venue with a suitable kitchen setup. For islands and boats, the menu should be closed earlier because all ingredients are brought from the city.",
        },
        {
          question: "Can the chef prepare vegan, gluten-free, halal or kosher menus?",
          answer:
            "Yes. Menus can be adapted to vegan, gluten-free, halal, kosher and other requirements. Share them, along with any allergies, when you request the quote.",
        },
        {
          question: "Can I hire a chef for my whole stay?",
          answer:
            "Yes. You can book a single dinner, a few selected meals or a chef for several days, including breakfasts at the villa.",
        },
      ],
      cta: {
        title: "Your table is waiting.",
        text: "Tell us your dates, the size of your group and what you love to eat. We will propose the chef and the menu.",
        label: "Plan your menu",
        href: "/contact",
      },
    },
    es: {
      title: "Chef privado en Cartagena: guía para contratarlo",
      metaTitle: "Cómo contratar un chef privado en Cartagena: menús y tips",
      description:
        "Qué incluye un servicio de chef privado en Cartagena, qué menús funcionan mejor en una villa, una isla o un yate, de qué depende el precio y qué confirmar antes de reservar.",
      metaDescription:
        "Qué incluye un chef privado en Cartagena, ideas de menú con cocina del Caribe, de qué depende el precio y qué preguntar antes de reservar.",
      category: "Gastronomía y vida nocturna",
      imageAlt: "Chef dando el toque final a un plato",
      takeaways: [
        "Un chef privado en Cartagena puede cocinar en tu villa, en una isla privada, a bordo de un yate o en cualquier lugar con una cocina adecuada.",
        "Con Millan Experiences, el servicio cubre el menú a tu medida, los ingredientes frescos, el montaje de la mesa, el personal de servicio y la limpieza de la cocina.",
        "El precio depende del número de personas, el menú, la cantidad de comidas y el lugar, por eso se cotiza para cada grupo.",
        "Cuenta desde el inicio las alergias y dietas: con aviso previo se preparan menús veganos, sin gluten, halal y kosher.",
        "Para Navidad, Año Nuevo y Semana Santa, reserva el chef al mismo tiempo que la villa.",
      ],
      body: [
        {
          type: "p",
          text: "Algunas de las mejores comidas de Cartagena no salen en ninguna lista de restaurantes. Pasan en una terraza de la Ciudad Amurallada, en una mesa larga con la gente con la que viajaste, mientras alguien más se encarga del mercado, la cocina y los platos. En esta guía te contamos cómo funciona contratar un [chef privado en Cartagena](/services/private-chef), qué comer y qué dejar claro antes de confirmar.",
        },
        { type: "h2", id: "que-incluye", text: "¿Qué incluye un servicio de chef privado?" },
        {
          type: "p",
          text: "Cambia según el proveedor, así que pídelo siempre por escrito. Cuando coordinamos un chef para nuestros huéspedes, el servicio incluye:",
        },
        {
          type: "ul",
          items: [
            "**Un menú pensado para tu grupo**, acordado antes del día.",
            "**Ingredientes frescos y locales**, que compra el chef.",
            "**Montaje de la mesa y presentación**, además de la cocina.",
            "**Personal de servicio** durante la comida.",
            "**Limpieza completa de la cocina** al terminar.",
          ],
        },
        {
          type: "p",
          text: "También puedes sumar maridaje de vinos y cócteles, un chef para varios días o catering para un evento más grande.",
        },
        { type: "h2", id: "como-funciona", text: "Cómo funciona, paso a paso" },
        {
          type: "ol",
          items: [
            "**Cuéntanos lo básico:** fechas, número de personas, dónde se hospedan y qué celebran.",
            "**Comparte los detalles importantes:** alergias, dietas, gustos de los niños y platos que quieras probar.",
            "**Recibe un menú y una cotización**, y ajústalos hasta que queden a tu gusto.",
            "**Disfruta el día:** el chef llega con todo listo, cocina, sirve con el equipo y deja la cocina limpia.",
          ],
        },
        { type: "h2", id: "que-comer", text: "Qué comer: ideas de menú del Caribe colombiano" },
        {
          type: "p",
          text: "Los chefs preparan cocina italiana, mediterránea, asiática o un buen asado. Aun así, te sugerimos dejar al menos una comida para la cocina local. Pregunta por estos platos:",
        },
        {
          type: "ul",
          items: [
            "**Posta negra cartagenera:** carne cocinada a fuego lento en una salsa oscura y ligeramente dulce, el plato insignia de la ciudad.",
            "**Arroz con coco:** el compañero natural de casi cualquier pescado.",
            "**Pescado frito con patacones:** un clásico de playa.",
            "**Cazuela de mariscos:** cremosa, con leche de coco.",
            "**Arepa de huevo y carimañolas:** perfectas como entrada o para un desayuno tardío.",
            "**Ceviche con fruta tropical:** ligero, fresco e ideal para una tarde de calor.",
          ],
        },
        { type: "h2", id: "donde", text: "Villa, isla o yate: qué cambia" },
        { type: "h3", text: "En una villa privada" },
        {
          type: "p",
          text: "Es el escenario más sencillo. La cocina está equipada, la mesa queda a unos pasos y nadie tiene que organizar transporte para el grupo. Funciona para una cena de bienvenida, para los desayunos o para toda la estadía. El chef no viene incluido por defecto en el [alquiler de la villa](/blog/cartagena-villa-rental-faq), así que súmalo al reservar.",
        },
        { type: "h3", text: "En una isla privada" },
        {
          type: "p",
          text: "En una [isla privada](/private-islands) de las Islas del Rosario la planeación pesa más, porque los ingredientes viajan en bote. Cierra el menú con tiempo y avisa si quieres bebidas o productos especiales: allá no hay un supermercado a la vuelta.",
        },
        { type: "h3", text: "A bordo de un yate" },
        {
          type: "p",
          text: "En el mar mandan el espacio y el movimiento. Los ceviches, los mariscos a la parrilla, las ensaladas y la fruta funcionan mejor que los platos muy elaborados. Si estás eligiendo embarcación pensando en almorzar a bordo, nuestra [guía de alquiler de yates](/blog/cartagena-yacht-charter-guide) explica las diferencias entre lancha, yate y catamarán.",
        },
        { type: "h2", id: "precio", text: "¿De qué depende el precio de un chef privado en Cartagena?" },
        {
          type: "p",
          text: "No hay una tarifa única, porque un desayuno familiar y un menú de degustación para veinte personas son trabajos distintos. Estos son los factores principales:",
        },
        {
          type: "ul",
          items: [
            "**Número de personas**, que también define cuánto personal de servicio se necesita.",
            "**El menú:** la langosta, las carnes importadas o el maridaje suben el costo de los ingredientes.",
            "**Cantidad de comidas:** una sola cena, o desayuno y cena todos los días.",
            "**El lugar:** las islas y los botes implican más transporte y tiempo.",
            "**La fecha:** los festivos tienen la mayor demanda.",
          ],
        },
        {
          type: "tip",
          title: "Consejo de experto",
          text: "Al comparar cotizaciones, revisa si cada una incluye ingredientes, personal de servicio y limpieza. Un valor más bajo que los deja por fuera puede terminar costando más.",
        },
        { type: "h2", id: "que-preguntar", text: "Qué preguntar antes de reservar" },
        {
          type: "ul",
          items: [
            "¿Los ingredientes están incluidos o se cobran aparte?",
            "¿Cuántas personas atienden la mesa y por cuántas horas?",
            "¿Cómo manejan en la cocina las alergias graves?",
            "¿La cocina de la villa o del bote sirve para este menú?",
            "¿Qué pasa si cambia el número de invitados?",
          ],
        },
        { type: "h2", id: "chef-o-restaurante", text: "¿Chef privado o restaurante?" },
        {
          type: "p",
          text: "Los dos. Cartagena tiene una escena gastronómica que vale la pena recorrer, y tenemos una lista con [nuestras mesas favoritas](/blog/best-restaurants-cartagena). Deja el chef para la primera noche, cuando todos llegan cansados del vuelo, para después de un día en bote y para la celebración: un cumpleaños, una pedida de mano o una [cena de despedida](/blog/cartagena-bachelor-bachelorette-party-guide) se sienten distintos cuando el lugar es solo tuyo.",
        },
      ],
      faqs: [
        {
          question: "¿Cuánto cuesta un chef privado en Cartagena?",
          answer:
            "Depende del número de personas, el menú, la cantidad de comidas y el lugar. Millan Experiences prepara una cotización para cada grupo, con el menú y todo lo que incluye antes de confirmar.",
        },
        {
          question: "¿El mercado y la limpieza están incluidos?",
          answer:
            "Con Millan Experiences, sí: el servicio incluye ingredientes frescos, montaje de la mesa, personal de servicio y limpieza completa de la cocina. Otros proveedores pueden cobrarlos aparte, así que pregunta antes de reservar.",
        },
        {
          question: "¿El chef puede cocinar en un yate o en una isla privada?",
          answer:
            "Sí. Puede cocinar en una villa, una isla, un bote o cualquier lugar privado con una cocina adecuada. Para islas y botes conviene cerrar el menú antes, porque todos los ingredientes se llevan desde la ciudad.",
        },
        {
          question: "¿Preparan menús veganos, sin gluten, halal o kosher?",
          answer:
            "Sí. Los menús se adaptan a dietas veganas, sin gluten, halal, kosher y otras necesidades. Cuéntanoslas, junto con las alergias, cuando pidas la cotización.",
        },
        {
          question: "¿Puedo contratar un chef para toda la estadía?",
          answer:
            "Sí. Puedes reservar una sola cena, algunas comidas o un chef para varios días, incluidos los desayunos en la villa.",
        },
      ],
      cta: {
        title: "Tu mesa te espera.",
        text: "Cuéntanos tus fechas, el tamaño de tu grupo y qué les gusta comer. Nosotros te proponemos el chef y el menú.",
        label: "Planear el menú",
        href: "/contact",
      },
    },
  },
}
