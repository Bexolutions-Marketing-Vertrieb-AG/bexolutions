export const BEXO_NAV_LINKS = [
  { l: "Über uns", to: "/ueber-uns" },
  { l: "Leistungen", to: "/leistungen" },
  { l: "Wissen", to: "/wissen" },
  { l: "Treuhänder", to: "/treuhaender" },
] as const

export const BEXO_CTA_KONTAKT = { label: "Kontakt", href: "/kontakt" } as const

export const BEXO_CTA_TERMIN = {
  label: "Termin vereinbaren",
  href: "https://calendly.com/bexolutions/discovery-call",
} as const

/**
 * Free website analysis. Its own page (/website-analyse) does not exist yet,
 * so the button leads to the contact page until it is live.
 */
export const BEXO_CTA_ANALYSE = {
  label: "Gratis Website-Analyse starten",
  href: "/kontakt",
} as const

export const BEXO_DESKTOP_BREAKPOINT_PX = 1024
