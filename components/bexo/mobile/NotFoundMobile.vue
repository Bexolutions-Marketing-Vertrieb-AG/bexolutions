<script setup lang="ts">
  import BexoSection from "~/components/bexo/BexoSection.vue"
  import { BEXO_CTA_TERMIN } from "~/constants/bexoNav"
  import {
    NOT_FOUND_CTA_HOME,
    NOT_FOUND_CTA_TERMIN_LABEL,
    NOT_FOUND_IMG,
    NOT_FOUND_LINKS,
    type TErrorCopy,
  } from "~/constants/notFound"

  defineProps<{ copy: TErrorCopy }>()
</script>

<template>
  <BexoSection class="bg-[#f1f6fc] text-[#0e2138]">
    <p class="text-[40px] font-bold leading-tight tracking-[2px]">
      {{ copy.code }}
    </p>
    <h1 class="mt-3 text-[28px] font-semibold leading-[1.3] text-black">
      <span v-for="line of copy.titleLines" :key="line" class="block">
        {{ line }}
      </span>
    </h1>

    <div class="mt-6 border-l-4 border-[#0e2138] py-3 pl-4">
      <p class="text-xs font-semibold tracking-[1.5px]">{{ copy.label }}</p>
      <div class="mt-2 text-base leading-relaxed">
        <p v-for="line of copy.textLines" :key="line">{{ line }}</p>
      </div>
    </div>

    <h2 class="mt-8 text-xl font-semibold">{{ copy.linksTitle }}</h2>
    <ul class="mt-2 flex flex-col">
      <li v-for="n of NOT_FOUND_LINKS" :key="n.to">
        <a
          :href="n.to"
          class="flex min-h-11 items-center gap-2 text-base font-semibold transition hover:opacity-70"
        >
          {{ n.l }}
          <span aria-hidden="true">→</span>
        </a>
      </li>
    </ul>

    <div class="mt-6 flex flex-col gap-3 sm:flex-row">
      <a
        :href="NOT_FOUND_CTA_HOME.href"
        class="bexo-btn-navy bexo-btn-block"
        style="background: #0e2138"
      >
        {{ NOT_FOUND_CTA_HOME.label }}
      </a>
      <a :href="BEXO_CTA_TERMIN.href" class="bexo-btn-primary bexo-btn-block">
        {{ NOT_FOUND_CTA_TERMIN_LABEL }}
      </a>
    </div>

    <NuxtImg
      :src="NOT_FOUND_IMG.src"
      :alt="NOT_FOUND_IMG.alt"
      class="mt-8 aspect-[5/6] w-full rounded-[24px] object-cover object-right sm:aspect-[4/3]"
      loading="lazy"
    />
  </BexoSection>
</template>
