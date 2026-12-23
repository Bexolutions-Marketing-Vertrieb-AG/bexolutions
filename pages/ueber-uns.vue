<script setup lang="ts">
  import { ref } from "vue"
  import { definePageMeta, useHead } from "#imports"
  import BexoFooter from "~/components/bexo/BexoFooter.vue"
  import BexoPageShell from "~/components/bexo/BexoPageShell.vue"
  import UeberUnsMobile from "~/components/bexo/mobile/UeberUnsMobile.vue"
  import BackgroundMedia from "~/components/media/BackgroundMedia.vue"
  import { useCanvasScale } from "~/composables/useCanvasScale"
  import { useMarketingPageSeo } from "~/composables/useMarketingPageSeo"
  import { BEXO_CTA_TERMIN } from "~/constants/bexoNav"
  import { BEXO_VIDEOS } from "~/constants/bexoVideos"

  definePageMeta({ layout: false })

  const canvasRef = ref<HTMLElement | null>(null)
  useCanvasScale(canvasRef)

  const IMG = "/images/ueber-uns"
  const HOME = "/images/startseite"

  useHead({
    title: "Über uns — Bexolutions",
    htmlAttrs: { lang: "de-CH" },
  })

  useMarketingPageSeo({
    path: "/ueber-uns",
    title: "Über uns — Bexolutions",
    description:
      "Lernen Sie Bexolutions kennen — die Digitalagentur aus dem Kanton Aargau für SEO, Marketing und Vertrieb für Schweizer KMU.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Über uns", path: "/ueber-uns" },
    ],
  })

  const navLinks = [
    { l: "Über uns", to: "/ueber-uns" },
    { l: "Leistungen", to: "/leistungen" },
    { l: "Wissen", to: "/wissen" },
    { l: "Treuhänder", to: "/treuhaender" },
  ]

  const steps = [
    "Finden",
    "In Betracht ziehen",
    "Sich überzeugen",
    "Kontakt aufnehmen",
  ].map((title, i) => ({ title, left: 216 + i * 280 }))

  const facts = [
    {
      value: "2019",
      label: "in Hunzenschwil,\nKanton Aargau gegründet",
      left: 154,
    },
    {
      value: "10 Spezialisten",
      label:
        "Projektleitung, Webentwicklung,\nGrafikdesign, SEO, Ads, Visual Content",
      left: 556,
    },
    {
      value: "24 Stunden Arbeitszeit",
      label:
        "Vier Zeitzonen übergeben sich die Arbeit,\nwerktags wird rund um die Uhr gearbeitet",
      left: 958,
    },
  ]

  const visibility = [
    { value: "15", label: "Websites in unserer Betreuung", left: 184 },
    { value: "+2,7 Mio.", label: "Impressionen bei Google", left: 576 },
    { value: "+70'000", label: "Klicks auf diese Websites", left: 968 },
  ]

  const team = [
    { name: "Balaram Furrer", role: "Geschäftsführer", img: "balaram-furrer" },
    {
      name: "Georges Mauch",
      role: "Stv. Geschäftsführer",
      img: "georges-mauch",
    },
    {
      name: "Silvia Mondragon",
      role: "Projektleiterin",
      img: "silvia-mondragon",
    },
    {
      name: "Andrijana Stojanovic",
      role: "Backoffice",
      img: "andrijana-stojanovic",
    },
    { name: "Alberto Culebro", role: "Webentwickler", img: "alberto-culebro" },
    {
      name: "Fernanda Arciniega",
      role: "Grafik Designerin",
      img: "fernanda-arciniega",
    },
    { name: "Marc Krahnich", role: "SEO Experte", img: "marc-krahnich" },
    {
      name: "Chris Burger",
      role: "Strategischer Berater",
      img: "chris-burger",
    },
    { name: "Peter Gustafson", role: "Ads Manager", img: "peter-gustafson" },
    {
      name: "Darko Djalovic",
      role: "Foto- und Videopartner",
      img: "darko-djalovic",
    },
  ].map((m, i) => ({
    ...m,
    img: `${IMG}/team/${m.img}.jpg`,
    left: 120 + (i % 5) * 261,
    top: 3381 + Math.floor(i / 5) * 330,
  }))

  const principles = [
    {
      title: "Klarheit vor Komplexität",
      body: "Klare Verantwortung, Preis vor Start klar und ein Vorgehen, das Sie in wenigen Sätzen verstehen.",
      img: `${IMG}/principle-1.jpg`,
      imgTop: true,
      imgH: 255,
      padTop: 34,
      bg: "#ecf6ff",
      left: 131,
    },
    {
      title: "KI-gestützt, aber \nmenschlich geführt",
      body: "Wir setzen KI ein, wo sie Arbeit beschleunigt und verbessert. Strategie, Beziehung und Verantwortung bleiben beim Menschen. Immer.",
      img: `${IMG}/principle-2.jpg`,
      imgTop: false,
      imgH: 211,
      padTop: 19,
      bg: "#ffffff",
      left: 565,
    },
    {
      title: "Marktbeweis vor Meinung",
      body: "Wir entscheiden anhand von Zahlen, nicht nach Bauchgefühl. Keine Marketingentscheidung ohne Evidenz, dazu der Report, der zählt.",
      img: `${IMG}/principle-3.jpg`,
      imgTop: true,
      imgH: 241,
      padTop: 30,
      bg: "#ecf6ff",
      left: 999,
    },
  ]
