export const NOT_FOUND_COPY = {
  code: "404",
  titleLines: ["Diese Seite gibt es", "nicht (mehr)."],
  label: "KURZ GESAGT",
  textLines: [
    "Vielleicht wurde die Seite verschoben oder die Adresse stimmt nicht ganz. Die wichtigsten Seiten finden Sie unten.",
    "Oder schreiben Sie uns, wir helfen Ihnen weiter.",
  ],
  linksTitle: "Hier geht es weiter.",
} as const

/** Shown for every other error (for example 500), where "page not found" would be wrong. */
export const SERVER_ERROR_COPY = {
  ...NOT_FOUND_COPY,
  code: "Fehler",
  titleLines: ["Etwas hat nicht", "funktioniert."],
  textLines: [
    "Bitte laden Sie die Seite in ein paar Minuten neu. Die wichtigsten Seiten finden Sie unten.",
    "Oder schreiben Sie uns, wir helfen Ihnen weiter.",
  ],
} as const

export type TErrorCopy = typeof NOT_FOUND_COPY | typeof SERVER_ERROR_COPY

export const NOT_FOUND_LINKS = [
  { l: "Mehr Mandanten für Treuhandbüros", to: "/treuhaender" },
  { l: "Unsere Leistungen", to: "/leistungen" },
  { l: "Wissen aus der Praxis", to: "/wissen" },
  { l: "Referenz Zofingen Treuhand AG", to: "/referenz-zofingen" },
  { l: "Über uns", to: "/ueber-uns" },
  { l: "Kontakt", to: "/kontakt" },
] as const

export const NOT_FOUND_CTA_HOME = {
  label: "Zur Startseite",
  href: "/",
} as const
export const NOT_FOUND_CTA_TERMIN_LABEL = "Gespräch buchen"

export const NOT_FOUND_IMG = {
  src: "/images/startseite/billboard.jpg",
  alt: "Digitales Bexolutions-Werbeplakat in einer Bahnhofsumgebung",
} as const
