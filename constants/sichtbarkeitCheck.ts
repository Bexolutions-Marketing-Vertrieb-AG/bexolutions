export const CHECK_TOOL_URL = "https://localcheck.bexolutions.ch"
export const CHECK_CTA_LABEL = "Gratis-Check starten"

const IMG = "/images/google-sichtbarkeit-check"

export const CHECK_IMG = {
  nutzenFoto: `${IMG}/nutzen-foto.jpg`,
  beweisFoto: `${IMG}/beweis-foto.jpg`,
  ctaFoto: `${IMG}/cta-foto.jpg`,
  faqMinus: `${IMG}/faq-minus.svg`,
} as const

export const CHECK_HERO = {
  eyebrow: "GRATIS-CHECK GOOGLE-SICHTBARKEIT",
  h1Lines: [
    "Wird Ihre Firma bei",
    "Google gefunden?",
    "Der Gratis-Check zeigt es!",
  ],
  intro:
    "Anrufe, Routenanfragen und Website-Besuche kommen oft direkt aus der Google-Suche und aus Google Maps. Der Check zeigt, ob Ihre Firma dort erscheint, im Kartenpaket, in Google Maps und in den normalen Suchergebnissen, und was der Grund sein könnte, wenn nicht.",
  note: "Gratis und unverbindlich. Das Ergebnis sehen Sie direkt auf der Seite. Wir melden uns nur, wenn Sie es möchten.",
} as const

export const CHECK_EXAMPLE = {
  label: "BEISPIELDARSTELLUNG · KEINE ECHTE MESSUNG",
  company: "Musterfirma AG, 5000 Musterstadt",
  query: "Suchbegriff: Schreiner",
  result: "Gefunden in 2 von 3 Flächen",
  rows: [
    {
      name: "Kartenpaket (Karte oben in der Google-Suche)",
      found: false,
      detail: "",
    },
    {
      name: "Google Maps (Kartenliste)",
      found: true,
      detail: "Platz 7 von 20 geprüften Einträgen.",
    },
    { name: "Normale Suchergebnisse", found: true, detail: "" },
  ],
  aiNote:
    "Zusätzlich beobachtet: Google zeigt zu diesem Suchbegriff eine KI-Übersicht. Sie zählt nicht in die Wertung.",
} as const

export const CHECK_NUTZEN = {
  label: "Das Ergebnis",
  title: "Wo Ihre Firma erscheint, und wo nicht",
  cards: [
    {
      title: "Google 3-Pack",
      text: "Das Kartenpaket: die Karte mit Einträgen oben in der Google-Suche. Sie sehen, ob Ihre Firma dabei ist.",
      icon: `${IMG}/icon-3-pack.svg`,
    },
    {
      title: "Google Maps",
      text: "Die Kartenansicht von Google. Sie sehen Ihre Position in der Liste, zum Beispiel Platz 7 von 20 geprüften Einträgen.",
      icon: `${IMG}/icon-maps.svg`,
    },
    {
      title: "Google Search",
      text: "Die normalen, organischen Suchergebnisse unter der Karte. Sie sehen, ob Ihre Website zu Ihrem Suchbegriff erscheint.",
      icon: `${IMG}/icon-search.svg`,
    },
    {
      title: "Google KI-Übersicht",
      text: "Zusätzlich zeigt der Check, ob Google eine KI-Übersicht anzeigt und ob Ihre Firma darin genannt wird. Sie zählt nicht zur Wertung.",
      icon: `${IMG}/icon-ki-uebersicht.svg`,
    },
  ],
} as const

