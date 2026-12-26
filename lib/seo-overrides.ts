/*
  Search titles and descriptions tuned to the queries people actually use
  (Google Search Console), keyed by path. They take precedence over the SEO
  fields in Sanity; delete an entry to go back to the Sanity text.
  Only <title>, description and social previews change, not the visible page.
*/
import type { Locale } from "./blog/types"

type SeoText = { title: string; description: string }

export const seoOverrides: Record<string, Record<Locale, SeoText>> = {
  "/services/private-chef": {
    en: {
      title: "Private Chef in Cartagena, Colombia: Villas & Yachts",
      description:
        "Hire a private chef in Cartagena for your villa, island or yacht. Custom menus, fresh local seafood, table service and full cleanup included.",
    },
    es: {
      title: "Chef privado en Cartagena para villas, islas y yates",
      description:
        "Contrata un chef privado en Cartagena para tu villa, isla o yate. Menú a tu medida, ingredientes frescos, servicio a la mesa y limpieza incluidos.",
    },
  },
  "/corporate-groups": {
    en: {
      title: "Incentive Trips & Corporate Retreats in Cartagena, Colombia",
      description:
        "Incentive trips, executive retreats and team building in Cartagena. Hotels, villas, yachts, dinners and transport, run by one bilingual team on site.",
    },
    es: {
      title: "Viajes de incentivo y retiros corporativos en Cartagena",
      description:
        "Viajes de incentivo, retiros ejecutivos y team building en Cartagena. Hoteles, villas, yates, cenas y transporte con un solo equipo bilingüe en sitio.",
    },
  },
  "/weddings": {
    en: {
      title: "Destination Weddings in Cartagena, Colombia: Planning & Venues",
      description:
        "Plan your destination wedding in Cartagena, Colombia: venues, guest stays, boat days, dinners and every detail handled by one local bilingual team.",
    },
    es: {
      title: "Bodas en Cartagena de Indias: lugares y organización",
      description:
        "Organizamos tu boda en Cartagena de Indias: lugares, hospedaje para invitados, cenas, paseos en bote y cada detalle con un solo equipo local.",
    },
  },
  "/bachelor-bachelorette-parties": {
    en: {
      title: "Cartagena Bachelor & Bachelorette Party Planning",
      description:
        "Custom bachelor and bachelorette parties in Cartagena, Colombia: private villa, boat day, chef dinners and nightlife, planned around your group.",
    },
    es: {
      title: "Despedidas de soltero y soltera en Cartagena a tu medida",
      description:
        "Despedidas de soltero y soltera en Cartagena: villa privada, día en bote, cena con chef y vida nocturna, todo planeado a la medida de tu grupo.",
    },
  },
  "/private-islands": {
    en: {
      title: "Private Islands in Cartagena & the Rosario Islands",
      description:
        "Rent a private island near Cartagena, Colombia. Hand-picked islands in the Rosario Islands, with boat transfers and private chef arranged for you.",
    },
    es: {
      title: "Islas privadas en Cartagena e Islas del Rosario",
      description:
        "Alquila una isla privada cerca de Cartagena. Islas seleccionadas en las Islas del Rosario, con traslado en bote y chef privado coordinados para ti.",
    },
  },
  "/luxury-villas": {
    en: {
      title: "Luxury Villa Rentals in Cartagena, Colombia",
      description:
        "Private luxury villas in Cartagena's Walled City and Getsemaní, with daily staff and a concierge on call. Add a private chef, boat days and transfers.",
    },
    es: {
      title: "Villas y casas de lujo en alquiler en Cartagena",
      description:
        "Villas y casas de lujo en la Ciudad Amurallada y Getsemaní, con personal diario y concierge disponible. Suma chef privado, días en bote y traslados.",
    },
  },
  "/speedboats": {
    en: {
      title: "Private Boat Rental in Cartagena: Speedboats with Crew",
      description:
        "Rent a private speedboat with crew in Cartagena for the Rosario Islands, Barú or Cholón. Compare boats by size and capacity and request your quote.",
    },
    es: {
      title: "Alquiler de lanchas en Cartagena con tripulación",
      description:
        "Alquila una lancha privada con tripulación en Cartagena para ir a Islas del Rosario, Barú o Cholón. Compara tamaño y capacidad y pide tu cotización.",
    },
  },
  "/yachts-catamarans": {
    en: {
      title: "Yacht & Catamaran Charter in Cartagena, Colombia",
      description:
        "Charter a private yacht or catamaran with crew in Cartagena. Days at the Rosario Islands, sunset sails and celebrations, planned around your group.",
    },
    es: {
      title: "Alquiler de yates y catamaranes en Cartagena",
      description:
        "Alquila un yate o catamarán privado con tripulación en Cartagena. Días en Islas del Rosario, atardeceres y celebraciones a la medida de tu grupo.",
    },
  },
  "/blog/best-time-to-visit-cartagena": {
    en: {
      title: "Cartagena, Colombia Weather by Month & Best Time to Visit",
      description:
        "Is February better than July? Rain, wind, sea and crowds in Cartagena, Colombia, month by month, plus the dates we recommend for island trips.",
    },
    es: {
      title: "Mejor época para viajar a Cartagena: clima mes a mes",
      description:
        "¿Cuándo llueve menos en Cartagena? Clima, brisa, mar y temporada alta mes a mes, y las fechas que recomendamos para ir a las islas.",
    },
  },
}
