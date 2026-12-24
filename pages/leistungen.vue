<script setup lang="ts">
  import { computed, nextTick, onMounted, ref } from "vue"
  import { definePageMeta, useHead } from "#imports"
  import BexoFooter from "~/components/bexo/BexoFooter.vue"
  import BexoPageShell from "~/components/bexo/BexoPageShell.vue"
  import LeistungenMobile from "~/components/bexo/mobile/LeistungenMobile.vue"
  import BackgroundMedia from "~/components/media/BackgroundMedia.vue"
  import { useCanvasScale } from "~/composables/useCanvasScale"
  import { useMarketingPageSeo } from "~/composables/useMarketingPageSeo"
  import { BEXO_FOOTER_H } from "~/constants/bexoFooter"
  import { BEXO_CTA_ANALYSE, BEXO_CTA_TERMIN } from "~/constants/bexoNav"
  import { BEXO_VIDEOS } from "~/constants/bexoVideos"

  definePageMeta({ layout: false })

  const canvasRef = ref<HTMLElement | null>(null)
  const faqListRef = ref<HTMLElement | null>(null)
  useCanvasScale(canvasRef)

  const IMG = "/images/leistungen"
  const UB = "/images/ueber-uns"
  const HOME = "/images/startseite"

  useHead({
    title: "Leistungen: Website, SEO, LinkedIn und Ansprache für KMU",
    titleTemplate: null,
    htmlAttrs: { lang: "de-CH" },
  })

  useMarketingPageSeo({
    path: "/leistungen",
    title: "Leistungen: Website, SEO, LinkedIn und Ansprache für KMU",
    description:
      "SEO, Local SEO, Content und KI-Sichtbarkeit: Die Leistungen von Bexolutions für Schweizer KMU im Kanton Aargau und DACH.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Leistungen", path: "/leistungen" },
    ],
  })

  const navLinks = [
    { l: "Über uns", to: "/ueber-uns" },
    { l: "Leistungen", to: "/leistungen" },
    { l: "Wissen", to: "/wissen" },
    { l: "Treuhänder", to: "/treuhaender" },
  ]

  const BLUE_GLOW = "rgba(189, 224, 254, 0.41)"
  const PINK_GLOW = "rgba(255, 238, 244, 0.41)"

  // "From" prices (confirmed 24 Dec 2026): every pillar shows its package price.
  // The lists of pillars 1 to 3 name only what the price list includes at the
  // price shown (price list of 18 Dec 2026). `note` keeps a pillar apart from
  // the smaller single offer (the website alone, SEO und GEO alone) or names
  // the setup fee.
  // Pillar 4 covers one channel; a second one is priced in the offer.
  const saeulen = [
    {
      top: 1302,
      h: 575,
      bg: "#ffffff",
      glow: { left: 231, top: 95, color: PINK_GLOW },
      title: "Säule 1 · Fundament · ab CHF 5'490 einmalig",
      note: "Im Fundament ist die Einrichtung des Google Unternehmensprofils und von LinkedIn enthalten. Die Website allein gibt es ab CHF 4'997.",
      sub: "Eine Website, die Besucher versteht und zur Anfrage führt.",
      body: "Eine unklare Website kostet täglich Anfragen. Wir bauen Websites, die erklären, was Sie lösen, und den nächsten Schritt klar machen. Google Unternehmensprofil, LinkedIn und Messung gehören als Fundament dazu. Die Gratis Website-Analyse zeigt den Start.",
      forWho:
        "Für inhabergeführte KMU, deren Website heute kaum Anfragen bringt und die eine klare Basis wollen.",
      bullets: [
        "Gratis Website-Analyse als Start, mit klarer Reihenfolge",
        "Website-Aufbau nach StoryBrand",
        "Schnelle Website mit Nuxt und Orbitype",
        "Technik und Messung für Google eingerichtet",
        "Kontaktwege, die zur Anfrage führen",
        "Google- und LinkedIn-Profil eingerichtet",
      ],
    },
    {
      top: 1817,
      h: 603,
      bg: "#f8f8f8",
      glow: { left: 216, top: 40, color: BLUE_GLOW },
      title: "Säule 2 · Sichtbarkeit · ab CHF 1'890 pro Monat",
      note: "Die Säule Sichtbarkeit ist das vollständige System. SEO und GEO allein gibt es ab CHF 1'500 pro Monat.",
      sub: "Gefunden werden bei Google, in Maps und in KI-Antworten.",
      body: "Wer in Ihrer Region sucht, entscheidet oft in Sekunden. Wir veröffentlichen laufend Inhalte, pflegen Ihr Google Unternehmensprofil und Ihre Verzeichniseinträge und antworten auf Bewertungen. So kann Ihr Unternehmen bei Google, in Maps und in KI-Antworten besser gefunden werden. Garantieren können wir das nicht.",
      forWho:
        "Für KMU mit regionaler Kundensuche, die mehr Anrufe, Anfragen und Laufkundschaft über Google gewinnen wollen.",
      bullets: [
        "Laufend Artikel, Google- und LinkedIn-Beiträge",
        "Inhalte, die auch KI-Assistenten gut verstehen",
        "Google-Profil überarbeitet und gepflegt",
        "Über 30 Einträge in Verzeichnissen und Karten",
        "Antworten auf Bewertungen und Vorlage für neue",
        "Report und persönliche Besprechung jeden Monat",
        "Laufzeit mindestens 12 Monate",
      ],
    },
    {
      top: 2360,
      h: 575,
      bg: "#ffffff",
      glow: { left: 231, top: 95, color: PINK_GLOW },
      title: "Säule 3 · Botschaft und Beweis · ab CHF 2'990 einmalig",
      sub: "Inhalte, die Vertrauen aufbauen\nund gefunden werden.",
      body: "Interessenten wollen wissen, ob Sie ihr Problem wirklich lösen. Eine klare Botschaft erklärt, was Sie lösen. Fachbeiträge und eine Fallstudie belegen es mit Beispielen. Das ist ein einmaliger Aufbau. Laufende Inhalte gehören zur Säule Sichtbarkeit.",
      forWho:
        "Für Dienstleister mit erklärungsbedürftigem Angebot, die als Fachleute ihrer Branche wahrgenommen werden und über Suche und Empfehlung neue Anfragen gewinnen wollen.",
      bullets: [
        "Botschaft nach StoryBrand, als Dokument für Sie",
        "Zwei vertiefte Fachbeiträge mit Interview",
        "Eine Fallstudie, mit Freigabe Ihres Kunden",
        "Report während drei Monaten",
        "Foto und Video als optionale Ergänzung",
      ],
    },
    {
      top: 2851,
      h: 527,
      bg: "#ffffff",
      glow: { left: 231, top: 95, color: PINK_GLOW },
      title: "Säule 4 · Aktive Ansprache · ab CHF 1'490 pro Monat",
      note: "Einrichtung CHF 497 einmalig.",
      sub: "Passende Kunden direkt ansprechen.",
      body: "Sobald Website und Inhalte tragen, gehen wir auf passende Kunden zu, per LinkedIn oder E-Mail, mit nachvollziehbarer Herkunft der Kontakte. Jede Ansprache wird auf Zielkunde, Branche und Situation abgestimmt und vor dem Versand freigegeben. Umfang und Takt richten sich nach Markt, Zielgruppe und Aufgabe. Den zweiten Kanal gibt es zum Festpreis in der Offerte.",
      forWho:
        "Für Kunden, deren Fundament steht und die gezielt neue Gespräche gewinnen wollen.",
      bullets: [
        "Zielkunden und Ansprache gemeinsam festlegen",
        "Ein Kanal, LinkedIn oder E-Mail",
        "Nachrichten nur mit Ihrer Freigabe",
        "Kontakte mit klarer Herkunft",
        "Termine mit passenden Interessenten als Ziel",
        "Report mit Antworten und Terminen",
      ],
    },
  ]

  const flow = [
    { label: "Fundament", w: 758, top: 329 },
    { label: "Sichtbarkeit", w: 726, top: 491 },
    { label: "Botschaft und Beweis", w: 744, top: 653 },
    { label: "Aktive Ansprache", w: 562, top: 815 },
  ]

  const darkCards = [
    {
      title: "Preise im Voraus,\nkeine Überraschungen",
      body: "Sie kennen den Preis vor dem Start. Der genaue Preis hängt von Ausgangslage, Umfang und Markt ab. Benötigte Lizenzen werden vor dem Start ausgewiesen. Kein Stundenhonorar.",
      left: 131,
    },
    {
      title: "Ein persönlicher\nAnsprechpartner",
      body: "Unser Team begleitet Sie von der ersten Analyse bis zu den laufenden Resultaten. Sie erklären einmal, wir setzen um.",
      left: 565,
    },
    {
      title: "Messung und Report, verständlich erklärt",
      body: "Sie sehen Klicks, Rankings, Anfragen und Antworten in einfachen Zahlen, mit Empfehlung für den nächsten Schritt. Der Rhythmus richtet sich nach Säule und Umfang.",
      left: 999,
    },
  ]

  const caseStats = [
    {
      value: "+200%",
      label: "mehr Klicks pro Monat",
      left: -19,
      w: 400,
      padRight: 26,
      labelW: 127,
    },
    {
      value: "+302%",
      label: "mehr Google-Impressionen",
      left: 381,
      w: 378,
      padRight: 24,
      labelW: 226,
    },
    {
      value: "5'394",
      label: "Sitzungen aus der Google-Suche",
      left: 759,
      w: 375,
      padRight: 32,
      labelW: 179,
    },
    {
      value: "Top 3",
      label: "Google-Rankings (Kernbegriffe)",
      left: 1134,
      w: 390,
      padRight: 46,
      labelW: 247,
    },
  ]

  const faqs = [
    {
      q: "Müssen wir alle Leistungen auf einmal beauftragen?",
      a: "Nein. Wir starten dort, wo Ihr grösster Hebel liegt, das zeigt die Gratis Website-Analyse. Viele Kunden beginnen mit dem Fundament und erweitern Schritt für Schritt. Einzelne Leistungen sind möglich, wenn sie sinnvoll auf Ihrer Ausgangslage aufbauen.",
    },
    {
      q: "Was ist der Unterschied zwischen SEO und Sichtbarkeit in KI-Antworten?",
      a: "SEO optimiert für Rankings und Klicks bei Google. Bei KI-Antworten geht es darum, dass Systeme wie ChatGPT, Perplexity oder Google AI Mode Ihre Inhalte gut verstehen und nutzen können. Erwähnungen garantiert niemand. Gute Inhalte helfen bei beidem.",
    },
    {
      q: "Wie unterscheidet sich Bexolutions von einer klassischen Webdesign-Agentur?",
      a: "Eine Webdesign-Agentur liefert oft eine Website und ist dann weg. Wir bauen ein System entlang der Customer Journey, vom Gefundenwerden über das Überzeugen bis zur Anfrage. Klare Verantwortung, klare Messung, klare nächste Schritte.",
    },
    {
      q: "Wie lange dauert es, bis ich Resultate sehe?",
      a: "Das hängt von Branche, Ausgangslage und Wettbewerb ab. Zeiträume nennen wir nach der Gratis Website-Analyse. Ein Beispiel ist Zofingen Treuhand AG mit +200% Klicks pro Monat von November 2024 bis Februar 2026 und verstärktem Team.",
    },
    {
      q: "Brauche ich ein Werbebudget für Google Ads?",
      a: "Nicht am Anfang. Zuerst sorgen wir dafür, dass Ihre Website und Ihr Google-Profil gefunden werden und überzeugen. Google Ads können später dazukommen, wenn das Fundament steht. Das Werbebudget läuft direkt über Ihr Google-Konto.",
    },
    {
      q: "Kann Bexolutions auch grössere Projekte wie App-Entwicklung übernehmen?",
      a: "Ja. Für App- und Softwareentwicklung sowie skaliertes Performance-Marketing arbeiten wir mit spezialisierten Partnern zusammen. Bexolutions koordiniert das Projekt mit klarer Verantwortung für Sie.",
    },
    {
      q: "Kann mein LinkedIn-Profil durch aktive Ansprache Schaden nehmen?",
      a: "Wir arbeiten mit klaren Zielkunden, abgestimmter Ansprache und Freigabe vor dem Versand. Umfang und Takt richten sich nach Markt, Zielgruppe und Aufgabe. Ihr Profil und Ihre Reputation stehen vor Geschwindigkeit. Wenn etwas nicht zu Ihrem Markt oder Ihrer Stimme passt, senden wir es nicht.",
    },
  ]

  const FAQ_SECTION_TOP = 5902
  const FAQ_LIST_TOP = 206
  const GAP_AFTER_FAQ = 85
  const TREU_SECTION_H = 524
  const CTA_SECTION_H = 679

  const faqSectionH = ref(1502)
  const treuTop = computed(
    () => FAQ_SECTION_TOP + faqSectionH.value + GAP_AFTER_FAQ,
  )
  const ctaTop = computed(() => treuTop.value + TREU_SECTION_H)
  const footerTop = computed(() => ctaTop.value + CTA_SECTION_H)
  const canvasH = computed(() => footerTop.value + BEXO_FOOTER_H)

  function updateFaqHeight() {
    const list = faqListRef.value
    if (!list) return
    faqSectionH.value = FAQ_LIST_TOP + list.offsetHeight
  }

  function onFaqToggle() {
    nextTick(updateFaqHeight)
  }

  onMounted(() => {
    nextTick(updateFaqHeight)
  })
