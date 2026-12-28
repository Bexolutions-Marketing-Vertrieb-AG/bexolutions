<script setup lang="ts">
  import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue"
  import { definePageMeta, useHead } from "#imports"
  import BexoFooter from "~/components/bexo/BexoFooter.vue"
  import BexoPageShell from "~/components/bexo/BexoPageShell.vue"
  import HomeMobile from "~/components/bexo/mobile/HomeMobile.vue"
  import BackgroundMedia from "~/components/media/BackgroundMedia.vue"
  import { useBreakpoint } from "~/composables/useBreakpoint"
  import { useCanvasScale } from "~/composables/useCanvasScale"
  import { useMarketingPageSeo } from "~/composables/useMarketingPageSeo"
  import { BEXO_FOOTER_H } from "~/constants/bexoFooter"
  import { BEXO_CTA_ANALYSE, BEXO_CTA_TERMIN } from "~/constants/bexoNav"
  import { BEXO_VIDEOS } from "~/constants/bexoVideos"

  definePageMeta({ layout: false })

  const IMG = "/images/startseite"
  const { isDesktop } = useBreakpoint()
  const canvasRef = ref<HTMLElement | null>(null)
  useCanvasScale(canvasRef)

  const featScrollRef = ref<HTMLElement | null>(null)
  const featTrackRef = ref<HTMLElement | null>(null)
  const featSectionRef = ref<HTMLElement | null>(null)
  const faqListRef = ref<HTMLElement | null>(null)

  const featTranslateX = ref(0)

  const STEPS_SECTION_TOP = 4870

  const FAQ_SECTION_TOP = 7845
  const FAQ_LIST_TOP = 206
  const BILLBOARD_H = 679

  const faqSectionH = ref(963)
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

    const featScroll = featScrollRef.value
    const featTrack = featTrackRef.value
    if (featScroll && featTrack) {
      const vh = window.innerHeight || 1
      const galleryTop = featScroll.getBoundingClientRect().top
      const startY = vh * 0.34
      const endY = vh * 0.08
      const progress = clamp01((startY - galleryTop) / (startY - endY))
      const maxX = Math.max(0, featTrack.scrollWidth - featScroll.clientWidth)
      featTranslateX.value = -(progress * maxX)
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
    title: "Online Marketing für KMU: mehr Anfragen statt nur Besucher",
    titleTemplate: null,
    htmlAttrs: { lang: "de-CH" },
  })

  useMarketingPageSeo({
    path: "/",
    title: "Online Marketing für KMU: mehr Anfragen statt nur Besucher",
    description:
      "Bexolutions — Ihre Digitalagentur im Kanton Aargau. SEO, Online Marketing und Vertriebsoptimierung für KMU in der Schweiz und im DACH-Raum.",
    ogTitle: "Bexolutions — Marketing & SEO für KMU",
    breadcrumbs: [{ name: "Home", path: "/" }],
  })

  const navLinks = [
    { l: "Über uns", to: "/ueber-uns" },
    { l: "Leistungen", to: "/leistungen" },
    { l: "Wissen", to: "/wissen" },
    { l: "Treuhänder", to: "/treuhaender" },
  ]

  // Case study figures: periods as given in the design (Nov. 2024 – July 2026).
  const stats = [
    {
      label: "mehr Klicks pro Monat (Nov. 2024 bis Feb. 2026)",
      value: "+200%",
      left: 0,
      top: 1957,
      w: 504,
    },
    {
      label: "mehr Google-Impressionen",
      value: "+302%",
      left: 504,
      top: 1957,
      w: 504,
    },
    {
      label: "organische Sitzungen (Feb. bis Juli 2026)",
      value: "5'394",
      left: 1008,
      top: 1957,
      w: 504,
    },
    {
      label: "Google-Rankings (Kernbegriffe)",
      value: "Top 3",
      left: 0,
      top: 2300,
      w: 756,
    },
    {
      label:
        "Engagement-Rate organische Suche (rund, Google Analytics, Feb. bis Juli 2026)",
      value: "60%",
      left: 756,
      top: 2300,
      w: 756,
    },
  ]

  const features = [
    {
      title: "Website und Profile als Fundament",
      body: "Eine Website, die Besucher versteht und zur Anfrage führt, dazu Google- und LinkedIn-Profil. Die Gratis Website-Analyse zeigt, wo Sie starten.",
      img: `${IMG}/feat-digitale.png`,
      imgTop: true,
      imgH: 255,
      bg: "#ecf6ff",
    },
    {
      title: "Local SEO & Google Sichtbarkeit",
      body: "Suchmaschinenoptimierung für Ihre Region, damit Sie bei Google und Maps gefunden werden, mit Profil, Verzeichnissen und Bewertungen.",
      link: {
        label: "Gratis-Check Google-Sichtbarkeit",
        to: "/google-sichtbarkeit-check",
      },
      img: `${IMG}/feat-localseo.png`,
      imgTop: false,
      imgH: 211,
      bg: "#ffffff",
    },
    {
      title: "Botschaft & Beweis",
      body: "Fachbeiträge, LinkedIn und Newsletter erklären, was Sie lösen, und belegen es mit Beispielen. So vertrauen Interessenten Ihnen.",
      img: `${IMG}/feat-content.jpg`,
      video: BEXO_VIDEOS.homeFeatureContent,
      imgTop: true,
      imgH: 241,
      bg: "#ffeef4",
    },
    {
      title: "Aktive Ansprache",
      body: "Wir sprechen passende Kunden direkt an, per LinkedIn und E-Mail, mit nachvollziehbarer Herkunft der Kontakte. Ziel sind Termine.",
      img: `${IMG}/feat-performance.png`,
      imgTop: false,
      imgH: 211,
      bg: "#ffffff",
    },
    {
      title: "Sichtbar in KI-Antworten",
      body: "Immer mehr Menschen fragen ChatGPT, Perplexity oder Google AI Mode. Wir bereiten Ihre Inhalte so vor, dass diese sie nutzen können. Erwähnungen garantieren wir nicht.",
      img: `${IMG}/feat-ki.png`,
      imgTop: true,
      imgH: 205,
      bg: "#ecf6ff",
    },
  ]

  // Tops are relative to the steps section (canvas top STEPS_SECTION_TOP)
  const steps = [
    {
      n: "1",
      title: "Analyse",
      body: "Die Gratis Website-Analyse prüft Sicherheit, Barrierefreiheit, Google, KI-Assistenten, Ladezeit, Recht und Qualität. Sie sehen, wo Ihre Website Anfragen verliert und welche fünf Massnahmen zuerst zählen.",
      left: 152,
      top: 5077 - STEPS_SECTION_TOP,
    },
    {
      n: "2",
      title: "Strategie",
      body: "Wir klären, wonach Ihre Kunden suchen und welche Seiten Sie dafür brauchen. Der Plan passt zu Ihrer Branche und Region, mit klarer Reihenfolge.",
      left: 330,
      top: 5591 - STEPS_SECTION_TOP,
    },
    {
      n: "3",
      title: "Umsetzung",
      body: "Wir bauen Website, Google-Profil, Fachbeiträge und LinkedIn. Auf Wunsch kommt aktive Ansprache dazu. Sie wählen.",
      left: 662,
      top: 5137 - STEPS_SECTION_TOP,
    },
    {
      n: "4",
      title: "Ergebnisse",
      body: "Sie sehen, was wirkt. Sichtbarkeit und aktive Ansprache werden laufend gemessen und im vereinbarten Rhythmus besprochen. Wir passen an, wo es nötig ist.",
      left: 932,
      top: 5638 - STEPS_SECTION_TOP,
    },
  ]

  const warumCards = [
    {
      title: "Auch für die KI-Suche vorbereitet",
      body: "Viele Interessenten fragen heute zuerst einen KI-Assistenten. Wir schreiben Ihre Inhalte so, dass sie bei Google und in KI-Antworten verständlich und auffindbar sind.",
    },
    {
      title: "Preise im Voraus, keine Überraschungen",
      body: "Sie kennen den Preis vor dem Start. Einzelne Leistungen sind möglich, wenn sie zu Ihrer Ausgangslage passen. Kein Stundenhonorar.",
    },
    {
      title: "Lokal gefunden werden",
      body: "Wir optimieren Ihr Google-Unternehmensprofil, damit Kunden aus Ihrer Region Sie finden und anrufen.",
    },
    {
      title: "Messung und Report, verständlich erklärt",
      body: "Sie sehen Klicks, Rankings und Anfragen in einfachen Zahlen, mit Empfehlung für den nächsten Schritt. Funktioniert etwas nicht, sagen wir es und passen an.",
    },
  ]

  const faqs = [
    {
      q: "Was macht Bexolutions genau?",
      a: "Wir helfen KMU, online gefunden zu werden und mehr Anfragen zu erhalten, mit Website, Google-Profil, SEO, Fachbeiträgen, LinkedIn und aktiver Ansprache. Klare Verantwortung, Preis vor Start klar, klare Messung.",
    },
    {
      q: "Was kostet die Zusammenarbeit mit Bexolutions?",
      a: "Der Einstieg ist die Gratis Website-Analyse. Danach arbeiten wir mit klaren Preisankern. Fundament ab CHF 5'490 einmalig. Sichtbarkeit als vollständiges System ab CHF 1'890 pro Monat, SEO und GEO allein ab CHF 1'500 pro Monat. Botschaft und Beweis ab CHF 2'990 einmalig. Aktive Ansprache ab CHF 1'490 pro Monat, Einrichtung CHF 497 einmalig. Den genauen Preis kennen Sie vor dem Start.",
    },
    {
      q: "Wie schnell sehe ich erste Resultate?",
      a: "Das hängt von Branche, Ausgangslage und Wettbewerb ab. Zeiträume nennen wir nach der Gratis Website-Analyse. Ein Beispiel ist Zofingen Treuhand AG mit +200% Klicks pro Monat von November 2024 bis Februar 2026 und verstärktem Team.",
    },
    {
      q: "Was ist der Unterschied zu einer klassischen Werbeagentur?",
      a: "Klassische Agenturen liefern oft Einzelmassnahmen. Wir bauen ein System entlang der Customer Journey, vom Gefundenwerden über das Überzeugen bis zur Anfrage. Klare Verantwortung, klare Messung, klare nächste Schritte.",
    },
    {
      q: "Brauche ich ein Werbebudget für Google Ads?",
      a: "Nicht am Anfang. Zuerst sorgen wir dafür, dass Ihre Website und Ihr Google-Profil gefunden werden und überzeugen. Google Ads können später dazukommen, wenn das Fundament steht.",
    },
    {
      q: "Was bedeutet KI-Sichtbarkeit und warum ist das wichtig?",
      a: "Immer mehr Menschen fragen einen KI-Assistenten wie ChatGPT, bevor sie anrufen. Wir bereiten Ihre Inhalte so vor, dass sie dort verständlich und auffindbar sind. Erwähnungen garantieren können wir nicht.",
    },
    {
      q: "Für welche Branchen arbeitet Bexolutions?",
      a: "Wir arbeiten für KMU in der Deutschschweiz, vor allem für B2B und lokale Dienstleister, etwa Treuhand und Steuerberatung, Gesundheit, Gastronomie und Hotellerie. Für Unternehmen, die gezielt mehr Anfragen gewinnen wollen.",
    },
  ]
