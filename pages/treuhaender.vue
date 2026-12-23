<script setup lang="ts">
  import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue"
  import { definePageMeta, useHead } from "#imports"
  import BexoFooter from "~/components/bexo/BexoFooter.vue"
  import BexoPageShell from "~/components/bexo/BexoPageShell.vue"
  import TreuhaenderMobile from "~/components/bexo/mobile/TreuhaenderMobile.vue"
  import { useBreakpoint } from "~/composables/useBreakpoint"
  import { useCanvasScale } from "~/composables/useCanvasScale"
  import { useMarketingPageSeo } from "~/composables/useMarketingPageSeo"
  import { BEXO_FOOTER_H } from "~/constants/bexoFooter"
  import { BEXO_CTA_ANALYSE, BEXO_CTA_TERMIN } from "~/constants/bexoNav"

  definePageMeta({ layout: false })

  const { isDesktop } = useBreakpoint()
  const canvasRef = ref<HTMLElement | null>(null)
  const faqListRef = ref<HTMLElement | null>(null)
  const processScrollRef = ref<HTMLElement | null>(null)
  const processTrackRef = ref<HTMLElement | null>(null)
  useCanvasScale(canvasRef)

  const IMG = "/images/treuhaender"
  const HOME = "/images/startseite"
  const REF = "/images/referenz-zofingen"

  const FAQ_SECTION_TOP = 8818
  const FAQ_LIST_TOP = 221
  const BILLBOARD_H = 679

  const faqSectionH = ref(1500)
  const processTranslateX = ref(0)
  const billboardTop = computed(() => FAQ_SECTION_TOP + faqSectionH.value)
  const footerTop = computed(() => billboardTop.value + BILLBOARD_H)
  const canvasH = computed(() => footerTop.value + BEXO_FOOTER_H)

  let rafId = 0

  function clamp01(n: number) {
    return Math.min(1, Math.max(0, n))
  }

  function updateFaqHeight() {
    if (!isDesktop.value) return
    const list = faqListRef.value
    if (!list) return
    faqSectionH.value = FAQ_LIST_TOP + list.offsetHeight
  }

  function onFaqToggle() {
    nextTick(() => {
      updateFaqHeight()
      onScrollOrResize()
    })
  }

  function updateScrollFx() {
    if (!isDesktop.value) return
    rafId = 0

    const processScroll = processScrollRef.value
    const processTrack = processTrackRef.value
    if (processScroll && processTrack) {
      const vh = window.innerHeight || 1
      const galleryTop = processScroll.getBoundingClientRect().top
      const startY = vh * 0.2
      const endY = vh * 0.06
      const progress = clamp01((startY - galleryTop) / (startY - endY))
      const maxX = Math.max(
        0,
        processTrack.scrollWidth - processScroll.clientWidth,
      )
      processTranslateX.value = -(progress * maxX)
    }
  }

  function onScrollOrResize() {
    if (!isDesktop.value) return
    if (!rafId) rafId = requestAnimationFrame(updateScrollFx)
  }

  function onResize() {
    if (!isDesktop.value) return
    updateFaqHeight()
    onScrollOrResize()
  }

  function bindDesktopFx() {
    updateFaqHeight()
    onScrollOrResize()
  }

  onMounted(() => {
    if (isDesktop.value) bindDesktopFx()
    window.addEventListener("scroll", onScrollOrResize, { passive: true })
    window.addEventListener("resize", onResize, { passive: true })
  })

  watch(isDesktop, (desktop) => {
    if (desktop) nextTick(bindDesktopFx)
  })

  onUnmounted(() => {
    window.removeEventListener("scroll", onScrollOrResize)
    window.removeEventListener("resize", onResize)
    if (rafId) cancelAnimationFrame(rafId)
  })

  useHead({
    title: "SEO für Treuhänder: Mehr Mandanten über Google",
    titleTemplate: null,
    htmlAttrs: { lang: "de-CH" },
  })

  useMarketingPageSeo({
    path: "/treuhaender",
    title: "SEO für Treuhänder: Mehr Mandanten über Google",
    description:
      "SEO und digitales Marketing speziell für Schweizer Treuhandbüros — mehr Mandanten über Google und Local SEO mit Bexolutions.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Treuhänder", path: "/treuhaender" },
    ],
  })

  const navLinks = [
    { l: "Über uns", to: "/ueber-uns" },
    { l: "Leistungen", to: "/leistungen" },
    { l: "Wissen", to: "/wissen" },
    { l: "Treuhänder", to: "/treuhaender" },
  ]

  const problems = [
    {
      top: 1309,
      imgTop: 114,
      title: "Empfehlungen als einziger Akquisitionskanal",
      body: "Ihr Telefon klingelt dank langjähriger Kontakte, aber gezieltes, planbares Wachstum bleibt aus.",
      bodyW: 516,
      img: "problem.jpg",
      alt: "Beratungsgespräch am Schreibtisch",
    },
    {
      top: 1614,
      imgTop: 113,
      title: "Website ohne Wirkung",
      body: "Ihre Website ist vorhanden, bringt aber kaum Anfragen.\nEine Visitenkarte, keine Akquisitionsmaschine.",
      bodyW: 672,
      img: "problem-website.jpg",
      alt: "Laptop und Smartphones mit geöffneten Websites",
    },
    {
      top: 1918,
      imgTop: 113,
      title: "Keine Zeit für Marketing",
      body: "Sie sind beschäftigt mit Mandaten, Fristen und Klientenanliegen. Marketing bleibt liegen, und Anfragen gehen an andere.",
      bodyW: 588,
      img: "problem-zeit.jpg",
      alt: "Grosse Uhr in Nahaufnahme",
    },
    {
      top: 2222,
      imgTop: 113,
      title: "Unsichtbar bei Google",
      body: "Potenzielle Mandanten suchen nach „Steuerberater in meiner Nähe“ oder „Treuhänder für KMU“ und finden Ihre Mitbewerber.",
      bodyW: 672,
      img: "problem-google.jpg",
      alt: "Holzwürfel mit dem Schriftzug Google",
    },
    {
      top: 2526,
      imgTop: 113,
      title: "Mitbewerber ranken höher",
      body: "Wer früher in Sichtbarkeit investiert hat, steht bei Google oft weiter oben.",
      bodyW: 444,
      img: "problem-mitbewerber.jpg",
      alt: "Fünf rote Spielfiguren in einer Reihe",
    },
    {
      top: 2830,
      imgTop: 135,
      title: "Unsichtbar in KI-Antworten",
      body: "Mandanten fragen auch ChatGPT oder Google AI nach einem Treuhandbüro in ihrer Region. Werden Sie dort nicht genannt, fehlen Sie in diesen Antworten.",
      bodyW: 583,
      img: "problem-ki.jpg",
      alt: "Smartphone mit geöffnetem ChatGPT",
    },
  ]

  // Case study figures and periods as given in the design (Nov. 2024 – July 2026).
  const cells = [
    {
      left: 0,
      top: 3979,
      right: 35,
      label: "mehr Klicks pro Monat",
      value: "+200%",
    },
    {
      left: 504,
      top: 3979,
      right: 32,
      label: "mehr Google-Impressionen",
      value: "+302%",
    },
    {
      left: 1008,
      top: 3979,
      right: 43,
      label: "Sitzungen aus der Google-Suche",
      value: "5'394",
    },
    {
      left: 0,
      top: 4219,
      right: 35,
      label: "Google-Rankings (Kernbegriffe)",
      value: "Top 3",
    },
    { left: 504, top: 4219, right: 32, label: "Messzeitraum", value: "21 Mt." },
    {
      left: 1008,
      top: 4219,
      right: 43,
      label: "Zeitraum der Mehranfragen laut Kunde",
      value: "16 Mt.",
    },
  ]

  const methodRows = [
    {
      top: 5230,
      h: 317,
      bg: "#ffffff",
      title: "SEO-Content-Strategie für Treuhand-Themen",
      body: "Wir ermitteln die Suchanfragen Ihrer Zielkunden, etwa zu Steuerberatung in Ihrer Region oder zu Themen wie Immobilien GmbH, und bauen dafür gezielte Fachbeiträge auf. Inhalte, die gefunden werden und Vertrauen aufbauen.",
    },
    {
      top: 5482,
      h: 289,
      bg: "#f8f8f8",
      title: "Fachbeiträge, die Ihr Wissen zeigen",
      body: "Branchenspezifische, tiefgründige Artikel zu Steuer- und Treuhandthemen, recherchiert, getextet und SEO-optimiert von unserem Team. Sie prüfen, wir publizieren.",
    },
    {
      top: 5706,
      h: 289,
      bg: "#ffffff",
      title: "Lokale Sichtbarkeit",
      body: "Einträge in wichtigen Schweizer Verzeichnissen wie local.ch, search.ch, Bing und Apple Maps und ein gepflegtes Google Unternehmensprofil für eine konsistente Präsenz.",
    },
    {
      top: 5930,
      h: 345,
      bg: "#f8f8f8",
      title: "KI-Sichtbarkeit",
      body: "Mandantensuchende fragen auch ChatGPT oder Google AI nach einem Treuhandbüro in ihrer Region. Wir bereiten Ihre Inhalte mit strukturierten Daten und klaren Antworten so vor, dass diese Systeme sie gut lesen können. Erwähnungen können wir nicht garantieren.",
    },
    {
      top: 6210,
      h: 224,
      bg: "#ffffff",
      title: "Laufende Messung",
      body: "Jeden Monat klare Zahlen zu Klicks, Impressionen, Rankings und neuen Anfragen, dazu die KI-Sichtbarkeit als Einschätzung. Kein Bauchgefühl, nur Daten.",
    },
  ]

  const steps = [
    {
      img: "proc1.jpg",
      n: "1",
      label: "Analyse",
      extra: " (kostenlos)",
    },
    { img: "proc2.jpg", n: "2", label: "Strategie", extra: "" },
    { img: "proc3.jpg", n: "3", label: "Umsetzung", extra: "" },
    { img: "proc4.jpg", n: "4", label: "Auswertung", extra: "" },
  ]

  const whyCards = [
    {
      left: 59,
      dark: false,
      title: "Wir verstehen\nTreuhand-Themen",
      body: "Wir kennen die Begriffe, die Ihre Mandanten suchen, etwa Säule 3a, Erbteilung oder Handänderungssteuer, und wissen, wie man dafür gefunden wird. Das verkürzt die Einarbeitung.",
    },
    {
      left: 419,
      dark: true,
      title: "Organische Sichtbarkeit statt Dauerwerbung",
      body: "Wir bauen Sichtbarkeit auf, die bleibt, auch wenn kein Werbebudget läuft. Google Ads können später dazukommen, wenn das Fundament steht.",
    },
    {
      left: 778,
      dark: false,
      title: "Ein persönlicher\nAnsprechpartner",
      body: "Sie haben klare Verantwortung für alles, von der ersten Analyse bis zu den laufenden Resultaten.",
    },
    {
      left: 1141,
      dark: false,
      title: "Messbare Resultate\nim Treuhandbereich",
      body: "Ein Beispiel ist Zofingen Treuhand AG mit +200% Klicks pro Monat von November 2024 bis Februar 2026 und Top-3-Rankings für Kernbegriffe.",
    },
  ]

  const faqs = [
    {
      q: "Wie lange dauert es, bis ich neue Mandanten über Google bekomme?",
      a: "Das hängt von Ausgangslage, Region und Wettbewerb ab. Zeiträume nennen wir nach der Gratis Website-Analyse. Ein Beispiel ist Zofingen Treuhand AG mit +200% Klicks pro Monat von November 2024 bis Februar 2026 und verstärktem Team.",
    },
    {
      q: "Muss ich ein Werbebudget für Google Ads einplanen?",
      a: "Nicht am Anfang. Wir bauen zuerst organische Sichtbarkeit auf, mit Fachbeiträgen, Google Unternehmensprofil, lokalen Verzeichnissen und KI-Sichtbarkeit. Google Ads können später dazukommen, wenn das Fundament steht.",
    },
    {
      q: "Was ist der Unterschied zu einer normalen Webdesign-Agentur?",
      a: "Eine Webdesign-Agentur liefert oft eine Website und ist dann weg. Wir bauen das System dahinter, mit laufenden Fachbeiträgen, Pflege des Unternehmensprofils, lokaler Sichtbarkeit, KI-Sichtbarkeit und laufender Messung. Das ist keine einmalige Lieferung, sondern eine Partnerschaft.",
    },
    {
      q: "Funktioniert das auch für kleinere Treuhandbüros und Steuerberater mit 1 bis 3 Personen?",
      a: "Das hängt von Region und Wettbewerb ab. Inhabergeführte Büros und Steuerberater haben oft wenig Marketing-Ressourcen, aber ein klar definiertes Einzugsgebiet, was lokale SEO begünstigt. Zofingen Treuhand AG ist ein inhabergeführtes Büro.",
    },
    {
      q: "Müssen wir die Fachbeiträge selbst schreiben?",
      a: "Nein. Unser Team recherchiert, textet und optimiert die Fachbeiträge. Sie erhalten den Entwurf zur fachlichen Prüfung. Den Rest übernehmen wir.",
    },
    {
      q: "Wie unterscheidet sich Bexolutions von anderen SEO-Agenturen?",
      a: "Wir arbeiten gezielt für Treuhandbüros in der Deutschschweiz und kennen die Fachbegriffe, Suchanfragen und Entscheidungslogik Ihrer Zielkunden. Eine Generalagentur muss sich das erst erarbeiten. Ein Beispiel für unsere Resultate ist Zofingen Treuhand AG.",
    },
    {
      q: "Was kostet die Zusammenarbeit?",
      a: "Sie kennen den Preis vor dem Start, ohne Stundenhonorar und ohne Überraschungsrechnungen. Der Umfang bestimmt die Höhe. Den Einstieg bietet die Gratis Website-Analyse mit einseitiger Website-Prüfung und den fünf Massnahmen mit der grössten Wirkung.",
    },
  ]
