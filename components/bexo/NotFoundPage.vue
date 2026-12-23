<script setup lang="ts">
  import { ref } from "vue"
  import BexoFooter from "~/components/bexo/BexoFooter.vue"
  import BexoPageShell from "~/components/bexo/BexoPageShell.vue"
  import CheckHeader from "~/components/bexo/check/_CheckHeader.vue"
  import NotFoundMobile from "~/components/bexo/mobile/NotFoundMobile.vue"
  import { useCanvasScale } from "~/composables/useCanvasScale"
  import { BEXO_CTA_TERMIN } from "~/constants/bexoNav"
  import {
    NOT_FOUND_COPY,
    NOT_FOUND_CTA_HOME,
    NOT_FOUND_CTA_TERMIN_LABEL,
    NOT_FOUND_IMG,
    NOT_FOUND_LINKS,
    type TErrorCopy,
  } from "~/constants/notFound"

  withDefaults(defineProps<{ copy?: TErrorCopy }>(), {
    copy: () => NOT_FOUND_COPY,
  })

  const canvasRef = ref<HTMLElement | null>(null)
  useCanvasScale(canvasRef)
</script>

<template>
  <BexoPageShell>
    <template #mobile>
      <NotFoundMobile :copy="copy" />
    </template>
    <template #desktop>
      <div ref="canvasRef" class="canvas">
        <CheckHeader />

        <section
          class="flex items-center gap-[152px] bg-[#f1f6fc] px-[120px] py-[96px] text-[#0e2138]"
        >
          <div class="flex w-[620px] flex-col items-start gap-[26px]">
            <p class="text-[56px] font-bold tracking-[2px]">{{ copy.code }}</p>
            <h1 class="text-[40px] font-semibold leading-[1.4] text-black">
              <span v-for="line of copy.titleLines" :key="line" class="block">
                {{ line }}
              </span>
            </h1>

            <div
              class="flex h-[140px] flex-col justify-center gap-[13px] border-l-4 border-[#0e2138] pl-[20px]"
            >
              <p class="text-[12px] font-semibold tracking-[1.5px]">
                {{ copy.label }}
              </p>
              <div class="w-[503px] text-[18px]">
                <p v-for="line of copy.textLines" :key="line">{{ line }}</p>
              </div>
            </div>

            <h2 class="text-[24px] font-semibold">{{ copy.linksTitle }}</h2>
            <ul class="flex flex-col gap-[26px]">
              <li v-for="n of NOT_FOUND_LINKS" :key="n.to" class="flex">
                <a
                  :href="n.to"
                  class="text-[17px] font-semibold leading-[21px] transition hover:opacity-70"
                >
                  {{ n.l }}
                  <span aria-hidden="true" class="ml-[4px]">→</span>
                </a>
              </li>
            </ul>

            <div class="flex gap-[16px]">
              <a
                :href="NOT_FOUND_CTA_HOME.href"
                class="cta bg-[#0e2138] text-white hover:brightness-125"
              >
                {{ NOT_FOUND_CTA_HOME.label }}
              </a>
              <a
                :href="BEXO_CTA_TERMIN.href"
                class="cta bg-[#bde0fe] text-[#0e2138] hover:brightness-95"
              >
                {{ NOT_FOUND_CTA_TERMIN_LABEL }}
              </a>
            </div>
          </div>

          <NuxtImg
            :src="NOT_FOUND_IMG.src"
            :alt="NOT_FOUND_IMG.alt"
            class="h-[600px] w-[500px] shrink-0 rounded-[24px] object-cover object-right"
            loading="lazy"
          />
        </section>

        <BexoFooter />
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

  .cta {
    display: grid;
    place-items: center;
    width: 237px;
    height: 44px;
    border-radius: 30px;
    font-size: 16px;
    font-weight: 500;
    transition: filter 0.15s ease;
  }
</style>