</script>

<template>
  <BexoPageShell>
    <template #mobile>
      <HomeMobile />
    </template>
    <template #desktop>
      <div ref="canvasRef" class="canvas" :style="{ height: canvasH + 'px' }">
        <!-- ============================= HERO ============================= -->
        <section
          class="absolute z-0 overflow-hidden rounded-[60px]"
          style="left: 5px; top: 9px; width: 1503px; height: 928px"
        >
          <BackgroundMedia
            :poster="`${IMG}/hero-bg.jpg`"
            :video="BEXO_VIDEOS.homeHero"
            :video-webm="BEXO_VIDEOS.homeHeroWebm"
            poster-alt="Bexolutions Marketing Agentur Hunzenschwil Aargau"
            class="absolute inset-0 h-full w-full"
          />
          <div
            class="absolute inset-0"
            aria-hidden="true"
            style="
              background:
                linear-gradient(
                  to top right,
                  rgba(14, 33, 56, 0.7),
                  transparent 60%
                ),
                rgba(0, 0, 0, 0.4);
            "
          ></div>

          <!-- logo mark -->
          <a href="/" aria-label="Bexolutions Startseite">
            <NuxtImg
              :src="`${IMG}/logo-mark.png`"
              class="absolute"
              style="left: 112px; top: 64px; width: 107px; height: 107px"
              alt="Bexolutions"
            />
          </a>

          <!-- nav links -->
          <nav
            class="absolute flex items-center"
            style="left: 564px; top: 95px; height: 44px; gap: 24px"
          >
            <a
              v-for="n of navLinks"
              :key="n.l"
              :href="n.to"
              class="text-[16px] font-medium leading-5 text-white transition hover:opacity-80"
            >
              {{ n.l }}
            </a>
          </nav>

          <!-- nav buttons -->
          <div
            class="absolute flex items-center"
            style="left: 985px; top: 95px; gap: 10px"
          >
            <a href="/kontakt" class="btn-white" style="width: 153px">
              Kontakt
            </a>
            <a
              :href="BEXO_CTA_TERMIN.href"
              class="btn-primary"
              style="width: 229px"
            >
              Gespräch buchen
            </a>
          </div>

          <p
            class="absolute text-[16px] font-normal leading-[22px] tracking-[0.32px] text-white"
            style="left: 112px; top: 469px; width: 760px"
          >
            Gefunden. Verstanden. Angefragt.
          </p>
          <h1
            class="absolute text-[52px] font-semibold leading-[66px] text-white"
            style="left: 112px; top: 527px; width: 945px"
          >
            Online Marketing für inhabergeführte KMU in der Deutschschweiz
          </h1>
          <p
            class="absolute text-[18px] font-normal leading-[25px] tracking-[0.36px] text-white"
            style="left: 112px; top: 695px; width: 760px"
          >
            Wir sorgen dafür, dass die richtigen Kunden Sie finden, verstehen
            und anfragen. Start ist die Gratis Website-Analyse.
          </p>
          <div class="absolute flex" style="left: 112px; top: 781px; gap: 16px">
            <a
              :href="BEXO_CTA_ANALYSE.href"
              class="btn-primary"
              style="width: 331px"
            >
              {{ BEXO_CTA_ANALYSE.label }}
            </a>
            <a
              href="/referenz-zofingen"
              class="btn-outline-white"
              style="width: 234px"
            >
              Fallstudie ansehen
            </a>
          </div>
        </section>

        <!-- ============================= LOGOS ============================= -->
        <section
          class="absolute z-[1] overflow-hidden rounded-t-[60px] bg-white"
          style="left: 0; top: 979px; width: 1512px; height: 561px"
        >
          <h2
            class="absolute text-center text-[36px] font-bold leading-[44px] tracking-[0.72px] text-[#0e2138]"
            style="left: 120px; top: 127px; width: 1272px"
          >
            Diese KMU vertrauen uns
          </h2>

          <div class="marquee" style="top: 235px">
            <div class="marquee-track marquee-left">
              <NuxtImg
                :src="`${IMG}/logos-row1.png`"
                class="marquee-img"
                alt="Referenzen Bexolutions: Coca-Cola HBC, Thomas Sabo, Biotronik, REMAX, BELL Helmets"
                :width="3192"
                :height="160"
              />
              <NuxtImg
                :src="`${IMG}/logos-row1.png`"
                class="marquee-img"
                alt="Referenzen Bexolutions: Coca-Cola HBC, Thomas Sabo, Biotronik, REMAX, BELL Helmets"
                aria-hidden="true"
                :width="3192"
                :height="160"
              />
            </div>
          </div>
          <div class="marquee" style="top: 355px">
            <div class="marquee-track marquee-right">
              <NuxtImg
                :src="`${IMG}/logos-row2.png`"
                class="marquee-img"
                alt="Referenzen Bexolutions: weitere Schweizer und internationale Markenkunden"
                :width="2899"
                :height="160"
              />
              <NuxtImg
                :src="`${IMG}/logos-row2.png`"
                class="marquee-img"
                alt="Referenzen Bexolutions: weitere Schweizer und internationale Markenkunden"
                aria-hidden="true"
                :width="2899"
                :height="160"
              />
            </div>
          </div>
        </section>

        <!-- ============================= CASE STUDY ============================= -->
        <div
          class="absolute rounded-full"
          style="
            left: 365px;
            top: 1040px;
            width: 773px;
            height: 647px;
            background: radial-gradient(
              closest-side,
              rgba(189, 224, 254, 0.22) 0%,
              rgba(189, 224, 254, 0) 100%
            );
          "
        ></div>
        <h2
          class="absolute text-[36px] font-semibold leading-[50px] tracking-[0.72px] text-black"
          style="left: 771px; top: 1595px; width: 699px"
        >
          Zofingen Treuhand AG
          <br />
          21 Monate, mehr Anfragen über Google
        </h2>
        <p
          class="absolute text-[18px] font-normal leading-[25px] tracking-[0.36px] text-[#0e2138]"
          style="left: 771px; top: 1712px; width: 451px"
        >
          Zofingen Treuhand AG, Kanton Aargau. Messzeitraum: November 2024 bis
          Juli 2026. Ausgangslage: Website vorhanden, keine Rankings, 0
          qualifizierte Anfragen über Google.
        </p>

        <!-- stats grid -->
        <div
          v-for="s of stats"
          :key="s.value"
          class="stat-cell absolute flex flex-col items-end justify-between border border-black/40"
          :style="{
            left: s.left + 'px',
            top: s.top + 'px',
            width: s.w + 'px',
          }"
        >
          <span
            class="text-right text-[18px] font-semibold leading-[44px] tracking-[-0.54px] text-black"
          >
            {{ s.label }}
          </span>
          <span class="stat-num text-[#13315c]">{{ s.value }}</span>
        </div>

        <!-- quote -->
        <div
          class="absolute rounded-full"
          style="
            left: 369px;
            top: 2581px;
            width: 773px;
            height: 647px;
            background: radial-gradient(
              closest-side,
              rgba(189, 224, 254, 0.41) 0%,
              rgba(189, 224, 254, 0) 100%
            );
          "
        ></div>
        <p
          class="absolute text-center text-[18px] font-medium leading-[25px] tracking-[0.36px] text-black"
          style="left: 362px; top: 2767px; width: 788px"
        >
          «Die Anzahl der Anfragen über unsere Website und unser
          Google-Unternehmensprofil hat sich in den vergangenen 16 Monaten
          substanziell erhöht. Wir mussten infolgedessen unser Team personell
          verstärken, um die zusätzlichen Mandate ordnungsgemäss bearbeiten zu
          können.»
        </p>
        <p
          class="absolute text-center text-[16px] font-normal leading-[22px] tracking-[0.32px] text-black"
          style="left: 362px; top: 2889px; width: 788px"
        >
          — Philippe Bally, Zofingen Treuhand AG
        </p>
        <a
          href="/referenz-zofingen"
          class="btn-dark absolute"
          style="left: 607px; top: 2933px; width: 299px"
        >
          Zur vollständigen Fallstudie
        </a>

        <!-- ============================= OFFICE / PROBLEM ============================= -->
        <section
          class="absolute overflow-hidden"
          style="left: 0; top: 3101px; width: 1512px; height: 636px"
        >
          <BackgroundMedia
            :poster="`${IMG}/office.jpg`"
            :video="BEXO_VIDEOS.homeOffice"
            poster-alt="Bexolutions Agentur Büro Kanton Aargau"
            loading="lazy"
            class="absolute inset-0 h-full w-full"
          />
          <div class="absolute inset-0 bg-black/45"></div>

          <span
            class="absolute grid place-items-center rounded-full border border-white/50 bg-white/[0.23] text-[16px] font-medium text-white"
            style="left: 1223px; top: 48px; width: 158px; height: 44px"
          >
            Problem
          </span>
          <h2
            class="absolute text-[36px] font-semibold leading-[45px] text-white"
            style="left: 120px; top: 332px; width: 593px"
          >
            Ihre Firma ist gut, aber online kaum zu finden?
          </h2>
          <p
            class="absolute text-[18px] font-normal leading-[25px] tracking-[0.36px] text-white"
            style="left: 120px; top: 442px; width: 736px"
          >
            Neue Kunden kommen fast nur über Empfehlungen. Ihre Website steht,
            bringt aber kaum Anfragen. Mitbewerber erscheinen bei Google weiter
            oben, obwohl Ihr Angebot besser ist. Das ist ein
            Sichtbarkeitsproblem, kein Qualitätsproblem. Wir lösen es Schritt
            für Schritt entlang der Customer Journey.
          </p>
        </section>

        <!-- ============================= FEATURES ============================= -->
        <section
          ref="featSectionRef"
          class="absolute bg-[#f8f8f8]"
          style="left: 0; top: 3740px; width: 1512px; height: 1034px"
        >
          <p
            class="absolute text-[18px] font-normal leading-[25px] tracking-[0.36px] text-[#0e2138]"
            style="left: 120px; top: 145px; width: 588px"
          >
            Kein Flickenteppich aus Einzelmassnahmen, kein Agentur-Wirrwarr. In
            vier Bausteinen führen wir Interessenten von der ersten Suche bis
            zur Anfrage. Sie starten einzeln oder bekommen alles zusammen.
          </p>
          <h2
            class="absolute text-[36px] font-semibold leading-[50px] tracking-[0.72px] text-black"
            style="left: 768px; top: 132px; width: 638px"
          >
            Online Marketing aus einer Hand, das Interessenten zu Anfragen führt
          </h2>

          <!-- vertical-scroll drives this horizontal card track -->
          <div
            ref="featScrollRef"
            class="feat-scroll absolute"
            style="left: 0; top: 334px; width: 1512px"
          >
            <div
              ref="featTrackRef"
              class="feat-track flex will-change-transform"
              :style="{
                gap: '26px',
                padding: '0 120px 24px',
                transform: `translateX(${featTranslateX}px)`,
              }"
            >
              <article
                v-for="f of features"
                :key="f.title"
                class="flex shrink-0 flex-col justify-center gap-[22px] rounded-[30px] px-[19px]"
                style="width: 408px; height: 516px"
                :style="{ background: f.bg }"
              >
                <BackgroundMedia
                  v-if="f.video"
                  :poster="f.img"
                  :video="f.video"
                  :poster-alt="f.title"
                  loading="lazy"
                  class="w-full shrink-0 rounded-[22px]"
                  :style="{ height: f.imgH + 'px' }"
                />
                <NuxtImg
                  v-else
                  :src="f.img"
                  class="w-full shrink-0 rounded-[22px] object-cover"
                  :class="f.imgTop ? '' : 'order-last'"
                  :style="{ height: f.imgH + 'px' }"
                  :alt="f.title"
                  loading="lazy"
                />
                <div
                  class="rounded-[22px] border border-[#c4c4c4] px-[12px] py-[16px]"
                >
                  <h3
                    class="text-[24px] font-semibold leading-[34px] text-black"
                  >
                    {{ f.title }}
                  </h3>
                  <div class="my-[20px] h-px bg-black"></div>
                  <p
                    class="w-[335px] max-w-full text-[16px] font-medium leading-[22px] text-black"
                  >
                    {{ f.body }}
                  </p>
                  <NuxtLink
                    v-if="f.link"
                    :to="f.link.to"
                    class="mt-[12px] inline-block text-[16px] font-semibold leading-[22px] text-[#134074] underline"
                  >
                    {{ f.link.label }}
                  </NuxtLink>
                </div>
              </article>
            </div>
          </div>
        </section>

        <!-- ============================= STEPS (single bg) ============================= -->
        <section
          class="absolute overflow-hidden"
          :style="{
            left: '0',
            top: STEPS_SECTION_TOP + 'px',
            width: '1512px',
            height: '1282px',
          }"
        >
          <BackgroundMedia
            :poster="`${IMG}/quote-bg.jpg`"
            :video="BEXO_VIDEOS.homeSteps"
            poster-alt="Bexolutions Vorgehen — SEO und Marketing Prozess"
            loading="lazy"
            class="absolute inset-0 h-full w-full opacity-60"
          />

          <p
            class="absolute text-center text-[18px] font-normal leading-[25px] tracking-[0.36px] text-[#0e2138]"
            style="left: 686px; top: 24px; width: 141px"
          >
            Unser Vorgehen
          </p>
          <h2
            class="absolute text-center text-[36px] font-semibold leading-[50px] tracking-[0.72px] text-black"
            style="left: 440px; top: 66px; width: 633px"
          >
            Von der Gratis Website-Analyse zur Anfrage in vier Schritten
          </h2>

          <article
            v-for="st of steps"
            :key="st.n"
            class="absolute rounded-[29px] border border-[#d6d3d3]/50 bg-white"
            :style="{
              left: st.left + 'px',
              top: st.top + 'px',
              width: '376px',
              height: '428px',
              padding: '35px',
            }"
          >
            <div class="step-num text-[#bde0fe]">{{ st.n }}</div>
            <h4
              class="mt-[23px] whitespace-pre-line text-[24px] font-semibold leading-[34px] text-[#0e2138]"
            >
              {{ st.title }}
            </h4>
            <p
              class="mt-[23px] text-[18px] font-normal leading-[27px] text-[#134074]"
            >
              {{ st.body }}
            </p>
          </article>
        </section>

        <!-- ============================= WARUM ============================= -->
        <section
          class="absolute bg-[#f9f9f9]"
          style="left: 0; top: 6152px; width: 1512px; height: 1057px"
        >
          <p
            class="absolute text-[18px] font-normal leading-[25px] tracking-[0.36px] text-[#0e2138]"
            style="left: 120px; top: 82px; width: 400px"
          >
            Warum Bexolutions
          </p>
          <h2
            class="absolute text-[36px] font-semibold leading-[50px] tracking-[0.72px] text-black"
            style="left: 120px; top: 124px; width: 878px"
          >
            Warum KMU in der Deutschschweiz
            <br />
            auf Bexolutions setzen.
          </h2>

          <!-- image collage (relative to section top) -->
          <NuxtImg
            :src="`${IMG}/warum-1.png`"
            class="absolute rounded-[30px] object-cover"
            style="left: 120px; top: 281px; width: 341px; height: 428px"
            alt="Laptop mit Website der Zofingen Treuhand AG auf dem Schreibtisch"
            :width="341"
            :height="428"
            loading="lazy"
          />
          <NuxtImg
            :src="`${IMG}/warum-2.png`"
            class="absolute rounded-[30px] object-cover"
            style="left: 480px; top: 283px; width: 182px; height: 286px"
            alt="Hand skizziert Typografie in einem Notizbuch"
            :width="182"
            :height="286"
            loading="lazy"
          />
          <NuxtImg
            :src="`${IMG}/warum-3.png`"
            class="absolute rounded-[22px] object-cover object-[50%_78%]"
            style="left: 480px; top: 587px; width: 182px; height: 121px"
            alt="Kreativer Arbeitsplatz mit Designbüchern und Tablet"
            :width="182"
            :height="324"
            loading="lazy"
          />
          <NuxtImg
            :src="`${IMG}/warum-4.png`"
            class="absolute rounded-[30px] object-cover"
            style="left: 120px; top: 721px; width: 542px; height: 254px"
            alt="Offenes Markenbuch mit Corporate Design für Private Sprachkurse"
            :width="542"
            :height="254"
            loading="lazy"
          />

          <div
            class="absolute grid grid-cols-2 gap-x-[18px] gap-y-[11px] rounded-[30px] bg-[#ecf6ff] px-[16px] py-[10px]"
            style="left: 694px; top: 278px; width: 700px; height: 697px"
          >
            <div
              v-for="c of warumCards"
              :key="c.title"
              class="flex flex-col justify-center rounded-[22px] border border-[#c4c4c4] px-[12px]"
            >
              <h3 class="text-[24px] font-semibold leading-[34px] text-black">
                {{ c.title }}
              </h3>
              <div class="my-[20px] h-px bg-black"></div>
              <p class="text-[16px] font-medium leading-[22px] text-black">
                {{ c.body }}
              </p>
            </div>
          </div>
        </section>

        <!-- ============================= TREUHÄNDER BANNER ============================= -->
        <section
          class="absolute overflow-hidden rounded-[109px]"
          style="left: 71px; top: 7315px; width: 1371px; height: 434px"
        >
          <BackgroundMedia
            :poster="`${IMG}/treuhaender-bg.jpg`"
            :video="BEXO_VIDEOS.homeTreuhaender"
            poster-alt="Bexolutions Treuhänder und Steuerberater Marketing"
            loading="lazy"
            class="absolute inset-0 h-full w-full"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.7)"
          ></div>
          <div
            class="absolute inset-0 flex flex-col items-center"
            style="padding-top: 93px"
          >
            <h2
              class="text-center text-[36px] font-semibold leading-[43px] text-white"
            >
              Treuhänder oder Steuerberater?
              <br />
              SEO, die Mandanten bringt!
            </h2>
            <p
              class="mt-[22px] text-center text-[18px] font-normal leading-[25px] text-white"
              style="width: 740px"
            >
              Wir sind auf SEO für Treuhänder und Steuerberatungen in der
              Deutschschweiz spezialisiert. Das Ziel sind mehr Mandatsanfragen
              über Google, mit einer Website, die Ihre Arbeit verständlich
              erklärt.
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
                rgba(195, 218, 248, 0.4) 100%
              );
            "
          ></div>

          <p
            class="absolute text-center text-[18px] font-normal leading-[25px] tracking-[0.36px] text-[#0e2138]"
            style="left: 439px; top: 0; width: 633px"
          >
            Häufige Fragen
          </p>
          <h2
            class="absolute text-center text-[36px] font-semibold leading-[50px] tracking-[0.72px] text-black"
            style="left: 440px; top: 42px; width: 633px"
          >
            Häufige Fragen zu Online Marketing und SEO für KMU
          </h2>

          <div
            ref="faqListRef"
            class="absolute flex flex-col gap-[24px] pb-[133px]"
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
                <h4 class="text-[20px] font-bold leading-[25px] text-black">
                  {{ f.q }}
                </h4>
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

        <!-- ============================= CTA BILLBOARD ============================= -->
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
            :src="`${IMG}/billboard.jpg`"
            class="absolute inset-0 h-full w-full object-cover object-top"
            alt="Digitales Bexolutions-Werbeplakat in einer Bahnhofsumgebung"
            loading="lazy"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.75)"
          ></div>

          <h2
            class="absolute text-[36px] font-semibold leading-[50px] text-white"
            style="left: 106px; top: 336px; width: 736px"
          >
            Wo steht Ihre Website heute?
            <br />
            Wählen Sie Ihren Einstieg.
          </h2>
          <p
            class="absolute text-[18px] font-normal leading-[25px] text-white"
            style="left: 106px; top: 457px; width: 639px"
          >
            Sie erhalten eine einseitige Website-Prüfung mit Gesamtrisiko,
            wichtigsten Funden und den fünf Massnahmen mit der grössten Wirkung.
            Kostenlos und unverbindlich.
          </p>
          <div class="absolute flex" style="left: 106px; top: 556px; gap: 16px">
            <a
              :href="BEXO_CTA_ANALYSE.href"
              class="btn-primary"
              style="width: 331px"
            >
              {{ BEXO_CTA_ANALYSE.label }}
            </a>
            <a
              href="/referenz-zofingen"
              class="btn-outline-white"
              style="width: 234px"
            >
              Fallstudie ansehen
            </a>
          </div>
        </section>

        <BexoFooter :top="footerTop" />
      </div>
    </template>
  </BexoPageShell>