</script>

<template>
  <BexoPageShell>
    <template #mobile>
      <LeistungenMobile />
    </template>
    <template #desktop>
      <div ref="canvasRef" class="canvas" :style="{ height: canvasH + 'px' }">
        <!-- ============================= NAV (light) ============================= -->
        <header
          class="absolute"
          style="left: 0; top: 0; width: 1512px; height: 180px"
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

        <!-- ============================= HERO ============================= -->
        <section
          class="absolute overflow-hidden rounded-[120px]"
          style="left: 71px; top: 237px; width: 1361px; height: 485px"
        >
          <BackgroundMedia
            :poster="`${UB}/leistungen-hero-bg.jpg`"
            :video="BEXO_VIDEOS.leistungenHero"
            poster-alt="Bexolutions Leistungen — Marketing und SEO für KMU"
            class="absolute inset-0 h-full w-full"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.75)"
          ></div>
          <div
            role="heading"
            aria-level="1"
            class="absolute text-[40px] font-semibold leading-[48px] text-white"
            style="left: 114px; top: 104px; width: 858px"
          >
            SEO, Website und Google Sichtbarkeit
            <br />
            als ein System, das zu Anfragen führt.
          </div>
          <p
            class="absolute text-[20px] font-normal leading-[28px] text-white"
            style="left: 114px; top: 222px; width: 773px"
          >
            Wir liefern kein Menü an Einzelleistungen. Wir bauen mit Ihnen ein
            System, das Interessenten findet, überzeugt und zur Anfrage führt.
            Start ist die Gratis Website-Analyse. Klare Verantwortung, Preis vor
            Start klar.
          </p>
          <div
            class="absolute flex items-center"
            style="left: 114px; top: 328px; gap: 22px"
          >
            <a
              :href="BEXO_CTA_ANALYSE.href"
              class="btn-primary"
              style="width: 331px"
            >
              {{ BEXO_CTA_ANALYSE.label }}
            </a>
            <a href="/referenz-zofingen" class="btn-navy" style="width: 193px">
              Zur Fallstudie
            </a>
          </div>
        </section>

        <!-- ============================= INTRO ============================= -->
        <p
          class="absolute text-center text-[28px] font-normal leading-[38px] text-[#0e2138]"
          style="left: 349px; top: 806px; width: 816px"
        >
          Wir decken ab, was inhabergeführte KMU in der Deutschschweiz brauchen,
          um gefunden zu werden und Anfragen zu gewinnen, von der Website über
          Suchmaschinenoptimierung bis zur aktiven Ansprache. Sie starten
          einzeln oder als Ganzes.
        </p>

        <!-- ============================= PILLARS HEADING ============================= -->
        <section
          class="absolute rounded-t-[60px] bg-[#f8f8f8]"
          style="left: 0; top: 1038px; width: 1512px; height: 395px"
        >
          <div
            class="glow absolute"
            :style="{
              left: '120px',
              top: '64px',
              width: '1144px',
              height: '268px',
              '--glow': BLUE_GLOW,
            }"
          ></div>
          <span
            class="absolute grid place-items-center rounded-[20px] bg-[#ffeef4] text-[20px] font-normal leading-[28px] tracking-[0.4px] text-black"
            style="left: 120px; top: 97px; width: 208px; height: 48px"
          >
            Was wir für Sie tun
          </span>
          <h2
            class="absolute text-[40px] font-semibold leading-[50px] text-[#0e2138]"
            style="left: 120px; top: 161px; width: 846px"
          >
            Vier Säulen, ein Ziel. Die passende Anfrage.
          </h2>
        </section>

        <!-- ============================= SÄULEN ============================= -->
        <section
          v-for="s of saeulen"
          :key="s.title"
          class="absolute rounded-t-[60px]"
          :style="{
            left: 0,
            top: s.top + 'px',
            width: '1512px',
            height: s.h + 'px',
            background: s.bg,
          }"
        >
          <div
            class="glow absolute"
            :style="{
              left: s.glow.left + 'px',
              top: s.glow.top + 'px',
              width: '949px',
              height: '451px',
              '--glow': s.glow.color,
            }"
          ></div>
          <h2
            class="absolute text-[40px] font-semibold leading-[50px] text-[#0e2138]"
            style="left: 115px; top: 77px; width: 1200px"
          >
            {{ s.title }}
          </h2>
          <p
            v-if="s.note"
            class="absolute text-[20px] font-normal leading-[28px] text-black"
            style="left: 115px; top: 135px; width: 1282px"
          >
            {{ s.note }}
          </p>
          <!-- left column -->
          <div
            class="absolute"
            :style="{
              left: '115px',
              top: s.note ? '183px' : '159px',
              width: '624px',
            }"
          >
            <h3
              class="w-[600px] whitespace-pre-line text-[32px] font-semibold leading-[40px] text-[#0e2138]"
            >
              {{ s.sub }}
            </h3>
            <p
              class="mt-[20px] text-[20px] font-normal leading-[28px] tracking-[0.4px] text-black"
            >
              {{ s.body }}
            </p>
            <p
              class="mt-[20px] w-[559px] text-[16px] font-semibold leading-[22px] tracking-[0.3px] text-black"
            >
              {{ s.forWho }}
            </p>
          </div>
          <!-- checklist card -->
          <div
            class="absolute rounded-[20px] border border-[#8b8b8b] p-[20px]"
            :style="{
              left: '809px',
              top: s.note ? '183px' : '159px',
              width: '506px',
              background: `radial-gradient(closest-side, ${PINK_GLOW} 0%, rgba(255, 238, 244, 0) 100%)`,
            }"
          >
            <h3 class="text-[28px] font-semibold leading-[35px] text-[#0e2138]">
              Was konkret enthalten ist
            </h3>
            <div class="my-[16px] h-px w-[334px] bg-black/40"></div>
            <ul class="text-[18px] font-normal leading-[25px] text-black">
              <li v-for="(b, bi) of s.bullets" :key="bi" class="flex gap-1">
                <span>•</span>
                <span>{{ b }}</span>
              </li>
            </ul>
          </div>
        </section>

        <!-- ============================= FLOW: KEIN FLICKENTEPPICH ============================= -->
        <section
          class="absolute bg-[#f8f8f8]"
          style="left: 0; top: 3378px; width: 1512px; height: 1024px"
        >
          <h2
            class="absolute text-center text-[32px] font-semibold leading-[45px] tracking-[0.6px] text-black"
            style="left: 0; top: 96px; width: 1512px"
          >
            Kein Flickenteppich. Ein System.
          </h2>
          <p
            class="absolute text-center text-[20px] font-normal leading-[28px] tracking-[0.4px] text-black"
            style="left: 298px; top: 165px; width: 916px"
          >
            Das Fundament macht Ihre Website und Profile bereit. Sichtbarkeit
            bringt Interessenten über Google, Maps und KI-Antworten. Botschaft
            und Beweis schaffen Vertrauen. Aktive Ansprache führt passende
            Kunden ins Gespräch.
          </p>
          <div
            class="glow absolute"
            :style="{
              left: '282px',
              top: '329px',
              width: '949px',
              height: '451px',
              '--glow': BLUE_GLOW,
            }"
          ></div>
          <!-- connectors -->
          <div
            class="absolute bg-[#13315c]/40"
            style="left: 755px; top: 420px; width: 1px; height: 51px"
          ></div>
          <div
            class="absolute bg-[#13315c]/40"
            style="left: 755px; top: 582px; width: 1px; height: 51px"
          ></div>
          <div
            class="absolute bg-[#13315c]/40"
            style="left: 755px; top: 744px; width: 1px; height: 51px"
          ></div>
          <!-- boxes -->
          <div
            v-for="f of flow"
            :key="f.label"
            class="absolute grid place-items-center rounded-[20px] border border-[#13315c]/50 bg-white text-[28px] font-medium leading-[39px] tracking-[0.6px] text-black"
            :style="{
              left: 756 - f.w / 2 + 'px',
              top: f.top + 'px',
              width: f.w + 'px',
              height: '71px',
            }"
          >
            {{ f.label }}
          </div>
        </section>

        <!-- ============================= DARK CARDS ============================= -->
        <section
          class="absolute overflow-hidden"
          style="left: 0; top: 4402px; width: 1512px; height: 718px"
        >
          <BackgroundMedia
            :poster="`${IMG}/darkcards-bg.jpg`"
            :video="BEXO_VIDEOS.leistungenDarkCards"
            class="absolute inset-0 h-full w-full"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(0, 0, 0, 0.7)"
          ></div>
          <h2
            class="absolute text-[32px] font-semibold leading-[45px] tracking-[0.6px] text-white"
            style="left: 986px; top: 96px; width: 426px"
          >
            Alles aus einer Hand. Preise im Voraus.
          </h2>
          <p
            class="absolute text-[20px] font-normal leading-[28px] tracking-[0.4px] text-white"
            style="left: 986px; top: 206px; width: 426px"
          >
            Kein Stundenhonorar. Keine Überraschungsrechnungen. Keine
            Koordination zwischen drei Agenturen.
          </p>
          <div
            v-for="c of darkCards"
            :key="c.title"
            class="absolute flex flex-col justify-center rounded-[30px] bg-[#ecf6ff] px-[31px]"
            :style="{
              left: c.left + 'px',
              top: '358px',
              width: '408px',
              height: '264px',
            }"
          >
            <h3
              class="whitespace-pre-line text-[24px] font-semibold leading-[34px] text-black"
            >
              {{ c.title }}
            </h3>
            <div class="my-[20px] h-px w-[334px] bg-black/40"></div>
            <p class="text-[16px] font-medium leading-[22px] text-black">
              {{ c.body }}
            </p>
          </div>
        </section>

        <!-- ============================= CASE STUDY ============================= -->
        <h2
          class="absolute text-[40px] font-semibold leading-[56px] tracking-[0.8px] text-black"
          style="left: 115px; top: 5200px; width: 1000px"
        >
          Zofingen Treuhand AG als Beispiel.
        </h2>
        <div
          class="absolute bg-[#0e2138]"
          style="left: 139px; top: 5330px; width: 4px; height: 80px"
        ></div>
        <p
          class="absolute text-[20px] font-normal italic leading-[28px] tracking-[0.4px] text-black"
          style="left: 173px; top: 5301px; width: 971px"
        >
          «Die Anzahl der Anfragen über unsere Website und unser
          Google-Unternehmensprofil hat sich in den vergangenen 16 Monaten
          substanziell erhöht. Wir mussten infolgedessen unser Team personell
          verstärken, um die zusätzlichen Mandate ordnungsgemäss bearbeiten zu
          können.»
        </p>
        <p
          class="absolute text-[20px] font-normal leading-[28px] tracking-[0.4px] text-black"
          style="left: 173px; top: 5410px; width: 971px"
        >
          — Philippe Bally, Zofingen Treuhand AG
        </p>
        <a
          href="/referenz-zofingen"
          class="btn-outline absolute"
          style="left: 1093px; top: 5398px; width: 299px"
        >
          Zur vollständigen Fallstudie
        </a>

        <div
          v-for="s of caseStats"
          :key="s.value"
          class="absolute flex flex-col justify-between border border-black/40"
          :style="{
            left: s.left + 'px',
            top: '5522px',
            width: s.w + 'px',
            height: '256px',
            padding: `22px ${s.padRight}px 36px 30px`,
          }"
        >
          <span
            class="ml-auto text-right text-[20px] font-semibold leading-[30px] tracking-[-0.6px] text-black"
            :style="{ width: s.labelW + 'px' }"
          >
            {{ s.label }}
          </span>
          <span
            class="text-right text-[72px] font-semibold leading-none tracking-[-3.6px] text-[#13315c]"
          >
            {{ s.value }}
          </span>
        </div>

        <p
          class="absolute text-[15px] font-normal leading-[22px] text-[#596b80]"
          style="left: 115px; top: 5803px; width: 1280px"
        >
          Unsere Messung bei Zofingen Treuhand AG, Kanton Aargau. Messzeitraum
          November 2024 bis Juli 2026. Klicks pro Monat: November 2024 bis
          Februar 2026. Organische Sitzungen: Februar bis Juli 2026. Quelle
          Google Search Console und Google Analytics. Das Zitat oben ist die
          Aussage des Kunden.
        </p>

        <!-- ============================= FAQ ============================= -->
        <section
          class="absolute overflow-hidden"
          :style="{
            left: '0',
            top: FAQ_SECTION_TOP + 'px',
            width: '1512px',
            height: faqSectionH + 'px',
          }"
        >
          <div
            class="absolute inset-0"
            style="
              background: linear-gradient(
                180deg,
                rgba(255, 255, 255, 0) 0%,
                rgba(195, 218, 248, 0.4) 37%,
                rgba(255, 255, 255, 0) 73%
              );
            "
          ></div>
          <p
            class="absolute text-center text-[20px] font-normal leading-[28px] tracking-[0.4px] text-[#0e2138]"
            style="left: 439px; top: 0; width: 633px"
          >
            Häufige Fragen
          </p>
          <h2
            class="absolute text-center text-[36px] font-semibold leading-[50px] tracking-[0.72px] text-black"
            style="left: 440px; top: 45px; width: 633px"
          >
            Was KMU-Inhaber uns zu unseren Leistungen fragen.
          </h2>
          <div
            ref="faqListRef"
            class="absolute flex flex-col gap-[20px]"
            :style="{
              left: '215px',
              top: FAQ_LIST_TOP + 'px',
              width: '1082px',
            }"
          >
            <details
              v-for="f of faqs"
              :key="f.q"
              class="faq-item rounded-[20px] border border-[#0e2138]/20 bg-white/50 px-[40px] py-[34px]"
              @toggle="onFaqToggle"
            >
              <summary
                class="flex cursor-pointer list-none items-start justify-between gap-6"
              >
                <h3 class="text-[20px] font-bold leading-[25px] text-black">
                  {{ f.q }}
                </h3>
                <span class="relative mt-1 block h-5 w-5 shrink-0">
                  <span
                    class="absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 rounded bg-black"
                  ></span>
                  <span
                    class="faq-vbar absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 rounded bg-black"
                  ></span>
                </span>
              </summary>
              <p
                class="mt-[24px] text-[18px] font-normal leading-[23px] text-black"
              >
                {{ f.a }}
              </p>
            </details>
          </div>
        </section>

        <!-- ============================= TREUHÄNDER BANNER ============================= -->
        <section
          class="absolute overflow-hidden rounded-[80px]"
          :style="{
            left: '71px',
            top: treuTop + 'px',
            width: '1371px',
            height: '434px',
          }"
        >
          <NuxtImg
            :src="`${IMG}/treu-bg.jpg`"
            class="absolute inset-0 h-full w-full object-cover"
            alt="Treuhänder und Steuerberater — spezialisierte Marketingmethode"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.7)"
          ></div>
          <div
            class="absolute inset-0 flex flex-col items-center"
            style="padding-top: 107px"
          >
            <h2
              class="text-center text-[40px] font-semibold leading-[48px] text-white"
            >
              Sind Sie Treuhänder oder Steuerberater?
            </h2>
            <p
              class="mt-[22px] text-center text-[20px] font-normal leading-[28px] text-white"
              style="width: 1000px"
            >
              Wir haben eine bewährte Methode speziell für Treuhandbüros in der
              Deutschschweiz, mit nachgewiesenen Resultaten und tiefem
              Branchenverständnis.
            </p>
            <a
              href="/treuhaender"
              class="btn-primary mt-[22px]"
              style="width: 237px"
            >
              Mehr erfahren
            </a>
          </div>
        </section>

        <!-- ============================= CTA BILLBOARD ============================= -->
        <section
          class="absolute overflow-hidden rounded-t-[200px]"
          :style="{
            left: '0',
            top: ctaTop + 'px',
            width: '1512px',
            height: '679px',
          }"
        >
          <NuxtImg
            :src="`${HOME}/billboard.jpg`"
            class="absolute inset-0 h-full w-full object-cover object-top"
            alt="Digitales Bexolutions-Werbeplakat in einer Bahnhofsumgebung"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.5)"
          ></div>
          <h2
            class="absolute text-[40px] font-semibold leading-[56px] text-white"
            style="left: 122px; top: 318px; width: 736px"
          >
            Bereit zu erfahren, welche Leistungen Ihr KMU jetzt braucht?
          </h2>
          <p
            class="absolute text-[20px] font-normal leading-[28px] text-white"
            style="left: 122px; top: 454px; width: 639px"
          >
            Starten Sie mit einer klaren Diagnose. Die Gratis Website-Analyse
            prüft Sicherheit, Barrierefreiheit, Google, KI-Assistenten,
            Ladezeit, Recht und Qualität. Sie erhalten eine einseitige
            Website-Prüfung mit Gesamtrisiko, wichtigsten Funden und den fünf
            Massnahmen mit der grössten Wirkung.
          </p>
          <a
            :href="BEXO_CTA_ANALYSE.href"
            class="btn-primary absolute"
            style="left: 122px; top: 618px; width: 331px"
          >
            {{ BEXO_CTA_ANALYSE.label }}
          </a>
        </section>

        <BexoFooter :top="footerTop" />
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
    height: 9473px;
    flex: none;
    background: #ffffff;
  }
  .glow {
    border-radius: 50%;
    background: radial-gradient(closest-side, var(--glow) 0%, transparent 100%);
  }
  .nav-logo {
    background-color: #0e2138;
    -webkit-mask: url("/images/startseite/logo-mark.png") center / contain
      no-repeat;
    mask: url("/images/startseite/logo-mark.png") center / contain no-repeat;
  }

  .btn-primary,
  .btn-navy,
  .btn-outline {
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
  .btn-outline {
    background: transparent;
    color: #0e2138;
    border: 1px solid rgba(19, 49, 92, 0.5);
  }
  .btn-outline:hover {
    background: rgba(19, 49, 92, 0.05);
  }

  .faq-item summary {
    list-style: none;
  }
  .faq-item summary::-webkit-details-marker {
    display: none;
  }
  .faq-item[open] .faq-vbar {
    display: none;
  }
</style>
