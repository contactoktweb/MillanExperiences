import type { MouseEvent } from "react"

// Opens WhatsApp with a message naming the page the visitor is on, so the
// concierge knows which service the enquiry is about (and which page sent it).
export function withPageMessage(whatsappUrl: string, pageTitle: string, lang: string) {
  if (whatsappUrl.includes("text=")) return whatsappUrl
  const page = pageTitle.replace(/\s*[|—–-]\s*Millan Experiences\s*$/i, "").trim()
  const isHome = !page || page.startsWith("Millan Experiences")
  const message =
    lang === "es"
      ? `Hola Millan Experiences, quisiera más información${isHome ? "" : ` sobre: ${page}`}.`
      : `Hello Millan Experiences, I would like more information${isHome ? "" : ` about: ${page}`}.`
  return `${whatsappUrl}${whatsappUrl.includes("?") ? "&" : "?"}text=${encodeURIComponent(message)}`
}

// Resolved on click: document.title is only final once the page has settled.
export function addPageMessage(event: MouseEvent<HTMLAnchorElement>) {
  const link = event.currentTarget
  const base = link.dataset.whatsapp || link.href
  link.href = withPageMessage(base, document.title, document.documentElement.lang)
}