export const CHECK_ABLAUF = {
  label: "Ablauf",
  title: "Drei Schritte bis zum Ergebnis",
  steps: [
    {
      nr: "1",
      title: "Sieben Angaben eintragen",
      text: "Firmenname, PLZ, Ort, Suchbegriff, Website, E-Mail und Telefon.",
    },
    {
      nr: "2",
      title: "Der Check läuft",
      text: "Wir prüfen, wo Ihre Firma bei Google erscheint. Die Seite aktualisiert sich selbst.",
    },
    {
      nr: "3",
      title: "Ergebnis lesen",
      text: "Sie sehen, wo Sie erscheinen und woran es liegt. Auf Wunsch buchen Sie einen Termin.",
    },
  ],
} as const

export const CHECK_GRUENDE = {
  label: "Gründe",
  title: "Wenn Sie fehlen, sehen Sie warum",
  intro:
    "Der Check nennt mögliche Gründe, keine Diagnose. Er gleicht dafür Ihr Google-Profil mit Ihrer Webseite ab Name, Adresse, Telefon und Webadresse.",
  cards: [
    {
      title: "Finden wir Ihr Profil?",
      text: "Wir finden Ihr Profil über Ihre Webseite. Gelingt das nicht, nennen wir die fehlende Verbindung als möglichen Grund.",
    },
    {
      title: "Stimmen Ihre Angaben?",
      text: "Name, Adresse, Telefon und Webadresse sollten bei Google und auf Ihrer Webseite gleich lauten. Weicht etwas ab, zeigen wir es.",
    },
    {
      title: "Erscheint Ihre Website?",
      text: "Fehlt Ihre Website in den Suchergebnissen oder Ihre Firma im Kartenpaket, nennen wir das als möglichen Grund.",
    },
  ],
  bridge:
    "Der Gratis-Check zeigt, was auffällt. Was Sie daran ändern können, zeigt der detaillierte Bericht.",
} as const

export const CHECK_BEWEIS = {
  label: "Messwerte",
  title: "Unsere Ergebnisse der letzten 12 Monate",
  intro:
    "Anrufe, Wegbeschreibungen und Website-Besuche über die Google-Profile von Firmen, die wir betreuen: die letzten 12 Monate im Vergleich zum Zeitraum davor.",
  main: {
    number: "8'670",
    text: "Kontakte über Google-Profile in 12 Monaten",
    compare: "+722 gegenüber dem Zeitraum davor (+9.1 %)",
  },
  composedLabel: "Zusammengesetzt aus",
  composed: [
    { number: "4'370", label: "Wegbeschreibungen" },
    { number: "3'226", label: "Website-Besuche" },
    { number: "1'074", label: "Anrufe" },
  ],
  tiles: [
    { title: "Anrufe", range: "914 → 1'074", plus: "+160 (+17.5 %)" },
    {
      title: "Website-Besuche",
      range: "2'964 → 3'226",
      plus: "+262 (+8.8 %)",
    },
    {
      title: "Wegbeschreibungen",
      range: "4'070 → 4'370",
      plus: "+300 (+7.4 %)",
    },
  ],
  tileHint: "Vorzeitraum → letzte 12 Monate",
  quote: {
    text: "Die Anzahl der Anfragen über unsere Website und unser Google-Unternehmensprofil hat sich in den vergangenen 16 Monaten substanziell erhöht. Wir mussten infolgedessen unser Team personell verstärken, um die zusätzlichen Mandate ordnungsgemäss bearbeiten zu können.",
    name: "Philippe Bally",
    company: "Zofingen Treuhand AG",
  },
  views: [
    {
      title: "Über 30'000 Aufrufe der Profile",
      text: "In der Google-Suche 22'863 (+15.2 %), in Google Maps 7'488 (+31.6 %). Rundung der Gesamtwerte durch Semrush möglich.",
    },
    {
      title: "Rund 6 von 10 Aufrufen kommen über das Handy",
      text: "Suche: 13'228 mobil, 9'782 Desktop. Maps: 4'913 mobil, 2'572 Desktop. Kunden suchen unterwegs.",
    },
  ],
  platforms: {
    title: "Einträge bei 34 bis 39 Plattformen verbunden",
    groups: [
      {
        name: "Karten und Navigation",
        items: "Google, Apple, Bing, Waze, TomTom, HERE",
      },
      {
        name: "KI-Assistenten",
        items: "ChatGPT, Gemini, Perplexity, Claude, Siri",
      },
      {
        name: "Auto-Navigation",
        items: "BMW, Mercedes, Audi, VW, Ford, Toyota",
      },
      {
        name: "Verzeichnisse",
        items: "Cylex, Foursquare, Hotfrog, Tupalo, Business Branchenbuch",
      },
    ],
    hint: "Verbunden heisst: Die Firmendaten sind dort hinterlegt",
  },
  reviews: {
    title: "Bewertungen",
    number: "204",
    text: "Google-Bewertungen, Durchschnitt 4.9 Sterne.",
  },
  date: "Messdatum: 15.12.2026. Verglichen werden die 12 Monate vom 15.12.2025 bis 12.12.2026 mit dem Zeitraum davor (17.12.2024 bis 14.12.2025).",
} as const

