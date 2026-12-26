/*
  Real photos that replace AI-generated blog covers, keyed by the cover they
  replace (Sanity asset id or /public path). Uploading a different cover in
  Sanity changes the key, so the new Sanity image wins automatically.

  Photos are served from Unsplash (free commercial use, no attribution
  required: https://unsplash.com/license).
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
