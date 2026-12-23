<script setup lang="ts">
  import { computed, ref } from "vue"
  import { definePageMeta, useHead } from "#imports"
  import BexoFooter from "~/components/bexo/BexoFooter.vue"
  import BexoPageShell from "~/components/bexo/BexoPageShell.vue"
  import WissenMobile from "~/components/bexo/mobile/WissenMobile.vue"
  import BlogCanvasCard from "~/components/blog/BlogCanvasCard.vue"
  import { useCanvasScale } from "~/composables/useCanvasScale"
  import { useMarketingPageSeo } from "~/composables/useMarketingPageSeo"
  import { useWissenListing } from "~/composables/useWissenListing"
  import { BEXO_FOOTER_H } from "~/constants/bexoFooter"
  import { BEXO_CTA_KONTAKT, BEXO_CTA_TERMIN } from "~/constants/bexoNav"
  import {
    WISSEN_CATEGORY_SECTIONS,
    WISSEN_FILTER_CHIPS,
    getWissenCategoryLabel,
    getWissenFilterPath,
    type WissenCategoryFilter,
  } from "~/constants/wissenCategories"
  import type { IBlog } from "~/types/dto/IBlog"
  import {
    getBlogExcerpt,
    getBlogFeaturedTitle,
    getBlogCanvasRowHeight,
  } from "~/utils/blogs"

  definePageMeta({ layout: false })

  const canvasRef = ref<HTMLElement | null>(null)
  useCanvasScale(canvasRef)

  const IMG = "/images/wissen"
  const HOME = "/images/startseite"
  const CARD_FALLBACK = `${IMG}/card.jpg`
  const FEATURED_FALLBACK = `${IMG}/featured-article.jpg`

  const CARD_COLS = 3
  const CARD_WIDTH = 411
  const CARD_GAP_X = 17
  const CARD_GRID_WIDTH = CARD_WIDTH * CARD_COLS + CARD_GAP_X * (CARD_COLS - 1)
  const CARD_GRID_LEFT = 120
  const CARD_ROW_GAP = 20
  const FILTERED_GRID_TOP = 1850
  const ALLE_FIRST_DIVIDER = 1909
  const DIVIDER_TO_LABEL = 64
  const DIVIDER_TO_CARDS = 124
  const CARDS_TO_NEXT_DIVIDER = 64
  const GRID_TO_NEWSLETTER = 96
  const NEWSLETTER_TO_BILLBOARD = 470
  /**
   * Hidden until a newsletter exists. Before setting this to true, connect a
   * real sign-up and add the newsletter to the privacy policy.
   */
  const SHOW_NEWSLETTER = false
  const BILLBOARD_H = 679

  const {
    selectedFilter,
    isAlleSelected,
    featuredBlog,
    filteredListBlogs,
    hasMore,
    remainingCount,
    loadMore,
    blogsForSection,
  } = useWissenListing()

  const loadMoreLabel = computed(() => {
    const next = Math.min(remainingCount.value, 9)
    return next > 0 ? `Mehr laden (${next})` : "Mehr laden"
  })

  function chunkBlogs(blogs: IBlog[], size: number): IBlog[][] {
    const rows: IBlog[][] = []
    for (let i = 0; i < blogs.length; i += size) {
      rows.push(blogs.slice(i, i + size))
    }
    return rows
  }

  interface IAlleSectionLayout {
    filter: WissenCategoryFilter
    blogs: IBlog[]
    hasMore: boolean
    divider: number
    height: number
  }

  /** One row with the newest articles per category; the link leads to the rest. */
  const alleSections = computed(() => {
    let divider = ALLE_FIRST_DIVIDER
    const sections: IAlleSectionLayout[] = []
    for (const { filter } of WISSEN_CATEGORY_SECTIONS) {
      const all = blogsForSection(filter)
      if (all.length === 0) continue
      const blogs = all.slice(0, CARD_COLS)
      const height = getBlogCanvasRowHeight(blogs)
      sections.push({
        filter,
        blogs,
        hasMore: all.length > CARD_COLS,
        divider,
        height,
      })
      divider += DIVIDER_TO_CARDS + height + CARDS_TO_NEXT_DIVIDER
    }
    return sections
  })

  const filteredRows = computed(() => {
    const rows = chunkBlogs(filteredListBlogs.value, CARD_COLS)
    let top = FILTERED_GRID_TOP
    return rows.map((blogs) => {
      const height = getBlogCanvasRowHeight(blogs)
      const row = { blogs, top, height }
      top += height + CARD_ROW_GAP
      return row
    })
  })

  const gridContentEnd = computed(() => {
    if (isAlleSelected.value) {
      const last = alleSections.value[alleSections.value.length - 1]
      return last
        ? last.divider + DIVIDER_TO_CARDS + last.height
        : ALLE_FIRST_DIVIDER
    }
    if (filteredRows.value.length === 0) return FILTERED_GRID_TOP
    const last = filteredRows.value[filteredRows.value.length - 1]!
    const loadMoreExtra = hasMore.value ? 64 : 0
    return last.top + last.height + loadMoreExtra
  })

  const newsletterTop = computed(
    () => gridContentEnd.value + GRID_TO_NEWSLETTER,
  )
  const billboardTop = computed(
    () => newsletterTop.value + (SHOW_NEWSLETTER ? NEWSLETTER_TO_BILLBOARD : 0),
  )
  const footerTop = computed(() => billboardTop.value + BILLBOARD_H)
  const canvasHeight = computed(() => footerTop.value + BEXO_FOOTER_H)

  const filteredLoadMoreTop = computed(() => {
    if (filteredRows.value.length === 0) return FILTERED_GRID_TOP + 20
    const last = filteredRows.value[filteredRows.value.length - 1]!
    return last.top + last.height + CARD_ROW_GAP
  })

  useHead({
    title: "Wissen für KMU: SEO, GEO und Online Marketing",
    titleTemplate: null,
    htmlAttrs: { lang: "de-CH" },
  })

  useMarketingPageSeo({
    path: "/wissen",
    title: "Wissen für KMU: SEO, GEO und Online Marketing",
    description:
      "Marketing-Blog von Bexolutions: SEO, Local SEO, LinkedIn und KI-Sichtbarkeit für Schweizer KMU und Treuhänder.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Wissen", path: "/wissen" },
    ],
  })

  const navLinks = [
    { l: "Über uns", to: "/ueber-uns" },
    { l: "Leistungen", to: "/leistungen" },
    { l: "Wissen", to: "/wissen" },
    { l: "Treuhänder", to: "/treuhaender" },
  ]