</script>

<template>
  <BexoPageShell>
    <template #mobile>
      <UeberUnsMobile />
    </template>
    <template #desktop>
      <div ref="canvasRef" class="canvas">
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

        <!-- ============================= HERO BANNER ============================= -->
        <section
          class="absolute overflow-hidden rounded-[120px]"
          style="left: 71px; top: 237px; width: 1361px; height: 485px"
        >
          <BackgroundMedia
            :poster="`${IMG}/hero-bg.jpg`"
            :video="BEXO_VIDEOS.ueberUnsHero"
            poster-alt="Bexolutions Team und Agentur im Kanton Aargau"
            class="absolute inset-0 h-full w-full"
          />
          <div
            class="absolute inset-0"
            style="background: rgba(14, 33, 56, 0.7)"
          ></div>
          <div
            role="heading"
            aria-level="1"
            class="absolute text-[40px] font-semibold leading-[48px] text-white"
            style="left: 114px; top: 108px; width: 858px"
          >
            Das Team, das inhabergeführte KMU in der Deutschschweiz zu Anfragen
            führt
          </div>
          <p
            class="absolute text-[18px] font-normal leading-[25px] text-white"
            style="left: 114px; top: 226px; width: 697px"
          >
            Ohne gezielte Aufmerksamkeit finden Angebot und passender
            Interessent nicht zueinander. Wir sind das Team, das diese
            Verbindung für inhabergeführte Schweizer KMU täglich herstellt.
          </p>
          <a
            :href="BEXO_CTA_TERMIN.href"
            class="btn-primary absolute"
            style="left: 114px; top: 323px; width: 229px"
          >
            Gespräch buchen
          </a>
        </section>

        <!-- ============================= VIER SCHRITTE ============================= -->
        <section
          class="absolute overflow-hidden rounded-t-[60px] bg-[#ecf6ff]"
          style="left: 0; top: 786px; width: 1512px; height: 958px"
        >
          <div
            class="absolute rounded-full opacity-40"
            style="
              left: 370px;
              top: 131px;
              width: 773px;
              height: 647px;
              background: radial-gradient(
                closest-side,
                #bde0fe 0%,
                rgba(189, 224, 254, 0) 100%
              );
            "
          ></div>
          <h2
            class="absolute whitespace-nowrap text-center text-[40px] font-semibold leading-[44px] tracking-[0.8px] text-black"
            style="left: 306px; top: 96px; width: 900px"
          >
            Ihre Kunden entscheiden in vier Schritten.
          </h2>

          <div
            class="absolute bg-[#b8d4ed]"
            style="left: 336px; top: 235px; width: 840px; height: 2px"
          ></div>
          <ol>
            <li
              v-for="(s, i) of steps"
              :key="s.title"
              class="absolute flex flex-col items-center text-[#0e2138]"
              :style="{ left: s.left + 'px', top: '204px', width: '240px' }"
            >
              <span
                class="grid h-[64px] w-[64px] place-items-center rounded-full bg-[#0e2138] text-[28px] font-semibold leading-[36px] text-white"
              >
                {{ i + 1 }}
              </span>
              <span
                class="mt-[20px] whitespace-nowrap text-[22px] font-semibold leading-[30px]"
              >
                {{ s.title }}
              </span>
            </li>
          </ol>

          <p
            class="absolute text-center text-[24px] font-normal leading-[38px] text-[#0e2138]"
            style="left: 326px; top: 384px; width: 860px"
          >
            Wir bauen genau diese Kette, vom Fundament mit Website,
            Google-Profil und Messung bis zur Anfrage.
          </p>

          <p
            class="absolute grid place-items-center rounded-[24px] bg-white text-center text-[22px] font-normal leading-[32px] text-[#0e2138]"
            style="left: 212px; top: 524px; width: 528px; height: 168px"
          >
            <span>
              <strong class="font-semibold">Jede Phase hat eine Zahl,</strong>
              und im Report
              <br />
              sehen Sie, wo es noch leckt.
            </span>
          </p>
          <p
            class="absolute grid place-items-center rounded-[24px] bg-white text-center text-[22px] font-normal leading-[32px] text-[#0e2138]"
            style="left: 772px; top: 524px; width: 528px; height: 168px"
          >
            <span>
              <strong class="font-semibold">
                Verbindlich ist, was wir kontrollieren,
              </strong>
              <br />
              nämlich Fundament, Messung,
              <br />
              Inhalte und Report.
            </span>
          </p>

          <div
            v-for="x of [554, 956]"
            :key="x"
            class="absolute bg-[#b8d4ed]"
            :style="{
              left: x + 'px',
              top: '756px',
              width: '2px',
              height: '88px',
            }"
          ></div>
          <div
            v-for="f of facts"
            :key="f.value"
            class="absolute text-center text-[#0e2138]"
            :style="{ left: f.left + 'px', top: '770px', width: '400px' }"
          >
            <p class="text-[32px] font-semibold leading-[40px]">
              {{ f.value }}
            </p>
            <p
              class="mt-[6px] whitespace-pre text-[18px] font-normal leading-[26px]"
            >
              {{ f.label }}
            </p>
          </div>
        </section>

        <!-- ============================= SICHTBARKEIT ============================= -->
        <section
          class="absolute bg-white"
          style="left: 0; top: 1744px; width: 1512px; height: 530px"
        >
          <h2
            class="absolute whitespace-nowrap text-center text-[40px] font-semibold leading-[44px] tracking-[0.8px] text-black"
            style="left: 306px; top: 88px; width: 900px"
          >
            Sichtbarkeit der Websites, die wir betreuen.
          </h2>
          <div
            v-for="v of visibility"
            :key="v.value"
            class="absolute rounded-[24px] bg-[#0e2138] pt-[40px] text-center"
            :style="{
              left: v.left + 'px',
              top: '180px',
              width: '360px',
              height: '192px',
            }"
          >
            <p
              class="visibility-num text-[64px] font-semibold leading-[72px] text-white"
            >
              {{ v.value }}
            </p>
            <p
              class="mt-[12px] text-[20px] font-normal leading-[28px] text-[#d9e8f7]"
            >
              {{ v.label }}
            </p>
          </div>
          <p
            class="absolute text-center text-[15px] font-normal leading-[22px] text-[#596b80]"
            style="left: 306px; top: 420px; width: 900px"
          >
            Quelle Google Search Console, Suchtyp Web, 13.12.2025 bis 12.12.2026
          </p>
        </section>

        <!-- ============================= WARUM / VISION + MISSION ============================= -->
        <section
          class="absolute bg-[#f8f8f8]"
          style="left: 0; top: 2274px; width: 1512px; height: 824px"
        >
          <h2
            class="absolute whitespace-nowrap text-center text-[40px] font-semibold leading-[44px] tracking-[0.8px] text-black"
            style="left: 426px; top: 96px; width: 660px"
          >
            Warum wir tun, was wir tun.
          </h2>

          <!-- Vision card: image top, text bottom -->
          <article
            class="absolute rounded-[30px] bg-[#ecf6ff] px-[21px] pt-[34px]"
            style="left: 228px; top: 212px; width: 514px; height: 516px"
          >
            <NuxtImg
              :src="`${IMG}/vision.jpg`"
              class="w-full rounded-[22px] object-cover"
              style="height: 255px"
              alt="Unsere Vision — faire Chancen für Schweizer KMU"
            />
            <div
              class="mt-[22px] rounded-[22px] border border-[#c4c4c4] px-[11px] pt-[15px]"
              style="height: 172px"
            >
              <h3 class="text-[24px] font-semibold leading-[34px] text-black">
                Unsere Vision
              </h3>
              <div class="my-[19px] h-px w-[334px] bg-black/70"></div>
              <p
                class="text-[16px] font-medium leading-[22px] text-black"
                style="width: 378px"
              >
                Jedes KMU, das gute Arbeit leistet, wird online von den
                richtigen Kunden gefunden, unabhängig von Grösse oder
                Werbebudget.
              </p>
            </div>
          </article>

          <!-- Mission card: text top, image bottom -->
          <article
            class="absolute rounded-[30px] bg-white px-[22px] pt-[19px]"
            style="left: 768px; top: 212px; width: 516px; height: 516px"
          >
            <div
              class="rounded-[22px] border border-[#c4c4c4] px-[11px] pt-[15px]"
              style="height: 246px"
            >
              <h3 class="text-[24px] font-semibold leading-[34px] text-black">
                Unsere Mission
              </h3>
              <div class="my-[19px] h-px w-[334px] bg-black/70"></div>
              <p
                class="text-[16px] font-medium leading-[22px] text-black"
                style="width: 322px"
              >
                Wir machen KMU zuerst sichtbar und führen danach die richtigen
                Kunden zur Anfrage, mit Website, Google-Profil, klarer Botschaft
                und aktiver Ansprache. Messbar und transparent.
              </p>
            </div>
            <NuxtImg
              :src="`${IMG}/mission.jpg`"
              class="mt-[22px] w-full rounded-[22px] object-cover"
              style="height: 211px"
              alt="Unsere Mission — messbares Marketing für KMU"
            />
          </article>
        </section>

        <!-- ============================= TEAM ============================= -->
        <p
          class="absolute text-[32px] font-semibold leading-[45px] tracking-[0.6px] text-black"
          style="left: 120px; top: 3194px; width: 692px"
        >
          Die Menschen hinter Bexolutions.
        </p>
        <p
          class="absolute text-[20px] font-normal leading-[28px] tracking-[0.4px] text-[#0e2138]"
          style="left: 120px; top: 3256px; width: 575px"
        >
          Lernen Sie die Köpfe kennen, die Ihr Marketingsystem mit festen Rollen
          aufbauen, betreiben und täglich optimieren.
        </p>
        <figure
          v-for="m of team"
          :key="m.name"
          class="team-card absolute overflow-hidden rounded-full"
          :style="{
            left: m.left + 'px',
            top: m.top + 'px',
            width: '230px',
            height: '282px',
          }"
        >
          <NuxtImg
            :src="m.img"
            class="h-full w-full object-cover"
            :alt="`Porträt von ${m.name}`"
            :width="460"
            :height="564"
            loading="lazy"
          />
          <figcaption
            class="absolute inset-x-0 bottom-0 whitespace-nowrap pt-[132px] text-center text-white"
            style="height: 220px"
          >
            <span class="block text-[18px] font-semibold leading-[25px]">
              {{ m.name }}
            </span>
            <span class="block text-[14px] font-normal leading-[21px]">
              {{ m.role }}
            </span>
          </figcaption>
        </figure>
        <p
          class="absolute text-[20px] font-normal leading-[28px] tracking-[0.4px] text-[#0e2138]"
          style="left: 120px; top: 4062px; width: 575px"
        >
          Wir wachsen weiter. Wenn Sie Teil eines ambitionierten Teams sein
          möchten, das Schweizer KMU systematisch wachsen lässt, melden Sie
          sich.
        </p>
        <a
          href="/kontakt"
          class="btn-outline absolute"
          style="left: 707px; top: 4082px; width: 307px"
        >
          Spontanbewerbung senden
        </a>

        <!-- ============================= PRINZIPIEN ============================= -->
        <section
          class="absolute bg-[#f8f8f8]"
          style="left: 0; top: 4242px; width: 1512px; height: 821px"
        >
          <h2
            class="absolute text-center text-[32px] font-semibold leading-[45px] tracking-[0.6px] text-black"
            style="left: 100px; top: 96px; width: 1312px"
          >
            Nicht Versprechen. Prinzipien.
          </h2>

          <article
            v-for="p of principles"
            :key="p.title"
            class="absolute flex flex-col gap-[22px] rounded-[30px] px-[19px]"
            :style="{
              left: p.left + 'px',
              top: '209px',
              width: '408px',
              height: '516px',
              paddingTop: p.padTop + 'px',
              background: p.bg,
            }"
          >
            <NuxtImg
              :src="p.img"
              class="w-full flex-none rounded-[22px] object-cover"
              :class="p.imgTop ? '' : 'order-last object-[50%_64%]'"
              :style="{ height: p.imgH + 'px' }"
              :alt="p.title.replace(/\s+/g, ' ')"
            />
            <div
              class="rounded-[22px] border border-[#c4c4c4] px-[11px] pb-[17px] pt-[15px]"
            >
              <h3
                class="whitespace-pre-line text-[24px] font-semibold leading-[34px] text-black"
              >
                {{ p.title }}
              </h3>
              <div class="my-[19px] h-px w-[334px] bg-black/70"></div>
              <p
                class="text-[16px] font-medium leading-[22px] text-black"
                style="width: 322px"
              >
                {{ p.body }}
              </p>
            </div>
          </article>
        </section>

        <!-- ============================= NETZWERK ============================= -->
        <section
          class="absolute bg-white"
          style="
            left: 0;
            top: 5065px;
            width: 1512px;
            height: 1068px;
            box-shadow: inset 0 4px 16.6px rgba(0, 0, 0, 0.05);
          "
        >
          <span
            class="absolute grid place-items-center rounded-[16px] bg-[#ecf6ff] text-[20px] font-normal leading-[28px] tracking-[0.4px] text-[#0e2138]"
            style="left: 118px; top: 90px; width: 103px; height: 48px"
          >
            Partner
          </span>
          <h2
            class="absolute text-[32px] font-semibold leading-[45px] tracking-[0.6px] text-black"
            style="left: 118px; top: 155px; width: 878px"
          >
            Ein Netzwerk, das für Sie arbeitet.
          </h2>
          <p
            class="absolute text-[20px] font-normal leading-[28px] tracking-[0.4px] text-black"
            style="left: 118px; top: 217px; width: 710px"
          >
            Ausgewählte Partner und Technologien ergänzen unser Kernteam, wo
            Spezialwissen oder Infrastruktur den Unterschied machen.
          </p>

          <!-- Orbitype (big, dark) -->
          <article
            class="absolute overflow-hidden rounded-[26px]"
            style="left: 118px; top: 329px; width: 840px; height: 399px"
          >
            <NuxtImg
              :src="`${IMG}/orbitype-bg.jpg`"
              class="absolute inset-0 h-full w-full object-cover"
              alt="Orbitype — Agentic Cloud OS Hintergrund"
            />
            <div
              class="absolute inset-0"
              style="background: rgba(0, 0, 0, 0.7)"
            ></div>
            <NuxtImg
              :src="`${IMG}/logo-orbitype.png`"
              class="absolute"
              style="left: 47px; top: 138px; width: 201px; height: 52px"
              alt="Orbitype"
            />
            <h3
              class="absolute text-[20px] font-semibold leading-[28px] tracking-[0.4px] text-white"
              style="left: 47px; top: 202px; width: 366px"
            >
              Orbitype
              <br />
              <span class="text-[18px] font-bold leading-[25px]">
                Zertifizierter Premium-Partner
              </span>
            </h3>
            <p
              class="absolute text-[16px] font-medium leading-[22px] tracking-[0.3px] text-white"
              style="left: 47px; top: 267px; width: 726px"
            >
              Orbitype ist ein Agentic Cloud OS und die KI-Technologie, auf der
              unsere systembasierten Marketinglösungen aufbauen. Von
              automatisierter Content-Produktion über intelligentes CRM bis zur
              Multi-Plattform-Distribution. Als zertifizierter Premium-Partner
              setzen wir Orbitype für Schweizer KMU ein, die mit KI-Technologie
              systematisch wachsen wollen.
            </p>
          </article>

          <!-- Mauch.biz (bottom-left, white) -->
          <article
            class="absolute rounded-[26px] border border-[#939191] bg-white p-[45px]"
            style="left: 118px; top: 748px; width: 840px; height: 230px"
          >
            <NuxtImg
              :src="`${IMG}/mauch-logo.png`"
              class="object-contain"
              style="width: 76px; height: 75px"
              alt="Mauch.biz"
            />
            <h3
              class="mt-[12px] text-[20px] font-semibold leading-[28px] tracking-[0.4px] text-[#262424]"
            >
              Mauch.biz
            </h3>
            <p
              class="mt-[6px] text-[16px] font-medium leading-[22px] tracking-[0.3px] text-[#262424]"
            >
              Strategische Unternehmensberatung und Geschäftsentwicklung.
              <br />
              Enger strategischer Partner für komplexe Wachstumsprojekte.
            </p>
          </article>

          <!-- BNI (top-right, white) -->
          <article
            class="absolute rounded-[26px] border border-[#939191] bg-white p-[28px]"
            style="left: 982px; top: 329px; width: 408px; height: 303px"
          >
            <NuxtImg
              :src="`${IMG}/logo-bni.png`"
              class="object-contain object-left"
              style="height: 38px; width: auto"
              alt="BNI"
            />
            <h3
              class="mt-[12px] text-[20px] font-semibold leading-[28px] tracking-[0.4px] text-[#262424]"
            >
              BNI Schweiz
              <br />
              <span class="text-[18px] font-bold leading-[25px]">
                Business Network International
              </span>
            </h3>
            <p
              class="mt-[10px] text-[16px] font-medium leading-[22px] tracking-[0.3px] text-[#262424]"
            >
              Weltweit das grösste professionelle Unternehmensnetzwerk für
              Empfehlungsmarketing. Balaram Furrer ist aktiv im BNI-Netzwerk,
              mit Zugang zu hunderten von Unternehmerinnen und Unternehmern in
              der Region.
            </p>
          </article>

          <!-- Antarius (bottom-right, dark) -->
          <article
            class="absolute overflow-hidden rounded-[26px]"
            style="left: 982px; top: 654px; width: 410px; height: 324px"
          >
            <NuxtImg
              :src="`${IMG}/antarius-bg.jpg`"
              class="absolute inset-0 h-full w-full object-cover"
              alt="Antarius — digitale Infrastruktur"
            />
            <div
              class="absolute inset-0"
              style="background: rgba(0, 0, 0, 0.6)"
            ></div>
            <NuxtImg
              :src="`${IMG}/logo-antarius.png`"
              class="absolute"
              style="left: 28px; top: 166px; width: 165px; height: 32px"
              alt="Antarius"
            />
            <h3
              class="absolute text-[20px] font-semibold leading-[28px] tracking-[0.4px] text-white"
              style="left: 28px; top: 210px; width: 366px"
            >
              Antarius
            </h3>
            <p
              class="absolute text-[16px] font-medium leading-[22px] tracking-[0.3px] text-white"
              style="left: 28px; top: 250px; width: 269px"
            >
              Spezialist für digitale Infrastruktur und Systemintegration.
            </p>
          </article>
        </section>

        <!-- ============================= MAP / LOCATIONS ============================= -->
        <section
          class="absolute bg-[#fcfcfc]"
          style="left: 0; top: 6177px; width: 1512px; height: 799px"
        >
          <NuxtImg
            :src="`${IMG}/worldmap.png`"
            class="absolute opacity-40"
            style="left: 108px; top: 55px; width: 1300px; height: 689px"
            alt="Weltkarte mit Bexolutions-Standorten"
          />

          <p
            class="absolute whitespace-nowrap text-center text-[28px] font-semibold leading-[39px] tracking-[0.56px] text-black"
            style="left: 540px; top: 333px; width: 430px"
          >
            Wir sind wo Sie uns brauchen.
          </p>

          <div
            class="absolute whitespace-nowrap text-center tracking-[0.02em] text-black"
            style="left: 721px; top: 144px; width: 280px"
          >
            <p class="text-[20px] font-semibold leading-[28px]">
              🇨🇭 Schweiz, Hauptsitz
            </p>
            <p class="text-[18px] font-normal leading-[25px]">
              Fabrikweg 1a
              <br />
              5502 Hunzenschwil, Aargau
            </p>
          </div>
          <div
            class="absolute whitespace-nowrap text-center tracking-[0.02em] text-black"
            style="left: 761px; top: 236px; width: 200px"
          >
            <p class="text-[20px] font-semibold leading-[28px]">
              🇦🇹 Österreich
            </p>
            <p class="text-[18px] font-normal leading-[25px]">Remote-Team</p>
          </div>
          <div
            class="absolute whitespace-nowrap text-center tracking-[0.02em] text-black"
            style="left: 227px; top: 317px; width: 200px"
          >
            <p class="text-[20px] font-semibold leading-[28px]">🇲🇽 Mexiko</p>
            <p class="text-[18px] font-normal leading-[25px]">Remote-Team</p>
          </div>
          <div
            class="absolute whitespace-nowrap text-center tracking-[0.02em] text-black"
            style="left: 912px; top: 455px; width: 220px"
          >
            <p class="text-[20px] font-semibold leading-[28px]">
              🇮🇩 Indonesien, Bali
            </p>
            <p class="text-[18px] font-normal leading-[25px]">Remote-Team</p>
          </div>
        </section>

        <!-- ============================= CTA BILLBOARD ============================= -->
        <section
          class="absolute overflow-hidden rounded-t-[200px]"
          style="left: 0; top: 6851px; width: 1512px; height: 679px"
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
            style="left: 122px; top: 402px; width: 701px"
          >
            Sie haben Ziele. Wir sind interessiert.
          </h2>
          <p
            class="absolute text-[20px] font-normal leading-[28px] text-white"
            style="left: 122px; top: 482px; width: 639px"
          >
            Nehmen Sie Kontakt mit uns auf. Wir zeigen Ihnen in 20 Minuten, was
            für Ihr Unternehmen möglich ist.
          </p>
          <a
            :href="BEXO_CTA_TERMIN.href"
            class="btn-primary absolute"
            style="left: 122px; top: 562px; width: 229px"
          >
            Gespräch buchen
          </a>
        </section>

        <BexoFooter :top="7495" />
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
    height: 8149px;
    flex: none;
    background: #ffffff;
  }
  /* navy logo mark (recolour shared white asset via mask) */
  .nav-logo {
    background-color: #0e2138;
    -webkit-mask: url("/images/startseite/logo-mark.png") center / contain
      no-repeat;
    mask: url("/images/startseite/logo-mark.png") center / contain no-repeat;
  }

  /* buttons */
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

  /* dark fade behind name and role, as in Figma */
  .team-card figcaption {
    background: linear-gradient(
      to bottom,
      rgba(14, 33, 56, 0) 24%,
      rgba(14, 33, 56, 0.8) 100%
    );
  }
</style>
