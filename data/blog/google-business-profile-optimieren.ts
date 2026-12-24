import type { IBlog } from "~/types/dto/IBlog"

/**
 * Text from the Figma design (node 300-637). Statements that no longer match
 * Google's help pages (Q&A, lifetime of posts, video and photo rules, WhatsApp)
 * were corrected in December 2026.
 */
export default {
  slug: "google-business-profile-optimieren",
  category: "Local SEO",
  readTime: "9 Min. Lesezeit",
  date: "Juli 2026",
  datePublished: "2026-07-01",
  title: "Google Business Profile optimieren — 10 Massnahmen für KMU",
  subtitle:
    "Schritt für Schritt zur lokalen Sichtbarkeit — mit Zeitaufwand, Schweizer Spezifika und KI-Bonus",
  tagline:
    "Schritt für Schritt zur lokalen Sichtbarkeit — mit Zeitaufwand, Schweizer Spezifika und KI-Bonus",
  heroImage: "/images/blog/google-business-profile-optimieren/hero.jpg",
  audioUrl: "/audio/blog/google-business-profile-optimieren.m4a",
  tldr: {
    title: "TL;DR — Das Wichtigste in 60 Sekunden",
    body: "Nur 48 % der Schweizer KMU mit Website haben ein vollständig ausgefülltes Google Business Profile (HSLU, 2025). Dabei erhalten vollständige Profile 70 % mehr Besuche als unvollständige (Google, 2024). Dieser Artikel zeigt die 10 wirkungsvollsten Massnahmen — priorisiert, mit Zeitaufwand, Schweizer Spezifika und dem GBP-KI-Bonus: Ein gepflegtes Profil ist heute auch eine Zitierquelle für ChatGPT, Google AI Mode und Perplexity.",
  },
  author: {
    name: "Balaram Furrer",
    bio: "Balaram Furrer ist Geschäftsführer und Marketingexperte von Bexolutions Marketing & Vertrieb AG sowie BNI Partner Direktor Aufbau. Er begleitet Schweizer KMU bei der digitalen Sichtbarkeit im Zeitalter der KI-Suche.",
  },
  toc: [
    { id: "warum", label: "Warum das GBP 2026 wichtiger ist denn je" },
    {
      id: "rankingfaktoren",
      label: "Die 3 Rankingfaktoren, die Google bewertet",
    },
    { id: "massnahmen", label: "Die 10 Massnahmen im Detail" },
    {
      id: "schweizer-spezifika",
      label: "Schweizer Spezifika: Was andere Guides vergessen",
    },
    { id: "ki-zitierquelle", label: "GBP als KI-Zitierquelle" },
    { id: "haeufige-fragen", label: "Häufige Fragen" },
    { id: "fazit", label: "Fazit und Monatliche Checkliste" },
  ],
  seo: {
    description:
      "Die 10 wirkungsvollsten Massnahmen, um Ihr Google Business Profile zu optimieren — priorisiert, mit Zeitaufwand, Schweizer Spezifika und KI-Bonus für KMU.",
    ogImage: "/images/blog/google-business-profile-optimieren/hero.jpg",
  },
  blocks: [
    // ---- Warum ------------------------------------------------------------
    {
      type: "sectionTitle",
      id: "warum",
      title: "Warum das GBP 2026 wichtiger ist denn je",
    },
    {
      type: "richText",
      html: "<p>Wenn jemand in Zug nach «Treuhand» sucht oder in Winterthur nach «Elektriker Notfall» — entscheidet ein einziger Moment darüber, ob Ihr Unternehmen erscheint oder nicht. Dieser Moment heisst <strong>Google Local Pack</strong>: die drei hervorgehobenen lokalen Treffer mit Karte, die in der Suche weit oben stehen.</p><p>Das Google Business Profile (GBP) ist der wichtigste Hebel für diesen Moment. Es ist kostenlos, direkt von Google, und hat laut Google-eigenen Daten mehr Einfluss auf Ihre lokale Sichtbarkeit als fast jede andere Massnahme. Und trotzdem haben nur <strong>48 % der Schweizer KMU</strong> mit Website ein vollständig ausgefülltes Profil (HSLU, 2025).</p><p>Dieser Artikel zeigt Ihnen die 10 wirkungsvollsten Massnahmen — in der Reihenfolge, in der Sie sie angehen sollten, mit realem Zeitaufwand und Schweizer Spezifika, die deutsche Guides regelmässig vergessen.</p>",
    },
    {
      type: "richText",
      html: '<p>Dieser Artikel ist Artikel 1 im Local-SEO-Cluster. Wie das Google Business Profile im Verhältnis zur Website wirkt, zeigt <a href="/wissen/google-maps-vs-organische-suche-kmu-schweiz">Google Maps vs. organische Suche</a>; den systematischen Weg ins Local Pack beschreibt <a href="/wissen/local-seo-schweiz-google-maps-platz-1-kmu">Local SEO Schweiz</a>.</p>',
    },
    {
      type: "callout",
      variant: "highlight",
      title: "Neu 2026: GBP-Daten fliessen direkt in KI-Antworten ein.",
      body: "ChatGPT, Perplexity und Google AI Mode nutzen Ihr Profil als Quelle für lokale Empfehlungen. Was für Google Maps gilt, gilt heute auch für KI-Suchen.",
    },
    {
      type: "image",
      src: "/images/blog/google-business-profile-optimieren/infographic.jpg",
      alt: "Sichtbarkeits-Guide für Schweizer Unternehmen: Google Business Profile optimieren",
      caption:
        "Sichtbarkeits-Guide: Die wichtigsten Hebel für ein starkes Google Business Profile.",
    },
    { type: "divider" },

    // ---- Rankingfaktoren --------------------------------------------------
    {
      type: "sectionTitle",
      id: "rankingfaktoren",
      title: "Die 3 Rankingfaktoren, die Google bewertet",
    },
    {
      type: "richText",
      html: "<p>Google bewertet lokale Treffer nach drei Hauptfaktoren. Zwei davon können Sie direkt beeinflussen:</p>",
    },
    {
      type: "table",
      headers: ["Faktor", "Was er misst", "Ihr Einfluss"],
      rows: [
        [
          "Relevanz",
          "Stimmt Ihr Profil mit der Suchanfrage überein?",
          "Hoch — durch vollständiges Profil, Kategorien, Keywords in Beschreibung",
        ],
        [
          "Entfernung",
          "Wie weit ist der Suchende von Ihrem Standort entfernt?",
          "Keiner — geografisch fix",
        ],
        [
          "Bekanntheit",
          "Hat das Unternehmen viele gute Bewertungen? Wird es im Web erwähnt?",
          "Hoch — durch aktives Bewertungsmanagement und Verzeichniseinträge",
        ],
      ],
    },
    {
      type: "richText",
      html: "<p>Die gute Nachricht: Zwei von drei Faktoren liegen in Ihrer Hand. Die folgenden 10 Massnahmen decken beide ab.</p>",
    },
    { type: "divider" },

    // ---- Massnahmen ----
    {
      type: "sectionTitle",
      id: "massnahmen",
      title: "Die 10 Massnahmen im Detail",
    },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 01",
      heading: "Profil vollständig ausfüllen — jedes Feld",
      body: "Zeitaufwand: 2–3 Stunden einmalig",
    },
    {
      type: "richText",
      html: "<p>Google zeigt einen Vollständigkeitsbalken im Dashboard. Ihr Ziel: 100 %. Vollständige Profile werden häufiger ausgespielt, weil Google mehr Signale hat, um Ihre Relevanz für eine Suchanfrage einzuschätzen. Unvollständige Profile signalisieren: <strong>«Dieses Unternehmen ist möglicherweise nicht aktiv.»</strong></p><p><strong>Pflichtfelder, die viele vergessen:</strong></p>",
    },
    {
      type: "list",
      items: [
        "Beschreibung (750 Zeichen): Nennen Sie Ihre Hauptleistungen explizit — das sind Ihre Keywords",
        "Dienstleistungen: Jeden Service einzeln mit Name und Kurzbeschreibung anlegen",
        "Attribute: Barrierefreiheit, Parkplätze, WLAN, TWINT, Kreditkarten — je nach Branche",
        "Gründungsjahr und Unternehmensform (wenn sichtbar)",
      ],
    },
    { type: "divider" },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 02",
      heading: "Primärkategorie präzise wählen",
      body: "Zeitaufwand: 15 Minuten einmalig",
    },
    {
      type: "richText",
      html: "<p>Die Primärkategorie ist der stärkste Relevanz-Hebel im gesamten Profil. Wählen Sie so spezifisch wie möglich: «Steuerberater» statt «Finanzdienstleister», «Malerbetrieb» statt «Handwerker», «Zahnarztpraxis» statt «Arzt».</p><p><strong>Zusatzkategorien (bis zu 9):</strong> Ergänzen Sie alle relevanten Nebenkategorien. Ein Treuhandbüro kann z.B. gleichzeitig «Steuerberater», «Buchhalter», «Unternehmensberater» und «Wirtschaftsprüfer» als Kategorien führen.</p>",
    },
    {
      type: "callout",
      variant: "highlight",
      title: "Praxistipp",
      body: "Suchen Sie Ihren wichtigsten Mitbewerber auf Google Maps und schauen Sie, welche Primärkategorie er verwendet. Das ist oft der schnellste Weg zur richtigen Auswahl.",
    },
    { type: "divider" },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 03",
      heading: "NAP-Daten konsistent halten",
      body: "Zeitaufwand: 1 Stunde einmalig + laufend prüfen",
    },
    {
      type: "richText",
      html: "<p>NAP steht für Name, Address, Phone. Diese drei Informationen müssen auf Ihrem GBP, Ihrer Website, local.ch, search.ch, Zefix.ch und allen weiteren Verzeichnissen exakt identisch sein — gleiche Schreibweise, gleiche Abkürzungen, gleiche Telefonnummer.</p><p><strong>Warum:</strong> Google gleicht Ihre Unternehmensnennung im ganzen Web ab. Abweichungen (z.B. «Musterstrasse 4» vs. «Musterstr. 4») reduzieren das Vertrauen des Algorithmus in Ihre Angaben und schwächen das Ranking.</p><p><strong>Schweizer Spezifika:</strong> Geben Sie die Strasse vor der Hausnummer an (Standard in der Schweiz: «Bahnhofstrasse 12», nicht «12 Bahnhofstrasse»). PLZ-Format: 4-stellig ohne Leerzeichen.</p>",
    },
    { type: "divider" },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 04",
      heading: "Öffnungszeiten vollständig pflegen",
      body: "Zeitaufwand: 30 Minuten einmalig + 15 Min. pro Feiertag",
    },
    {
      type: "richText",
      html: "<p>Falsche oder fehlende Öffnungszeiten kosten direkt Kunden: Wer anruft und niemanden erreicht, oder vor verschlossener Tür steht, kommt nicht wieder. Google bestraft zudem Profile, die als «temporär geschlossen» oder «Öffnungszeiten unbekannt» angezeigt werden.</p><p><strong>Schweizer Spezifika — was andere Guides vergessen:</strong></p>",
    },
    {
      type: "list",
      items: [
        "Kantonale und lokale Feiertage eintragen (z.B. Sechseläuten und Knabenschiessen in Zürich, Jeûne genevois in Genf)",
        "Brückentage und Betriebsferien proaktiv als Sonderöffnungszeiten hinterlegen",
        "Mittagspause explizit angeben, wenn relevant (Handwerker, Arztpraxen)",
        "Aktuelle Abweichungen zusätzlich über Google Posts kommunizieren",
      ],
    },
    { type: "divider" },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 05",
      heading: "Bewertungen aktiv aufbauen und beantworten",
      body: "Zeitaufwand: Laufend: 30 Min./Woche",
    },
    {
      type: "richText",
      html: "<p>Bewertungen sind der stärkste «Bekanntheit»-Faktor im Google Algorithmus. Unternehmen mit 10+ Bewertungen und einer Durchschnittsnote von 4.2+ erscheinen deutlich häufiger im Local Pack als Profile mit weniger Bewertungen. 99 % der Schweizer Konsumenten lesen vor einem Kauf Online-Bewertungen (Netzwoche, 2022).</p><p><strong>Das richtige Vorgehen:</strong></p>",
    },
    {
      type: "list",
      items: [
        "Bewertungslink direkt aus dem GBP-Dashboard kopieren und aktiv per E-Mail, WhatsApp oder QR-Code weiterschicken",
        "Ziel: mindestens 2–4 neue Bewertungen pro Monat",
        "Jede Bewertung beantworten — positive wie negative — innerhalb von 24–48 Stunden",
        "Negative Bewertungen sachlich, professionell und lösungsorientiert beantworten: Das Signal für andere potenzielle Kunden ist wichtiger als die schlechte Note selbst",
      ],
    },
    {
      type: "callout",
      variant: "highlight",
      title: "Wichtig: Keine Fake-Bewertungen.",
      body: "Google erkennt und löscht gefälschte Rezensionen. Im Wiederholungsfall riskieren Sie eine Profilsperrung. Echte Bewertungen von echten Kunden sind der einzige nachhaltige Weg.",
    },
    { type: "divider" },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 06",
      heading: "Fotos und Videos regelmässig aktualisieren",
      body: "Zeitaufwand: 1–2 Stunden/Monat",
    },
    {
      type: "richText",
      html: "<p>Profile mit Fotos erhalten laut Google 35 % mehr Klicks auf die Website als Profile ohne Bildmaterial. Bilder sind kein Dekor — sie sind ein Aktivitätssignal: Google erkennt, dass das Unternehmen lebt.</p><p><strong>Mindestausstattung für jedes KMU-Profil:</strong></p>",
    },
    {
      type: "list",
      items: [
        "Aussenansicht (damit Kunden Sie finden)",
        "Innenraum (Atmosphäre und Professionalität)",
        "Team-Fotos (Vertrauen und Gesicht hinter der Marke)",
        "Dienstleistungen oder Produkte in Aktion",
      ],
    },
    {
      type: "richText",
      html: "<p><strong>Technische Anforderungen:</strong> Google empfiehlt 720 × 720 Pixel, JPG oder PNG. Auch kurze Videos (bis 30 Sekunden) können Sie direkt im Profil hochladen — ein noch wenig genutzter Hebel mit hohem Differenzierungspotenzial.</p>",
    },
    { type: "divider" },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 07",
      heading: "Google Posts veröffentlichen",
      body: "Zeitaufwand: 30 Min./Woche",
    },
    {
      type: "richText",
      html: "<p>Google Posts sind kurze Beiträge, die direkt im Suchresultat unter Ihrem Unternehmensprofil sichtbar sind. Kein Algorithmus, kein Feed-Sichtbarkeitsproblem wie bei Social Media: Wer Ihr Unternehmen googelt, sieht Ihre Posts — sofort.</p><p><strong>Geeignete Inhalte für Google Posts:</strong></p>",
    },
    {
      type: "list",
      items: [
        "Aktuelle Angebote oder saisonale Aktionen",
        "Neuigkeiten (neue Leistung, neues Teammitglied, Auszeichnung)",
        "Veranstaltungen mit Datum und Ort",
        "Wissenstipps aus Ihrer Branche (Expertenpositionierung)",
      ],
    },
    {
      type: "richText",
      html: "<p>Google archiviert Posts nach 6 Monaten, sofern Sie keinen Zeitraum festlegen. Ziel: mindestens 1 Post pro Woche. Kein direkter Ranking-Einfluss, aber messbarer Effekt auf Profilinteraktionen und CTR.</p>",
    },
    { type: "divider" },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 08",
      heading: "Häufige Fragen beantworten — für Kunden und «Ask Maps»",
      body: "Zeitaufwand: 1 Stunde einmalig + laufend prüfen",
    },
    {
      type: "richText",
      html: "<p>Den öffentlichen Bereich «Fragen & Antworten» im Profil hat Google eingestellt. An seine Stelle tritt «Ask Maps»: Kunden stellen ihre Frage direkt in Google Maps, und eine KI antwortet anhand Ihres Profils, Ihrer Website und Ihrer Bewertungen.</p><p><strong>Was viele KMU nicht wissen:</strong> Sie können diese Antworten nicht selbst schreiben, aber Sie liefern die Grundlage dafür. Fehlt eine Angabe oder ist sie veraltet, kann auch die Antwort falsch oder lückenhaft sein.</p><p><strong>Empfohlene Vorgehensweise:</strong></p>",
    },
    {
      type: "list",
      items: [
        "Häufige Kundenfragen auf Ihrer Website als Frage und Antwort veröffentlichen (z.B. «Bieten Sie auch Hausbesuche an?»)",
        "Dieselben Angaben im Profil pflegen: Dienstleistungen, Attribute, Öffnungszeiten und Beschreibung",
        "Ihrem Unternehmen in Google Maps regelmässig typische Kundenfragen stellen und falsche Angaben an der Quelle korrigieren",
      ],
    },
    { type: "divider" },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 09",
      heading: "Verzeichniseinträge konsistent ergänzen",
      body: "Zeitaufwand: 2–3 Stunden einmalig",
    },
    {
      type: "richText",
      html: "<p>Das GBP allein reicht nicht. Google wertet auch aus, wie konsistent Ihr Unternehmen im gesamten Web erwähnt wird. Für Schweizer KMU sind diese Verzeichnisse prioritär:</p>",
    },
    {
      type: "table",
      headers: ["Verzeichnis", "Relevanz", "Kostenlos?"],
      rows: [
        ["local.ch", "Meistgenutztes Schweizer Online-Verzeichnis", "Ja"],
        ["search.ch", "Starke Präsenz in der Deutschschweiz", "Ja"],
        ["Zefix.ch", "Offizielles Handelsregister (AG/GmbH)", "Ja"],
        [
          "gelbeseiten.ch",
          "Breite Abdeckung, gut indexiert",
          "Ja (Basiseintrag)",
        ],
        [
          "nau.ch / regionale Medien",
          "Lokale Relevanz, hohe Linkautorität",
          "Teilweise",
        ],
      ],
    },
    {
      type: "callout",
      variant: "highlight",
      title: "Wichtig: Überall exakt dieselben NAP-Daten wie im GBP verwenden.",
      body: "Abweichungen zwischen Verzeichnissen schwächen das Ranking stärker als ein fehlender Eintrag.",
    },
    { type: "divider" },
    {
      type: "sectionHeading",
      eyebrow: "MASSNAHME 10",
      heading: "GBP-Insights monatlich auswerten",
      body: "Zeitaufwand: 30 Min./Monat",
    },
    {
      type: "richText",
      html: "<p>Google stellt im GBP-Dashboard kostenlose Performance-Daten bereit: Wie viele Menschen haben Ihr Profil gesehen? Wie viele haben angerufen, die Route gesucht, auf Ihre Website geklickt? Welche Suchbegriffe haben zu Ihrem Profil geführt?</p><p>Diese Daten zeigen Ihnen, welche Massnahmen wirken — und wo noch Lücken sind. <strong>Konkret auswerten:</strong></p>",
    },
    {
      type: "list",
      items: [
        "Anzahl Profilaufrufe pro Monat (Trend)",
        "Meistgenutzte Suchanfragen, die zu Ihrem Profil führen",
        "Verhältnis: Aufrufe → Aktionen (Anrufe, Routen, Website-Klicks)",
        "Anzahl neuer Bewertungen im Monat",
      ],
    },
    {
      type: "richText",
      html: "<p>Stagnation oder Rückgang in einem Bereich ist das Signal: Zeit für frische Inhalte, neue Fotos oder eine Bewertungskampagne.</p>",
    },
    { type: "divider" },

    // ---- Schweizer Spezifika ----
    {
      type: "sectionTitle",
      id: "schweizer-spezifika",
      title: "Schweizer Spezifika: Was andere Guides vergessen",
    },
    {
      type: "table",
      headerAlign: "left",
      headers: ["Thema", "Schweizer Besonderheit"],
      rows: [
        [
          "Mehrsprachigkeit",
          "Profil in der relevanten Sprache der Zielregion (DE/FR/IT) ausfüllen; bei nationaler Tätigkeit mehrsprachige Beschreibungen",
        ],
        [
          "TWINT",
          "Als Zahlungsmittel-Attribut eintragen — hohes Vertrauenssignal bei Schweizer Kunden",
        ],
        [
          "Kantonsfeiertage",
          "Nicht nur nationale Feiertage — kantonale Feiertage als Sonderöffnungszeiten hinterlegen",
        ],
        [
          "Verifizierung",
          "Google verlangt oft eine Video-Verifizierung; kurze Aufnahme der Geschäftsräume vorbereiten",
        ],
        [
          "WhatsApp-Verknüpfung",
          "WhatsApp lässt sich als Chat-Option im GBP verknüpfen, sofern für Ihr Profil verfügbar — nur aktivieren, wenn zeitnah beantwortet wird",
        ],
        [
          "Social-Media-Verknüpfung",
          "LinkedIn, Instagram etc. direkt mit dem GBP verbinden",
        ],
        [
          "Adressformat",
          "Strasse vor Hausnummer (Bahnhofstrasse 12, nicht 12 Bahnhofstrasse)",
        ],
      ],
    },
    { type: "divider" },

    // ---- KI-Zitierquelle ----
    {
      type: "sectionTitle",
      id: "ki-zitierquelle",
      title: "GBP als KI-Zitierquelle: Der versteckte Bonus",
    },
    {
      type: "richText",
      html: "<p>Google AI Mode, ChatGPT (via Bing/Web-Zugang) und Perplexity nutzen öffentliche GBP-Daten als Primärquelle für lokale Empfehlungen. Ein Nutzer, der «Steuerberater KMU Aargau» in ChatGPT eingibt, erhält zunehmend Antworten, die auf GBP-Daten basieren.</p><p><strong>Was das für Ihr GBP bedeutet:</strong> Jede der 10 Massnahmen verbessert nicht nur Ihr Google-Maps-Ranking — sie erhöht gleichzeitig die Wahrscheinlichkeit, dass KI-Systeme Sie als vertrauenswürdige lokale Quelle zitieren. Vollständige Profilbeschreibung, aktuelle Bewertungen und konsistente NAP-Daten sind die drei GBP-Faktoren mit dem stärksten Einfluss auf KI-Sichtbarkeit.</p>",
    },
    {
      type: "callout",
      variant: "navy",
      title: "Erkenntnis aus der Praxis",
      body: "«Das GBP ist 2026 doppelt wertvoll: Es bringt Sie ins Google Local Pack — und gleichzeitig in die Antworten von KI-Assistenten. Viele KMU optimieren es für das eine und bekommen das andere gratis dazu. Wer beides versteht, investiert in das einzige kostenlose Marketing-Tool, das auf zwei Fronten gleichzeitig wirkt.» — Balaram Furrer, Geschäftsführer und Marketingexperte, Bexolutions",
    },
    { type: "divider" },

    // ---- FAQ ----
    { type: "sectionTitle", id: "haeufige-fragen", title: "Häufige Fragen" },
    {
      type: "richText",
      html: "<p><strong>Funktioniert das GBP auch ohne eigene Website?</strong><br>Ja — und das ist für viele Schweizer KMU besonders relevant: Nur 36 % der Schweizer KMU betreiben überhaupt eine eigene Website (Localsearch/HSLU, 2025). Das GBP kann alleine im Local Pack erscheinen. Allerdings bevorzugt Google Profile, die mit einer Website verknüpft sind. Wer keine Website hat, sollte zumindest eine einfache Seite mit NAP-Daten und Leistungsbeschreibung einrichten.</p><p><strong>Wie viele Bewertungen brauche ich für das Local Pack?</strong><br>Eine feste Mindestzahl gibt es nicht. Schweizer Unternehmen hatten 2025 durchschnittlich 63 Google-Bewertungen (digital lokal, 2025). Wichtiger als die Gesamtzahl sind Aktualität und Regelmässigkeit — ein Profil mit 10 neuen Bewertungen aus den letzten 3 Monaten wird oft höher gewichtet als eines mit 50 alten Bewertungen.</p><p><strong>Kann mein Profil gesperrt werden?</strong><br>Ja. Häufige Sperrgründe: Keyword-Stuffing im Firmennamen (z.B. «Muster AG — Treuhand Zürich Steuerberater»), falsche Adressangaben, oder gemeldete Fake-Bewertungen. Bei einer Sperrung: Widerspruch über die Google Business Profile Hilfe einreichen und alle problematischen Elemente korrigieren.</p><p><strong>Wie lange dauert es, bis Optimierungen wirken?</strong><br>Erfahrungen aus der Praxis zeigen: Erste Wirkungen (mehr Profilaufrufe, bessere Sichtbarkeit) sind oft nach 4–8 Wochen messbar. Ein Schweizer Coiffeurbetrieb, der konsequent Fotos, Posts und Bewertungen optimierte, verzeichnete nach 7–10 Wochen +38 % mehr Anrufe und +50 % mehr Routenanfragen (Fallstudie: firmafinden.ch, 2025).</p>",
    },
    { type: "divider" },

    // ---- Fazit + Checkliste ----
    {
      type: "sectionTitle",
      id: "fazit",
      title: "Fazit und Monatliche Checkliste",
    },
    {
      type: "richText",
      html: "<p>Das Google Business Profile ist das leistungsstärkste kostenlose Marketing-Tool für Schweizer KMU mit lokalem Kundenstamm. Die 10 Massnahmen in diesem Artikel sind keine Raketenwissenschaft — sie sind konsequente Arbeit, die sich direkt in Anrufen, Routenanfragen und Terminbuchungen niederschlägt.</p><p>Und seit 2026 gilt: Wer sein GBP pflegt, verbessert gleichzeitig seine Sichtbarkeit in ChatGPT, Google AI Mode und Perplexity. Ein gepflegtes Profil wirkt auf zwei Fronten.</p><p><strong>Monatliche GBP-Checkliste (30 Minuten)</strong></p>",
    },
    {
      type: "list",
      items: [
        "1–2 neue Fotos hochladen",
        "1–2 Google Posts veröffentlichen",
        "Auf alle neuen Bewertungen antworten",
        "2–4 Kunden aktiv um Bewertung bitten",
        "Antworten von «Ask Maps» auf typische Kundenfragen prüfen",
        "GBP-Insights auswerten (Aufrufe, Aktionen, Trends)",
        "Kommende Sonderöffnungszeiten/Feiertage hinterlegen",
      ],
    },
    {
      type: "richText",
      html: '<p><strong>Ihr nächster Schritt:</strong> Rufen Sie jetzt business.google.com auf und prüfen Sie Ihren Vollständigkeitsbalken. Jedes fehlende Feld kostet Sie lokale Sichtbarkeit — und KI-Erwähnungen. Ob Ihre Firma heute gefunden wird, zeigt unser <a href="/google-sichtbarkeit-check">Gratis-Check Google-Sichtbarkeit</a>. Wenn Sie Unterstützung bei der Optimierung wünschen, sprechen Sie mit uns.</p><p><a href="/kontakt">Jetzt Beratung anfordern</a></p>',
    },
    { type: "divider" },
    { type: "richText", html: "<p><strong>Key Takeaways</strong></p>" },
    {
      type: "list",
      items: [
        "Nur 48 % der Schweizer KMU mit Website haben ein vollständiges GBP — vollständige Profile erhalten 70 % mehr Besuche",
        "Google bewertet nach Relevanz, Entfernung und Bekanntheit — zwei davon beeinflussen Sie direkt",
        "Bewertungen sind der stärkste Hebel: regelmässig, echt und mit professionellen Antworten",
        "Schweizer Spezifika nicht vergessen: TWINT, Kantonsfeiertage, Mehrsprachigkeit, local.ch",
        "GBP-Daten fliessen 2026 direkt in KI-Antworten ein — Pflege wirkt auf zwei Fronten gleichzeitig",
      ],
    },
    { type: "richText", html: "<p><strong>Quellenangaben</strong></p>" },
    {
      type: "richText",
      html: '<ul><li>HSLU / Localsearch (2025): KMU Digital Pulse — 48 % vollständige GBP, 36 % mit Website. localsearch.ch</li><li>Google: Vollständige Profile erhalten 70 % mehr Besuche. <a href="https://support.google.com/business/answer/10515606">support.google.com/business</a></li><li>Google: Posts werden nach 6 Monaten archiviert. <a href="https://support.google.com/business/answer/7662907">support.google.com/business</a></li><li>Netzwoche (2022): 99 % lesen Online-Bewertungen vor einem Kauf (Umfrage von Xeit, rund 1000 Teilnehmende). <a href="https://www.netzwoche.ch/news/2022-11-10/onlinebewertungen-gewinnen-an-relevanz-fuer-kaufentscheidungen">netzwoche.ch</a></li><li>digital lokal (2025): Durchschnittlich 63 Google-Bewertungen pro Schweizer Unternehmen. digital-lokal.ch</li><li>firmafinden.ch (2025): Fallstudie Coiffeurbetrieb Seefeld: +38 % Anrufe, +50 % Routen nach 7–10 Wochen.</li></ul>',
    },
  ],
} satisfies IBlog
