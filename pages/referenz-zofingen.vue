<script setup lang="ts">
  import { ref } from "vue"
  import { definePageMeta, useHead } from "#imports"
  import BexoFooter from "~/components/bexo/BexoFooter.vue"
  import BexoPageShell from "~/components/bexo/BexoPageShell.vue"
  import ReferenzZofingenMobile from "~/components/bexo/mobile/ReferenzZofingenMobile.vue"
  import { useCanvasScale } from "~/composables/useCanvasScale"
  import { useMarketingPageSeo } from "~/composables/useMarketingPageSeo"
  import { BEXO_CTA_TERMIN } from "~/constants/bexoNav"

  definePageMeta({ layout: false })

  const canvasRef = ref<HTMLElement | null>(null)
  useCanvasScale(canvasRef)

  const IMG = "/images/referenz-zofingen"
  const ARTICLE = "/wissen/zofingen-treuhand-seo-fallstudie-organische-besucher"

  useHead({
    title: "Referenz Zofingen Treuhand: mehr Mandate über Google",
    titleTemplate: null,
    htmlAttrs: { lang: "de-CH" },
  })

  useMarketingPageSeo({
    path: "/referenz-zofingen",
    title: "Referenz Zofingen Treuhand: mehr Mandate über Google",
    description:
      "Case Study: Wie Zofingen Treuhand AG mit Bexolutions organische SEO-Besucher und neue Mandanten gewonnen hat.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Referenz Zofingen Treuhand", path: "/referenz-zofingen" },
    ],
  })

  const navLinks = [
    { l: "Über uns", to: "/ueber-uns" },
    { l: "Leistungen", to: "/leistungen" },
    { l: "Wissen", to: "/wissen" },
    { l: "Treuhänder", to: "/treuhaender" },
  ]

  // ---- Results grid (2 x 3) ----
  // Figures and periods as given in the design (Nov. 2024 – July 2026).
  const cells = [
    {
      left: 0,
      top: 1269,
      right: 29,
      label: "mehr Klicks pro Monat",
      value: "+200%",
    },
    {
      left: 504,
      top: 1269,
      right: 25,
      label: "mehr Google-Impressionen",
      value: "+302%",
    },
    {
      left: 1008,
      top: 1269,
      right: 38,
      label: "Sitzungen aus der Google-Suche",
      value: "5'394",
    },
    {
      left: 0,
      top: 1612,
      right: 29,
      label: "Google-Rankings (Kernbegriffe)",
      value: "Top 3",
    },
    { left: 504, top: 1612, right: 25, label: "Messzeitraum", value: "21 Mt." },
    {
      left: 1008,
      top: 1612,
      right: 38,
      label: "Zeitraum der Mehranfragen laut Kunde",
      value: "16 Mt.",
    },
  ]

  // ---- Massnahmen cards ----
  const cards = [
    {
      left: 120,
      top: 3131,
      title: "SEO-Content-Strategie",
      body: "Auf Basis einer Keyword-Recherche eine thematische Content-Strategie, ausgerichtet auf die Suchanfragen potenzieller Mandanten. Schwerpunkte waren Steuer- und Immobilienthemen sowie Buchhaltung für KMU.",
    },
    {
      left: 554,
      top: 3131,
      title: "Fachbeiträge mit fachlicher Prüfung",
      body: "Tiefgründige, SEO-optimierte Fachbeiträge, recherchiert und getextet von unserem Team. Philippe Bally prüfte fachlich, wir übernahmen Publikation und technische Optimierung.",
    },
    {
      left: 988,
      top: 3131,
      title: "Google Unternehmensprofil",
      body: "Neuausrichtung mit korrekten Kategorien, vollständigen Leistungsbeschreibungen, professionellen Fotos, regelmässigen Beiträgen und Unterstützung beim Bewertungsmanagement.",
    },
    {
      left: 335,
      top: 3513,
      title: "Lokale Sichtbarkeit",
      body: "Einträge in Schweizer Verzeichnissen für konsistente Daten und lokale Signale. Aufbau von Verweisen über Branchenverzeichnisse und relevante lokale Quellen.",
    },
    {
      left: 769,
      top: 3513,
      title: "KI-Sichtbarkeit",
      body: "Strukturierung der Inhalte mit klaren Antwortblöcken und strukturierten Daten, damit KI-Systeme sie gut lesen können. Das Erscheinen in KI-Antworten messen wir als Einschätzung und garantieren es nicht.",
    },
  ]
</script>