export const CHECK_WEITER = {
  label: "Ihre Möglichkeiten",
  title: "Vom Wissen zum Handeln",
  steps: [
    {
      label: "Stufe 1 · Wissen",
      title: "Gratis-Check",
      price: "Gratis",
      priceSuffix: "",
      text: "Sie wissen, ob Sie bei Google gefunden werden, und woran es liegen kann.",
    },
    {
      label: "Stufe 2 · Verstehen",
      title: "Detaillierter Bericht",
      price: "CHF 99.-",
      priceSuffix: "",
      text: "Sie sehen, welche Mitbewerber vor Ihnen stehen und was Sie verbessern können.",
    },
    {
      label: "Stufe 3 · Handeln",
      title: "LocalRank Pro",
      price: "ab CHF 229",
      priceSuffix: ".-/ Monat",
      text: "Wir setzen um, betreuen und messen die Wirkung. Mindestlaufzeit 12 Monate.",
    },
  ],
} as const

export const CHECK_FAQ = {
  label: "Fragen",
  title: "Was Sie vor dem Start wissen sollten",
  items: [
    {
      q: "Was kostet der Check?",
      a: "Nichts. Der Gratis-Check ist unverbindlich.",
    },
    {
      q: "Wie aussagekräftig ist das Ergebnis?",
      a: "Der Check ist eine Momentaufnahme: ein Suchbegriff, am Desktop, von einem Punkt in der ungefähren Ortsmitte. Google zeigt je nach Person, Ort und Gerät andere Ergebnisse. Der Check verspricht kein Ranking und keine Anfragen. Er zeigt, wo Sie heute stehen.",
    },
    {
      q: "Muss ich danach ein Gespräch führen?",
      a: "Nein. Das Ergebnis sehen Sie direkt nach dem Check. Wir melden uns nur, wenn das vorangewählte Feld «Ergebnis besprechen» angekreuzt bleibt. Sie können es abwählen oder selbst einen Termin buchen.",
    },
    {
      q: "Was passiert mit meinen Angaben?",
      a: "Wir nutzen sie für den Check und, wenn Sie es möchten, für die Kontaktaufnahme. Die Angaben werden nach 12 Monaten gelöscht. Details stehen in der Datenschutzerklärung.",
    },
    {
      q: "Wird mein Eintrag durch den Check besser?",
      a: "Nein, der Check misst nur. Danach können wir gemeinsam daran arbeiten, zum Beispiel mit LocalRank Pro.",
    },
    {
      q: "Zählt die KI-Übersicht von Google mit?",
      a: "Wir zeigen sie als Beobachtung. Sie fliesst nicht in die Wertung «Gefunden in X von 3 Flächen» ein.",
    },
  ],
} as const

export const CHECK_CTA = {
  title: "Finden Sie heraus, ob man Sie findet",
  text: "Der Check zeigt es. Gratis und unverbindlich.",
} as const