</script>

<template>
  <BexoPageShell>
    <template #mobile>
      <WissenMobile />
    </template>
    <template #desktop>
      <div
        ref="canvasRef"
        class="canvas"
        :style="{ height: canvasHeight + 'px' }"
      >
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

        <!-- ============================= HERO CARD ============================= -->
        <section
          class="absolute rounded-[30px] bg-[#f9f9f9]"
          style="left: 120px; top: 252px; width: 1272px; height: 326px"
        >
          <div
            role="heading"
            aria-level="1"
            class="absolute left-1/2 -translate-x-1/2 text-center text-[40px] font-semibold leading-[56px] text-black"
            style="top: 64px; width: 1130px"
          >
            Wissen aus der Praxis.
            <br />
            SEO, Google und KI-Sichtbarkeit für inhabergeführte KMU.
          </div>
          <p
            class="absolute left-1/2 -translate-x-1/2 text-center text-[18px] font-medium leading-[25px] text-black"
            style="top: 202px; width: 933px"
          >
            Beiträge zu SEO, Local SEO, KI-Sichtbarkeit und LinkedIn,
            geschrieben aus der Arbeit mit Kunden. Aus der Praxis von Balaram
            Furrer und dem Bexolutions Team.
          </p>
        </section>

        <!-- featured hero image -->
        <div
          class="absolute overflow-hidden rounded-[30px]"
          style="left: 120px; top: 614px; width: 1272px; height: 410px"
        >
          <NuxtImg
            :src="`${IMG}/hero-feature.jpg`"
            class="h-full w-full object-cover"
            alt="Zwei Personen arbeiten gemeinsam an Laptops"
          />
        </div>

        <!-- intro paragraph -->
        <p
          class="absolute left-1/2 -translate-x-1/2 text-center text-[20px] font-medium leading-[24px] text-black"
          style="top: 1106px; width: 840px"
        >
          Wir schreiben über das, was wir für Kunden umsetzen und messen.
        </p>

        <!-- filter chips -->
        <div
          class="absolute flex items-center justify-center"
          style="left: 120px; top: 1218px; width: 1272px; gap: 12px"
        >
          <NuxtLink
            v-for="chip of WISSEN_FILTER_CHIPS"
            :key="chip"
            :to="getWissenFilterPath(chip)"
            class="grid h-[44px] place-items-center rounded-full px-7 text-[14px] font-medium leading-[18px] text-[#0e2138] transition"
            :class="
              selectedFilter === chip
                ? 'bg-[#bde0fe]'
                : 'bg-[#f9f9f9] hover:bg-[#eef6ff]'
            "
            :aria-current="selectedFilter === chip ? 'page' : undefined"
          >
            {{ getWissenCategoryLabel(chip) }}
          </NuxtLink>
        </div>

        <!-- ============================= FEATURED ARTICLE ============================= -->
        <section
          v-if="featuredBlog"
          class="absolute overflow-hidden rounded-[30px] bg-[#f1f1f1]"
          style="left: 121px; top: 1358px; width: 1272px; height: 455px"
        >
          <NuxtImg
            :src="featuredBlog.heroImage || FEATURED_FALLBACK"
            class="absolute left-0 top-0 h-full object-cover"
            style="width: 648px"
            :alt="getBlogFeaturedTitle(featuredBlog)"
          />
          <div class="absolute" style="left: 687px; top: 66px; width: 533px">
            <h2
              class="text-[28px] font-semibold leading-[39px] text-black"
              style="width: 495px"
            >
              {{ getBlogFeaturedTitle(featuredBlog) }}
            </h2>
            <p
              class="feat-body mt-[16px] min-h-[102px] text-[18px] font-medium leading-[27px] text-black"
            >
              {{ getBlogExcerpt(featuredBlog) }}
            </p>
            <p
              class="mt-[16px] text-[20px] font-normal leading-[28px] text-black"
            >
              {{ getWissenCategoryLabel(featuredBlog.category) }} ·
              {{ featuredBlog.readTime }}
            </p>
            <a
              :href="`/wissen/${featuredBlog.slug}`"
              class="btn-primary mt-[16px]"
              style="width: 198px"
            >
              Weiterlesen →
            </a>
          </div>
        </section>

        <!-- ============================= FILTERED GRID (category selected) ============================= -->
        <template v-if="!isAlleSelected">
          <div
            v-for="(row, ri) of filteredRows"
            :key="'filtered-row-' + ri"
            class="absolute grid items-stretch"
            :style="{
              left: CARD_GRID_LEFT + 'px',
              top: row.top + 'px',
              width: CARD_GRID_WIDTH + 'px',
              height: row.height + 'px',
              gridTemplateColumns: `repeat(${CARD_COLS}, ${CARD_WIDTH}px)`,
              columnGap: CARD_GAP_X + 'px',
            }"
          >
            <BlogCanvasCard
              v-for="b of row.blogs"
              :key="b.slug"
              :blog="b"
              :fallback-image="CARD_FALLBACK"
            />
          </div>
          <button
            v-if="hasMore"
            type="button"
            class="btn-primary absolute"
            :style="{
              left: '548px',
              top: filteredLoadMoreTop + 'px',
              width: '280px',
            }"
            @click="loadMore"
          >
            {{ loadMoreLabel }}
          </button>
        </template>

        <!-- ============================= ARTICLE GRID (Alle) ============================= -->
        <template v-if="isAlleSelected">
          <template v-for="cat of alleSections" :key="cat.filter">
            <div
              class="absolute bg-[#4b4c56]"
              :style="{
                left: '120px',
                top: cat.divider + 'px',
                width: CARD_GRID_WIDTH + 'px',
                height: '1px',
              }"
            ></div>
            <div
              class="absolute flex items-baseline justify-between"
              :style="{
                left: '120px',
                top: cat.divider + DIVIDER_TO_LABEL + 'px',
                width: CARD_GRID_WIDTH + 'px',
              }"
            >
              <h2 class="text-[20px] font-medium leading-[25px] text-black">
                {{ getWissenCategoryLabel(cat.filter) }}
              </h2>
              <NuxtLink
                v-if="cat.hasMore"
                :to="getWissenFilterPath(cat.filter)"
                class="text-[16px] font-medium leading-[20px] text-[#134074] transition hover:opacity-70"
                :aria-label="`Mehr anzeigen: ${getWissenCategoryLabel(cat.filter)}`"
                :aria-current="undefined"
              >
                Mehr anzeigen →
              </NuxtLink>
            </div>
            <div
              class="absolute grid items-stretch"
              :style="{
                left: CARD_GRID_LEFT + 'px',
                top: cat.divider + DIVIDER_TO_CARDS + 'px',
                width: CARD_GRID_WIDTH + 'px',
                height: cat.height + 'px',
                gridTemplateColumns: `repeat(${CARD_COLS}, ${CARD_WIDTH}px)`,
                columnGap: CARD_GAP_X + 'px',
              }"
            >
              <BlogCanvasCard
                v-for="b of cat.blogs"
                :key="b.slug"
                :blog="b"
                :fallback-image="CARD_FALLBACK"
              />
            </div>
          </template>
        </template>

        <!-- radial glow behind the last cards and the newsletter -->
        <div
          class="pointer-events-none absolute overflow-hidden"
          :style="{
            left: '0',
            top: newsletterTop - 364 + 'px',
            width: '1512px',
            height: '992px',
            zIndex: -1,
          }"
        >
          <div class="glow absolute" style="left: 622px; top: 0"></div>
        </div>

        <!-- ============================= NEWSLETTER ============================= -->
        <section
          v-if="SHOW_NEWSLETTER"
          class="absolute rounded-[80px] bg-[#ecf6ff]"
          :style="{
            left: '219px',
            top: newsletterTop + 'px',
            width: '1056px',
            height: '349px',
          }"
        >
          <h2
            class="absolute left-1/2 -translate-x-1/2 text-center text-[32px] font-semibold leading-[38px] text-black"
            style="top: 44px; width: 1000px"
          >
            Neues Wissen direkt in Ihr Postfach.
          </h2>
          <p
            class="absolute left-1/2 -translate-x-1/2 text-center text-[18px] font-normal leading-[22px] text-black"
            style="top: 106px; width: 864px"
          >
            Jeden Monat die wichtigsten Entwicklungen zu SEO, KI-Sichtbarkeit
            und digitalem Marketing, kompakt für KMU-Inhaber in der
            Deutschschweiz. Abmeldung jederzeit.
          </p>
          <!-- No newsletter service exists yet, so there is no email field. -->
          <div
            class="absolute flex items-center justify-between rounded-[30px] border-[0.5px] border-black bg-white"
            style="
              left: 149px;
              top: 178px;
              width: 758px;
              height: 84px;
              padding: 20px 20px 20px 30px;
            "
          >
            <span class="text-[16px] font-normal leading-[19px] text-black/70">
              Anmeldung über unser Kontaktformular
            </span>
            <a
              :href="BEXO_CTA_KONTAKT.href"
              class="btn-primary"
              style="width: 237px"
            >
              Anmelden
            </a>
          </div>
          <p
            class="absolute left-1/2 -translate-x-1/2 text-center text-[16px] font-normal leading-[19px] text-black"
            style="top: 286px; width: 1000px"
          >
            Wir senden höchstens einmal pro Monat.
          </p>
        </section>

        <!-- ============================= BILLBOARD BAND ============================= -->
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
            style="background: rgba(14, 33, 56, 0.75)"
          ></div>
          <h2
            class="absolute text-[40px] font-semibold leading-[56px] text-white"
            style="left: 136px; top: 257px; width: 498px"
          >
            Sie möchten umsetzen, was Sie hier lesen?
          </h2>
          <p
            class="absolute text-[20px] font-normal leading-[28px] text-white"
            style="left: 136px; top: 393px; width: 639px"
          >
            Buchen Sie ein Gespräch von 20 Minuten. Wir schauen uns Ihre
            aktuelle Google-Präsenz an und sagen Ihnen konkret, was als Nächstes
            sinnvoll ist.
          </p>
          <a
            :href="BEXO_CTA_TERMIN.href"
            class="btn-primary absolute"
            style="left: 136px; top: 501px; width: 317px"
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
    isolation: isolate;
    background: #ffffff;
  }
  .glow {
    width: 1069px;
    height: 992px;
    background: radial-gradient(
      closest-side,
      rgba(255, 175, 204, 0.41) 0%,
      rgba(189, 224, 254, 0) 100%
    );
  }
  .feat-body {
    font-family: "Manrope", ui-sans-serif, system-ui, sans-serif;
  }

  .nav-logo {
    background-color: #0e2138;
    -webkit-mask: url("/images/startseite/logo-mark.png") center / contain
      no-repeat;
    mask: url("/images/startseite/logo-mark.png") center / contain no-repeat;
  }

  .btn-primary,
  .btn-navy {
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
</style>