<template>
  <BexoPageShell>
    <template #mobile>
      <ReferenzZofingenMobile />
    </template>
    <template #desktop>
      <div ref="canvasRef" class="canvas">
        <!-- ============================= NAV (light) ============================= -->
        <header
          class="absolute"
          style="left: 0; top: 0; width: 1512px; height: 180px; z-index: 20"
        >
          <a href="/" aria-label="Bexolutions Startseite">
            <span
              class="nav-logo absolute"
              style="left: 120px; top: 64px; width: 107px; height: 107px"
            ></span>
          </a>
          <nav
            class="absolute flex items-center"
            style="left: 572px; top: 95px; height: 44px; gap: 24px"
          >
            <a
              v-for="n of navLinks"
              :key="n.l"
              :href="n.to"
              class="text-[16px] font-medium leading-5 text-[#0e2138] transition hover:opacity-70"
            >
              {{ n.l }}
            </a>
          </nav>
          <div
            class="absolute flex items-center"
            style="left: 993px; top: 95px; gap: 10px"
          >
            <a href="/kontakt" class="btn-navy" style="width: 153px">Kontakt</a>
            <a
              :href="BEXO_CTA_TERMIN.href"
              class="btn-primary"
              style="width: 229px"
            >
              Gespräch buchen
            </a>
          </div>
        </header>

        <!-- faint background wordmark -->
        <span
          class="nav-wordmark absolute"
          style="left: 120px; top: 252px; width: 1272px; height: 108px"
        ></span>

        <!-- ============================= HERO ============================= -->
        <!-- navy card -->
        <section
          class="absolute overflow-hidden rounded-[24px] bg-[#0e2138]"
          style="left: 115px; top: 470px; width: 627px; height: 633px"
        >
          <div
            class="absolute left-0 flex w-full items-center justify-center gap-[8px]"
            style="top: 75px"
          >
            <span
              class="block h-[7px] w-[7px] rounded-full bg-[#bde0fe]"
            ></span>
            <span class="text-[14px] font-medium leading-5 text-white">
              Kundenfallstudie
            </span>
          </div>
          <div
            role="heading"
            aria-level="1"
            class="absolute text-center text-[32px] font-semibold leading-[45px] text-white"
            style="left: 24px; top: 123px; width: 579px"
          >
            Zofingen Treuhand AG.
            <br />
            Mehr Anfragen über Google,
            <br />
            Team verstärkt.
          </div>
          <p
            class="absolute text-center text-[18px] font-normal leading-[25px] text-white"
            style="left: 88px; top: 286px; width: 451px"
          >
            Inhabergeführtes Treuhandbüro für Privatkunden und KMU in der Region
            Zofingen, Kanton Aargau. Bexolutions unterstützt mit SEO-Content,
            Google Unternehmensprofil und lokaler Sichtbarkeit.
          </p>
          <div
            class="absolute left-0 flex w-full items-center justify-center gap-[8px]"
            style="top: 540px"
          >
            <span
              class="grid h-[18px] w-[18px] place-items-center rounded-[4px] bg-[#bde0fe] text-[11px] text-[#0e2138]"
            >
              ✓
            </span>
            <span class="text-[16px] font-normal leading-[18px] text-white">
              Aktive Zusammenarbeit
            </span>
          </div>
        </section>
        <!-- team photo -->
        <div
          class="absolute overflow-hidden rounded-[24px]"
          style="left: 765px; top: 470px; width: 627px; height: 633px"
        >
          <NuxtImg
            :src="`${IMG}/hero-team.jpg`"
            class="h-full w-full object-cover"
            alt="Team der Zofingen Treuhand AG"
          />
        </div>

        <!-- ============================= RESULTS GRID ============================= -->
        <div
          class="absolute flex items-center gap-[8px]"
          style="left: 1102px; top: 1201px"
        >
          <span class="block h-[7px] w-[7px] rounded-full bg-[#bde0fe]"></span>
          <span class="text-[16px] font-medium leading-[21px] text-[#0e2138]">
            Die Resultate auf einen Blick
          </span>
        </div>
        <div
          v-for="c of cells"
          :key="c.label"
          class="absolute"
          :style="{
            left: c.left + 'px',
            top: c.top + 'px',
            width: '504px',
            height: '343px',
            border: '0.5px solid rgba(0,0,0,0.35)',
          }"
        >
          <span
            class="absolute text-right text-[18px] font-medium leading-[24px] tracking-[-0.54px] text-black"
            :style="{ top: '40px', right: c.right + 'px', left: '44px' }"
          >
            {{ c.label }}
          </span>
          <span
            class="absolute text-right text-[100px] font-semibold leading-none tracking-[-5px] text-[#13315c]"
            :style="{ bottom: '40px', right: c.right + 'px', left: 0 }"
          >
            {{ c.value }}
          </span>
        </div>
        <p
          class="absolute text-center text-[15px] font-normal leading-[22px] text-[#596b80]"
          style="left: 277px; top: 1991px; width: 958px"
        >
          Unsere Messung bei Zofingen Treuhand AG, Kanton Aargau. Messzeitraum
          November 2024 bis Juli 2026. Klicks pro Monat: November 2024 bis
          Februar 2026. Organische Sitzungen: Februar bis Juli 2026. Quelle
          Google Search Console und Google Analytics. Die Zahlen sind Messwerte
          dieser Website und kein Versprechen für andere Websites. Das Zitat
          unten ist die Aussage des Kunden.
        </p>

        <!-- ============================= TESTIMONIAL ============================= -->
        <div
          class="absolute overflow-hidden rounded-[24px]"
          style="left: 120px; top: 2191px; width: 620px; height: 630px"
        >
          <NuxtImg
            :src="`${IMG}/testimonial.jpg`"
            class="h-full w-full object-cover"
            alt="Philippe Bally, Inhaber der Zofingen Treuhand AG"
          />
        </div>
        <section
          class="absolute overflow-hidden rounded-[24px] bg-[#f9f9f9]"
          style="left: 765px; top: 2191px; width: 627px; height: 630px"
        >
          <div
            class="absolute left-0 flex w-full items-center justify-center gap-[8px]"
            style="top: 101px"
          >
            <span
              class="block h-[7px] w-[7px] rounded-full bg-[#bde0fe]"
            ></span>
            <span class="text-[16px] font-medium leading-[21px] text-[#0e2138]">
              Testimonial
            </span>
          </div>
          <p
            class="absolute text-center text-[18px] font-normal italic leading-[26px] text-black"
            style="left: 72px; top: 161px; width: 483px"
          >
            «Wir haben Bexolutions mit der Optimierung unserer digitalen
            Sichtbarkeit beauftragt. Die Anzahl der Anfragen über unsere Website
            und unser Google-Unternehmensprofil hat sich in den vergangenen 16
            Monaten substanziell erhöht. Wir mussten infolgedessen unser Team
            personell verstärken, um die zusätzlichen Mandate ordnungsgemäss
            bearbeiten zu können. Die Zusammenarbeit verläuft strukturiert und
            die Ergebnisse sind äusserst zufriedenstellend. Bexolutions versteht
            die Anforderungen eines Treuhandbüros und setzt die vereinbarten
            Massnahmen zuverlässig um. Wir können die Zusammenarbeit
            uneingeschränkt empfehlen.»
          </p>
          <p
            class="absolute left-0 w-full text-center text-[16px] font-medium leading-[23px] text-black"
            style="top: 509px"
          >
            — Philippe Bally, Zofingen Treuhand AG
          </p>
        </section>

        <!-- ============================= MASSNAHMEN ============================= -->
        <p
          class="absolute text-[18px] font-semibold leading-[22px] text-[#0e2138]"
          style="left: 120px; top: 2949px"
        >
          Die Massnahmen
        </p>
        <h2
          class="absolute text-[30px] font-semibold leading-[36px] text-[#0e2138]"
          style="left: 120px; top: 2987px; width: 1021px"
        >
          SEO, Google Unternehmensprofil und
          <br />
          lokale Sichtbarkeit, konkret umgesetzt.
        </h2>
        <div
          v-for="(card, i) of cards"
          :key="card.title"
          class="absolute rounded-[30px] border border-[#cbc3c3] bg-[#f9f9f9]"
          :style="{
            left: card.left + 'px',
            top: card.top + 'px',
            width: '408px',
            height: '330px',
          }"
        >
          <span
            class="absolute text-[32px] font-semibold leading-[45px] text-[#0e2138]"
            style="left: 40px; top: 27px"
          >
            {{ i + 1 }}
          </span>
          <div class="absolute" style="left: 40px; top: 85px; width: 328px">
            <h3 class="text-[20px] font-semibold leading-[28px] text-[#0e2138]">
              {{ card.title }}
            </h3>
            <p class="mt-[7px] text-[16px] leading-[24px] text-[#0e2138]">
              {{ card.body }}
            </p>
          </div>
        </div>

        <!-- ============================= DARK — MEANING ============================= -->
        <section
          class="absolute overflow-hidden"
          style="left: 0; top: 3951px; width: 1512px; height: 390px"
        >
          <NuxtImg
            :src="`${IMG}/dark-bg.jpg`"
            class="absolute inset-0 h-full w-full object-cover object-[50%_80%]"
            alt="Dunkler Hintergrund — Bedeutung der Fallstudie-Zahlen"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.83)"
          ></div>
          <h2
            class="absolute text-[30px] font-semibold leading-[36px] text-white"
            style="left: 120px; top: 100px; width: 1022px"
          >
            Was die Zahlen für das Treuhandbüro bedeuten.
          </h2>
          <div
            class="absolute text-[18px] font-medium leading-[22px] text-white"
            style="left: 120px; top: 168px; width: 903px"
          >
            <p>
              Mehr Klicks und mehr Impressionen sind kein Selbstzweck.
              Entscheidend ist, was daraus wird.
            </p>
            <p class="mt-[22px]">
              Philippe Bally schildert, dass die Anfragen über Website und
              Google-Unternehmensprofil gestiegen sind und das Team deshalb
              verstärkt werden musste. Das ist für ein Treuhandbüro das
              Ergebnis, das zählt.
            </p>
            <!-- Not in the Figma frame: the sitemap asks for this link. -->
            <a
              :href="ARTICLE"
              class="mt-[22px] inline-block underline underline-offset-4 transition hover:opacity-80"
            >
              Zum Fachbeitrag über diese Fallstudie
            </a>
          </div>
        </section>

        <!-- ============================= CTA BANNER ============================= -->
        <div
          class="absolute overflow-hidden"
          style="left: 0; top: 4341px; width: 1512px; height: 644px"
        >
          <div
            class="absolute"
            style="
              left: 833px;
              top: -402px;
              width: 773px;
              height: 773px;
              background: radial-gradient(
                closest-side,
                rgba(189, 224, 254, 0.82) 0%,
                rgba(189, 224, 254, 0) 100%
              );
            "
          ></div>
        </div>
        <section
          class="absolute overflow-hidden rounded-[109px]"
          style="left: 72px; top: 4445px; width: 1371px; height: 434px"
        >
          <NuxtImg
            :src="`${IMG}/cta-bg.jpg`"
            class="absolute inset-0 h-full w-full object-cover"
            alt="CTA — mehr Anfragen für Ihr Treuhandbüro"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.7)"
          ></div>
          <h2
            class="absolute left-0 w-full text-center text-[30px] font-semibold leading-[36px] text-white"
            style="top: 93px"
          >
            Mehr Anfragen für Ihr Treuhandbüro?
          </h2>
          <p
            class="absolute left-1/2 -translate-x-1/2 text-center text-[18px] font-normal leading-[25px] text-white"
            style="top: 151px; width: 634px"
          >
            Diese Fallstudie zeigt unsere Methode an einem Beispiel. Dieselbe
            Methode wenden wir für Treuhandbüros in der Deutschschweiz an. Die
            Resultate sind Messwerte dieser Website und kein Versprechen.
            Verantwortlich für Strategie und Umsetzung: Balaram Furrer,
            Geschäftsführer und Marketingexperte.
          </p>
          <div
            class="absolute left-1/2 flex -translate-x-1/2 items-center gap-[22px]"
            style="top: 298px"
          >
            <a
              :href="BEXO_CTA_TERMIN.href"
              class="btn-primary"
              style="width: 317px"
            >
              20 Minuten Gespräch buchen
            </a>
            <a
              href="/leistungen"
              class="btn-outline-white"
              style="width: 376px"
            >
              Mehr über unsere Treuhand-Methode
            </a>
          </div>
        </section>

        <BexoFooter :top="4985" />
      </div>
    </template>
  </BexoPageShell>