</script>

<template>
  <BexoPageShell>
    <template #mobile>
      <TreuhaenderMobile />
    </template>
    <template #desktop>
      <div ref="canvasRef" class="canvas" :style="{ height: canvasH + 'px' }">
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

        <!-- radial glow -->
        <div
          class="absolute"
          style="
            left: 370px;
            top: 64px;
            width: 773px;
            height: 773px;
            background: radial-gradient(
              closest-side,
              rgba(189, 224, 254, 1) 0%,
              rgba(189, 224, 254, 0) 100%
            );
          "
        ></div>

        <!-- ============================= HERO ============================= -->
        <div
          role="heading"
          aria-level="1"
          class="absolute text-[40px] font-semibold leading-[48px] text-[#0e2138]"
          style="left: 120px; top: 277px; width: 640px"
        >
          Mehr Mandanten für Ihr
          <br />
          Treuhandbüro.
          <br />
          Systematisch und messbar.
        </div>
        <p
          class="absolute text-[18px] font-normal leading-[25px] text-[#13315c]"
          style="left: 770px; top: 299px; width: 622px"
        >
          Wir machen Ihr Büro bei Google sichtbar, genau dann, wenn potenzielle
          Mandanten in Ihrer Region nach Steuerberatung oder Treuhand suchen.
          Für Treuhandbüros prüfen wir, ob Ihre Website Vertrauen aufbaut und
          Anfragen vorbereitet.
        </p>
        <div
          class="absolute flex items-center"
          style="left: 852px; top: 449px; gap: 16px"
        >
          <a
            :href="BEXO_CTA_ANALYSE.href"
            class="btn-navy"
            style="width: 331px"
          >
            {{ BEXO_CTA_ANALYSE.label }}
          </a>
          <a href="/referenz-zofingen" class="btn-outline" style="width: 193px">
            Zur Fallstudie
          </a>
        </div>

        <!-- ============================= NAVY BAND ============================= -->
        <div
          class="absolute grid place-items-center rounded-[60px] bg-[#0e2138]"
          style="left: 120px; top: 589px; width: 1272px; height: 232px"
        >
          <p
            class="text-center text-[20px] font-normal leading-[24px] text-white"
            style="width: 592px"
          >
            Treuhand-Kunden haben ein konkretes Problem und suchen aktiv nach
            einer Lösung. Sie müssen nicht überzeugt werden. Die Frage ist, ob
            sie Sie bei Google finden.
            <br />
            Daran arbeiten wir mit Ihnen.
          </p>
        </div>

        <!-- ============================= LOGOS ============================= -->
        <h2
          class="absolute text-center text-[30px] font-semibold leading-[44px] text-[#0e2138]"
          style="left: 120px; top: 938px; width: 1272px"
        >
          Unternehmen, die uns vertrauen.
        </h2>
        <p
          class="absolute text-center text-[18px] font-normal leading-[31px] text-[#0e2138]"
          style="left: 428px; top: 994px; width: 656px"
        >
          Kunden aus der Deutschschweiz, vom inhabergeführten Treuhandbüro bis
          zum Beratungsunternehmen.
        </p>
        <NuxtImg
          :src="`${IMG}/logos.jpg`"
          class="absolute"
          style="left: 360px; top: 1088px; width: 792px"
          alt="Zofingen Treuhand AG · Von Bergen Solution · Rothstein AG"
        />

        <!-- ============================= PROBLEM TIMELINE ============================= -->
        <div
          class="absolute"
          style="
            left: 0;
            top: 1781px;
            width: 1512px;
            height: 1430px;
            background: linear-gradient(
              180deg,
              rgba(255, 238, 244, 0) 0%,
              #ffeef4 100%
            );
          "
        ></div>
        <h2
          class="absolute text-[30px] font-semibold leading-[36px] text-[#0e2138]"
          style="left: 123px; top: 1314px; width: 408px"
        >
          Warum Mandanten Ihr Treuhandbüro bei Google nicht finden.
        </h2>
        <!-- vertical line + dots -->
        <div
          class="absolute bg-[#0e2138]/40"
          style="left: 552px; top: 1303px; width: 1px; height: 1843px"
        ></div>
        <div
          class="absolute h-[10px] w-[10px] rounded-full bg-[#0e2138]"
          style="left: 548px; top: 1298px"
        ></div>
        <div
          class="absolute h-[10px] w-[10px] rounded-full bg-[#0e2138]"
          style="left: 548px; top: 3141px"
        ></div>

        <div
          v-for="p of problems"
          :key="p.title"
          class="absolute"
          :style="{ left: '655px', top: p.top + 'px', width: '725px' }"
        >
          <span
            class="absolute grid h-[33px] w-[33px] place-items-center rounded-[8px] border border-[#0e2138]"
            style="left: 0; top: 25px"
          >
            <svg
              width="16"
              height="14"
              viewBox="0 0 16 14"
              fill="none"
              stroke="#0e2138"
              stroke-width="2"
            >
              <path d="M2 7l4 4 8-9" />
            </svg>
          </span>
          <h3
            class="absolute text-[24px] font-semibold leading-[29px] text-black"
            style="left: 53px; top: 0; width: 672px"
          >
            {{ p.title }}
          </h3>
          <p
            class="absolute whitespace-pre-line text-[18px] font-normal leading-[22px] text-black"
            :style="{ left: '53px', top: '39px', width: p.bodyW + 'px' }"
          >
            {{ p.body }}
          </p>
          <div
            class="absolute overflow-hidden rounded-[20px]"
            :style="{
              left: '17px',
              top: p.imgTop + 'px',
              width: '653px',
              height: '157px',
            }"
          >
            <NuxtImg
              :src="`${IMG}/${p.img}`"
              class="h-full w-full object-cover"
              :alt="p.alt"
            />
          </div>
        </div>

        <!-- ============================= QUOTE BAND ============================= -->
        <section
          class="absolute overflow-hidden"
          style="left: 0; top: 3211px; width: 1512px; height: 414px"
        >
          <NuxtImg
            :src="`${REF}/dark-bg.jpg`"
            class="absolute inset-0 h-full w-full object-cover"
            alt="Dunkler Hintergrund für Zitatband"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.76)"
          ></div>
          <p
            class="absolute text-center text-[24px] font-semibold italic leading-[29px] text-white"
            style="left: 302px; top: 145px; width: 909px"
          >
            «Treuhand-Kunden brauchen keine Überzeugung. Sie haben ein Problem
            und suchen aktiv nach einer Lösung. Die Frage ist nur, ob sie Sie
            finden.»
          </p>
          <p
            class="absolute text-center text-[18px] font-medium leading-[22px] text-white"
            style="left: 245px; top: 224px; width: 1022px"
          >
            — Balaram Furrer, Geschäftsführer Bexolutions
          </p>
        </section>

        <!-- ============================= CASE STUDY ============================= -->
        <div
          class="absolute overflow-hidden"
          style="left: 0; top: 4598px; width: 1512px; height: 647px"
        >
          <div
            class="absolute"
            style="
              left: 1057px;
              top: 0;
              width: 773px;
              height: 647px;
              background: radial-gradient(
                closest-side,
                #bde0fe 0%,
                rgba(189, 224, 254, 0) 100%
              );
            "
          ></div>
        </div>
        <h2
          class="absolute text-center text-[30px] font-semibold leading-[42px] text-black"
          style="left: 446px; top: 3689px; width: 621px"
        >
          Ein Treuhandbüro. 21 Monate
          <br />
          Messzeitraum. Teamvergrösserung
          <br />
          wegen Mehranfragen.
        </h2>
        <p
          class="absolute text-center text-[18px] font-normal leading-[25px] text-[#0e2138]"
          style="left: 446px; top: 3832px; width: 621px"
        >
          Inhabergeführtes Büro für Privatkunden und KMU im Kanton Aargau. Zu
          Beginn fehlte eine Content-Strategie.
        </p>
        <!-- stats grid -->
        <div
          v-for="c of cells"
          :key="c.label"
          class="absolute"
          :style="{
            left: c.left + 'px',
            top: c.top + 'px',
            width: '504px',
            height: '240px',
            border: '0.5px solid rgba(0,0,0,0.35)',
          }"
        >
          <span
            class="absolute text-right text-[18px] font-semibold leading-[24px] text-black"
            :style="{ top: '40px', right: c.right + 'px', left: '44px' }"
          >
            {{ c.label }}
          </span>
          <span
            class="absolute text-right text-[100px] font-semibold leading-none tracking-[-5px] text-[#13315c]"
            :style="{ top: '122px', right: c.right + 'px', left: 0 }"
          >
            {{ c.value }}
          </span>
        </div>
        <p
          class="absolute text-[15px] font-normal leading-[22px] text-[#596b80]"
          style="left: 61px; top: 4477px; width: 1390px"
        >
          Unsere Messung bei Zofingen Treuhand AG, Kanton Aargau. Messzeitraum
          November 2024 bis Juli 2026. Klicks pro Monat: November 2024 bis
          Februar 2026. Organische Sitzungen: Februar bis Juli 2026. Quelle
          Google Search Console und Google Analytics. Das Zitat unten ist die
          Aussage des Kunden.
        </p>
        <!-- testimonial -->
        <p
          class="absolute text-center text-[18px] font-normal italic leading-[25px] text-black"
          style="left: 329px; top: 4583px; width: 854px"
        >
          «Wir haben Bexolutions mit der Optimierung unserer digitalen
          Sichtbarkeit beauftragt. Die Anzahl der Anfragen über unsere Website
          und unser Google-Unternehmensprofil hat sich in den vergangenen 16
          Monaten substanziell erhöht. Wir mussten infolgedessen unser Team
          personell verstärken, um die zusätzlichen Mandate ordnungsgemäss
          bearbeiten zu können. Die Zusammenarbeit verläuft strukturiert und die
          Ergebnisse sind äusserst zufriedenstellend. Bexolutions versteht die
          Anforderungen eines Treuhandbüros und setzt die vereinbarten
          Massnahmen zuverlässig um. Wir können die Zusammenarbeit
          uneingeschränkt empfehlen.»
        </p>
        <p
          class="absolute text-center text-[16px] font-medium leading-[22px] text-black"
          style="left: 270px; top: 4785px; width: 972px"
        >
          — Philippe Bally, Zofingen Treuhand AG
        </p>
        <a
          href="/referenz-zofingen"
          class="btn-outline absolute"
          style="left: 607px; top: 4834px; width: 299px"
        >
          Zur vollständigen Fallstudie
        </a>

        <!-- ============================= METHOD ============================= -->
        <div
          class="absolute rounded-t-[60px] bg-[#ecf6ff]"
          style="left: 0; top: 4956px; width: 1512px; height: 395px"
        >
          <div
            class="absolute"
            style="
              left: 120px;
              top: 64px;
              width: 1144px;
              height: 268px;
              background: radial-gradient(
                closest-side,
                #bde0fe 0%,
                rgba(189, 224, 254, 0) 100%
              );
            "
          ></div>
        </div>
        <span
          class="absolute grid place-items-center rounded-[20px] bg-[#ffeef4] text-[18px] font-normal leading-[25px] text-black"
          style="left: 120px; top: 5053px; width: 343px; height: 45px"
        >
          Unsere Methode für Treuhandbüros
        </span>
        <h2
          class="absolute text-[32px] font-semibold leading-[40px] text-[#0e2138]"
          style="left: 120px; top: 5114px; width: 1221px"
        >
          SEO und Sichtbarkeit für Treuhandbüros, konkret umgesetzt.
        </h2>
        <section
          v-for="r of methodRows"
          :key="r.title"
          class="absolute rounded-t-[60px]"
          :style="{
            left: 0,
            top: r.top + 'px',
            width: '1512px',
            height: r.h + 'px',
            background: r.bg,
          }"
        >
          <h3
            class="absolute text-[30px] font-semibold leading-[38px] text-[#0e2138]"
            style="left: 115px; top: 70px; width: 520px"
          >
            {{ r.title }}
          </h3>
          <p
            class="absolute text-[20px] font-normal leading-[28px] text-black"
            style="left: 691px; top: 70px; width: 624px"
          >
            {{ r.body }}
          </p>
        </section>

        <!-- ============================= PROCESS ============================= -->
        <section
          class="absolute overflow-hidden bg-[#f8f8f8]"
          style="left: 0; top: 6481px; width: 1512px; height: 892px"
        >
          <div
            ref="processScrollRef"
            class="process-scroll absolute"
            style="left: 0; top: 97px; width: 1512px"
          >
            <div
              ref="processTrackRef"
              class="process-track flex will-change-transform"
              :style="{
                gap: '24px',
                padding: '0 120px',
                transform: `translateX(${processTranslateX}px)`,
              }"
            >
              <div
                class="flex shrink-0 flex-col"
                style="width: 300px; height: 699px; padding-top: 251px"
              >
                <p class="text-[20px] font-normal leading-[28px] text-black">
                  Ihr Weg zu mehr Mandanten
                </p>
                <h2
                  class="mt-[18px] text-[30px] font-semibold leading-[38px] text-[#0e2138]"
                >
                  Von der Analyse
                  <br />
                  zum Ergebnis
                  <br />
                  in vier Schritten.
                </h2>
              </div>
              <div
                v-for="s of steps"
                :key="s.n"
                class="relative shrink-0 overflow-hidden rounded-[30px]"
                style="width: 302px; height: 699px"
              >
                <NuxtImg
                  :src="`${IMG}/${s.img}`"
                  class="h-full w-full object-cover"
                  :alt="s.label"
                />
                <div class="absolute inset-0 bg-black/50"></div>
                <span
                  class="absolute text-[52px] font-bold leading-[73px] text-white"
                  style="left: 32px; bottom: 108px"
                >
                  {{ s.n }}
                </span>
                <span class="absolute bottom-[52px] left-[32px] text-white">
                  <span class="text-[28px] font-semibold leading-[35px]">
                    {{ s.label }}
                  </span>
                  <span class="text-[18px] font-normal">{{ s.extra }}</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        <!-- ============================= WARUM ============================= -->
        <p
          class="absolute text-center text-[18px] font-normal leading-[25px] text-[#0e2138]"
          style="left: 671px; top: 7543px; width: 170px"
        >
          Warum Bexolutions
        </p>
        <h2
          class="absolute text-center text-[32px] font-semibold leading-[45px] text-black"
          style="left: 369px; top: 7585px; width: 775px"
        >
          Warum Treuhandbüros Bexolutions wählen
          <br />
          und
          <span class="text-[#a2d2ff]">nicht eine andere Agentur.</span>
        </h2>
        <div
          class="why-frame absolute"
          style="left: 39px; top: 7469px; width: 1442px; height: 703px"
        ></div>
        <div
          class="why-frame absolute"
          style="left: 400px; top: 7722px; width: 360px; height: 450px"
        ></div>
        <div
          class="why-frame absolute"
          style="left: 39px; top: 7722px; width: 1442px; height: 450px"
        ></div>
        <div
          class="why-frame absolute"
          style="left: 760px; top: 7722px; width: 360px; height: 450px"
        ></div>
        <div
          v-for="w of whyCards"
          :key="w.title"
          class="absolute overflow-hidden rounded-[24px]"
          :style="{
            left: w.left + 'px',
            top: '7742px',
            width: '323px',
            height: '392px',
            background: w.dark
              ? 'linear-gradient(200deg, #a0bbd2 0%, #656668 55%, #4b4c56 100%)'
              : '#e6ebed',
          }"
        >
          <h3
            class="absolute whitespace-pre-line text-[20px] font-semibold leading-[25px]"
            :class="w.dark ? 'text-white' : 'text-[#0e2138]'"
            style="left: 36px; top: 94px; width: 254px"
          >
            {{ w.title }}
          </h3>
          <p
            class="absolute text-[16px] font-normal leading-[22px]"
            :class="w.dark ? 'text-white' : 'text-black'"
            style="left: 36px; top: 162px; width: 254px"
          >
            {{ w.body }}
          </p>
        </div>

        <!-- ============================= KI BAND ============================= -->
        <section
          class="absolute overflow-hidden rounded-[109px]"
          style="left: 78px; top: 8278px; width: 1371px; height: 434px"
        >
          <NuxtImg
            :src="`${IMG}/ki-bg.jpg`"
            class="absolute inset-0 h-full w-full object-cover"
            alt="KI-Sichtbarkeit für Treuhandbüros"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.72)"
          ></div>
          <h2
            class="absolute left-0 w-full text-center text-[30px] font-semibold leading-[36px] text-white"
            style="top: 105px"
          >
            KI-Sichtbarkeit für Treuhandbüros
          </h2>
          <p
            class="absolute left-1/2 -translate-x-1/2 text-center text-[18px] font-normal leading-[25px] text-white"
            style="top: 163px; width: 941px"
          >
            Mandanten fragen heute nicht nur Google, sondern auch ChatGPT,
            Google AI Mode und Perplexity nach einem Treuhandbüro in ihrer
            Region. Wer in der Antwort nicht genannt wird, fehlt für diese
            Suchenden. Wir bereiten Ihre Inhalte als festen Bestandteil unserer
            Treuhand-Mandate so vor, dass KI-Systeme sie gut nutzen können.
            Erwähnungen können wir nicht garantieren.
          </p>
          <a
            href="/wissen"
            class="btn-primary absolute left-1/2 -translate-x-1/2"
            style="top: 285px; width: 356px"
          >
            Mehr über KI-Sichtbarkeit erfahren
          </a>
        </section>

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
            class="absolute text-center text-[40px] font-semibold leading-[56px] tracking-[0.8px] text-black"
            style="left: 440px; top: 45px; width: 633px"
          >
            Was Treuhänder uns am häufigsten fragen.
          </h2>

          <div
            ref="faqListRef"
            class="absolute flex flex-col gap-[20px] pb-[63px]"
            :style="{
              left: '215px',
              top: FAQ_LIST_TOP + 'px',
              width: '1082px',
            }"
          >
            <details
              v-for="f of faqs"
              :key="f.q"
              class="faq-item rounded-[20px] border border-[#0e2138]/20 bg-white/50 px-[40px] py-[28px]"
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

        <!-- ============================= BILLBOARD ============================= -->
        <section
          class="absolute overflow-hidden rounded-t-[200px]"
          :style="{
            left: '0',
            top: billboardTop + 'px',
            width: '1512px',
            height: BILLBOARD_H + 'px',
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
            style="left: 127px; top: 256px; width: 498px"
          >
            Bereit für mehr Mandanten über Google?
          </h2>
          <p
            class="absolute text-[20px] font-normal leading-[28px] text-white"
            style="left: 127px; top: 392px; width: 639px"
          >
            Buchen Sie ein Gespräch von 20 Minuten. Wir schauen uns Ihre
            aktuelle Google-Präsenz an, zeigen Ihnen die Suchanfragen Ihrer
            Zielkunden und sagen Ihnen konkret, was als Nächstes zu tun ist.
          </p>
          <a
            :href="BEXO_CTA_TERMIN.href"
            class="btn-primary absolute"
            style="left: 127px; top: 500px; width: 317px"
          >
            20 Minuten Gespräch buchen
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
    flex: none;
    background: #ffffff;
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

  .why-frame {
    border: 0.5px solid rgba(0, 0, 0, 0.3);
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

  /* horizontal process gallery — scroll-driven, same as homepage features */
  .process-scroll {
    overflow: hidden;
  }
  .process-track {
    width: max-content;
  }
</style>
