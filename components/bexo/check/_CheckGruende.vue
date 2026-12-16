<script setup lang="ts">
  import CheckHeading from "~/components/bexo/check/_CheckHeading.vue"
  import { CHECK_GRUENDE } from "~/constants/sichtbarkeitCheck"
</script>

<template>
  <section
    class="flex flex-col items-center gap-[48px] bg-white px-[120px] py-[96px] text-[#0e2138]"
  >
    <CheckHeading :label="CHECK_GRUENDE.label" :title="CHECK_GRUENDE.title" />
    <p class="w-[918px] text-center text-[18px] font-normal leading-[28px]">
      {{ CHECK_GRUENDE.intro }}
    </p>
    <div class="flex w-full items-stretch gap-[24px]">
      <article
        v-for="c of CHECK_GRUENDE.cards"
        :key="c.title"
        class="flex min-w-0 flex-1 flex-col gap-[14px] rounded-[20px] border border-[#0e2138] bg-white p-[32px]"
      >
        <h3 class="text-[22px] font-semibold leading-[30px]">{{ c.title }}</h3>
        <p class="text-[18px] font-normal leading-[25px]">{{ c.text }}</p>
      </article>
    </div>
    <p class="w-full text-center text-[18px] font-normal leading-[28px]">
      {{ CHECK_GRUENDE.bridge }}
    </p>
  </section>
</template>
