<script setup lang="ts">
  import { ref } from "vue"
  import { definePageMeta, useHead } from "#imports"
  import BexoFooter from "~/components/bexo/BexoFooter.vue"
  import BexoPageShell from "~/components/bexo/BexoPageShell.vue"
  import CheckAblauf from "~/components/bexo/check/_CheckAblauf.vue"
  import CheckBeweis from "~/components/bexo/check/_CheckBeweis.vue"
  import CheckCta from "~/components/bexo/check/_CheckCta.vue"
  import CheckFaq from "~/components/bexo/check/_CheckFaq.vue"
  import CheckGruende from "~/components/bexo/check/_CheckGruende.vue"
  import CheckHeader from "~/components/bexo/check/_CheckHeader.vue"
  import CheckHero from "~/components/bexo/check/_CheckHero.vue"
  import CheckNutzen from "~/components/bexo/check/_CheckNutzen.vue"
  import CheckWeiter from "~/components/bexo/check/_CheckWeiter.vue"
  import SichtbarkeitCheckMobile from "~/components/bexo/mobile/SichtbarkeitCheckMobile.vue"
  import { useCanvasScale } from "~/composables/useCanvasScale"
  import { useMarketingPageSeo } from "~/composables/useMarketingPageSeo"
  import { BEXO_FOOTER_H } from "~/constants/bexoFooter"

  definePageMeta({ layout: false })

  const canvasRef = ref<HTMLElement | null>(null)
  useCanvasScale(canvasRef)

  const TITLE = "Google-Sichtbarkeit prüfen: Gratis-Check für KMU"

  useHead({
    title: TITLE,
    titleTemplate: null,
    htmlAttrs: { lang: "de-CH" },
  })

  useMarketingPageSeo({
    path: "/google-sichtbarkeit-check",
    title: TITLE,
    description:
      "Wird Ihre Firma bei Google gefunden? Der Gratis-Check zeigt, ob Sie im Kartenpaket, in Google Maps und in den Suchergebnissen erscheinen.",
    ogImage: "/images/google-sichtbarkeit-check/og.jpg",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Gratis-Check", path: "/google-sichtbarkeit-check" },
    ],
  })
</script>

<template>
  <BexoPageShell>
    <template #mobile>
      <SichtbarkeitCheckMobile />
    </template>
    <template #desktop>
      <div ref="canvasRef" class="canvas">
        <CheckHeader />
        <CheckHero />
        <CheckNutzen />
        <CheckAblauf />
        <CheckGruende />
        <CheckBeweis />
        <CheckWeiter />
        <CheckFaq />
        <CheckCta />
        <div class="relative" :style="{ height: BEXO_FOOTER_H + 'px' }">
          <BexoFooter :top="0" />
        </div>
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
    /* The Figma frame uses line-height: normal; body defaults to 24px. */
    line-height: normal;
  }
</style>
