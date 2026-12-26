/*
  Real photos that replace AI-generated blog covers, keyed by the cover they
  replace (Sanity asset id or /public path). Uploading a different cover in
  Sanity changes the key, so the new Sanity image wins automatically.

  Photos are the company's own (/public/millan) or served from Unsplash (free
  commercial use, no attribution required: https://unsplash.com/license).
*/
import type { BlogPost, Locale } from "./types"

type CoverPhoto = {
  replaces: string[]
  // Keep a single query parameter: sitemap.xml does not escape "&".
  image: string
  imageAlt: Record<Locale, string>
}

const coverPhotos: CoverPhoto[] = [
  {
    // Photo by @jaruales: https://unsplash.com/photos/XVWtfPzjNpI
    replaces: ["a8b17f5251c7c7cc8b4cad961d3a53c385c61d46", "/millan/cel-exp-dinner.webp"],
    image: "https://images.unsplash.com/photo-1562707774-553917f561df?w=2400",
    imageAlt: {
      en: "Fresh fish ceviche with red onion served in a white bowl",
      es: "Ceviche de pescado fresco con cebolla roja servido en un plato blanco",
    },
  },
  {
    // Photo by @juanfernino: https://unsplash.com/photos/GHXJC4i7ISc
    replaces: ["7167ee09444160b1fa18e4dc648645e60d867984", "/millan/exp-night.webp"],
    image: "https://images.unsplash.com/photo-1633627397446-04c7fca71c74?w=2400",
    imageAlt: {
      en: "Cartagena's Clock Tower gate lit up at night, with people walking through the square",
      es: "La Torre del Reloj de Cartagena iluminada de noche, con gente caminando por la plaza",
    },
  },
  {
    // Millan Experiences photo
    replaces: ["81e9777bb4d5691ef7c94224e6b5deb77597c180", "/millan/private-islands-hero.webp"],
    image: "/millan/private-island-banner.webp",
    imageAlt: {
      en: "Dinner table set on a wooden deck by the sea at sunset on a private island",
      es: "Mesa servida en una terraza de madera frente al mar al atardecer en una isla privada",
    },
  },
  {
    // Millan Experiences photo (Casa Hilda)
    replaces: ["f37f9aa3d685e62a0474edc6b26b43f4323497b5", "/millan/luxury-villas-hero.webp"],
    image: "/millan/hilda-img-5.webp",
    imageAlt: {
      en: "Dining room with stone walls and wooden beams in a private villa in Cartagena",
      es: "Comedor con muros de piedra y vigas de madera en una villa privada de Cartagena",
    },
  },
  {
    // Millan Experiences photo (crop of boat-turquoise.jpg)
    replaces: ["b6842d94d3b046fd2325905c2a1d6fd1ab861e93", "/millan/yachts-hero.webp"],
    image: "/millan/blog-yacht-anchored.webp",
    imageAlt: {
      en: "Motor catamaran with guests on board anchored in turquoise water",
      es: "Catamarán a motor con pasajeros a bordo, anclado en agua turquesa",
    },
  },
  {
    // Photo by @rgaleriacom: https://unsplash.com/photos/GcHar4P8V_Q
    replaces: ["a340244fb0ed9af4ed8c691180bd236897ae210b", "/millan/cartagena-night.png"],
    image: "https://images.unsplash.com/photo-1534943441045-1009d7cb0bb9?w=2400",
    imageAlt: {
      en: "Balconies, lit lanterns and a yellow tower on a street in Cartagena's Walled City",
      es: "Balcones, faroles encendidos y una torre amarilla en una calle de la Ciudad Amurallada de Cartagena",
    },
  },
  {
    // Photo by @woomantsing: https://unsplash.com/photos/u1KDpj425VM
    replaces: ["ebca572de5768db54ad9b91d9ad8b78c5024f231", "/millan/cartagena-street.png"],
    image: "https://images.unsplash.com/photo-1715503486591-39e62f58a7b3?w=2400",
    imageAlt: {
      en: "Yellow colonial houses with flowering balconies in Cartagena, Colombia",
      es: "Casas coloniales amarillas con balcones llenos de flores en Cartagena, Colombia",
    },
  },
  {
    // Photo by @skylakestudio: https://unsplash.com/photos/SzYmiYn9NBk
    replaces: ["97d912f4b0273454ecc3ec9cfaef3701c9158b57", "/millan/bachelor-hero.webp"],
    image: "https://images.unsplash.com/photo-1708246116914-a91c0558a1a1?w=2400",
    imageAlt: {
      en: "Group of friends toasting around a table on a boat",
      es: "Grupo de amigos brindando alrededor de una mesa en un bote",
    },
  },
  {
    // Photo by @thenowtime: https://unsplash.com/photos/MA2A-5pRnsU
    replaces: ["3d0ab01bf9dc9ccc5f8f539d43a3f93cf4fff3d5", "/millan/wed-hero.webp"],
    image: "https://images.unsplash.com/photo-1700062069869-0c59ff21fa3b?w=2400",
    imageAlt: {
      en: "Outdoor wedding ceremony set up on a lawn overlooking the sea",
      es: "Ceremonia de boda al aire libre montada en un jardín con vista al mar",
    },
  },
]

export function withCoverPhoto(post: BlogPost): BlogPost {
  const cover = coverPhotos.find((c) => c.replaces.some((id) => post.image.includes(id)))
  if (!cover) return post
  return {
    ...post,
    image: cover.image,
    content: {
      en: { ...post.content.en, imageAlt: cover.imageAlt.en },
      es: { ...post.content.es, imageAlt: cover.imageAlt.es },
    },
  }
}