</template>

<style scoped>
  .canvas {
    position: relative;
    width: 1512px;
    flex: none;
    background: #ffffff;
  }

  /* buttons */
  .btn-primary,
  .btn-white,
  .btn-dark,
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
  .btn-white {
    background: #ffffff;
    color: #0e2138;
  }
  .btn-white:hover {
    background: #f2f2f2;
  }
  .btn-dark {
    background: #13315c;
    color: #ffffff;
  }
  .btn-dark:hover {
    background: #0e2138;
  }
  .btn-outline-white {
    color: #ffffff;
    border: 1px solid #ffffff;
  }
  .btn-outline-white:hover {
    background: rgba(255, 255, 255, 0.12);
  }

  /* stat numbers */
  .stat-cell {
    height: 343px;
    padding: 30px 43px 67px;
  }
  .stat-num {
    font-size: 100px;
    font-weight: 600;
    line-height: 44px;
    letter-spacing: -5px;
  }

  /* step numbers */
  .step-num {
    font-family: "Inter", ui-sans-serif, system-ui, sans-serif;
    font-size: 96px;
    font-weight: 700;
    line-height: 1;
  }

  /* logo marquee */
  .marquee {
    position: absolute;
    left: 0;
    width: 1512px;
    height: 80px;
    overflow: hidden;
  }
  .marquee-track {
    display: flex;
    width: max-content;
    height: 80px;
    align-items: center;
    will-change: transform;
  }
  .marquee-img {
    height: 80px;
    width: auto;
    flex: none;
    margin-right: 20px;
  }
  .marquee-left {
    animation: marquee-left 45s linear infinite;
  }
  .marquee-right {
    animation: marquee-right 45s linear infinite;
  }
  @keyframes marquee-left {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
  @keyframes marquee-right {
    from {
      transform: translateX(-50%);
    }
    to {
      transform: translateX(0);
    }
  }

  /* FAQ native accordion (works without JS) */
  .faq-item summary {
    list-style: none;
  }
  .faq-item summary::-webkit-details-marker {
    display: none;
  }
  .faq-item[open] .faq-vbar {
    display: none;
  }

  /* horizontal feature gallery — scroll-driven, no overflow drag */
  .feat-scroll {
    overflow: hidden;
  }
  .feat-track {
    width: max-content;
  }
</style>