</template>

<style scoped>
  .bexo {
    font-family: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
    background: #ffffff;
  }
  .canvas {
    position: relative;
    width: 1512px;
    height: 5639px;
    flex: none;
    background: #ffffff;
  }
  .nav-logo {
    background-color: #0e2138;
    -webkit-mask: url("/images/startseite/logo-mark.png") center / contain
      no-repeat;
    mask: url("/images/startseite/logo-mark.png") center / contain no-repeat;
  }
  .nav-wordmark {
    background-color: #eef2f5;
    -webkit-mask: url("/images/startseite/wordmark.png") center / contain
      no-repeat;
    mask: url("/images/startseite/wordmark.png") center / contain no-repeat;
  }

  .btn-primary,
  .btn-navy,
  .btn-outline-white {
    display: inline-grid;
    place-items: center;
    height: 44px;
    border-radius: 9999px;
    font-size: 16px;
    font-weight: 500;
    line-height: 20px;
    text-align: center;
    transition:
      filter 0.15s ease,
      background 0.15s ease;
    white-space: nowrap;
  }
  .btn-primary {
    background: #bde0fe;
    color: #0e2138;
  }
  .btn-primary:hover {
    filter: brightness(0.96);
  }
  .btn-navy {
    background: #13315c;
    color: #ffffff;
  }
  .btn-navy:hover {
    filter: brightness(1.1);
  }
  .btn-outline-white {
    background: transparent;
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.6);
  }
  .btn-outline-white:hover {
    background: rgba(255, 255, 255, 0.1);
  }
</style>
