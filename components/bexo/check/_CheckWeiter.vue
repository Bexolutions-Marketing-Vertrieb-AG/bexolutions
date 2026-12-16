<script setup lang="ts">
  import CheckHeading from "~/components/bexo/check/_CheckHeading.vue"
  import { CHECK_WEITER } from "~/constants/sichtbarkeitCheck"
</script>

<template>
  <section
    class="flex flex-col gap-[48px] bg-[#f1f6fc] px-[120px] py-[96px] text-[#0e2138]"
  >
    <CheckHeading :label="CHECK_WEITER.label" :title="CHECK_WEITER.title" />
    <div class="flex items-stretch gap-[24px]">
      <article
        v-for="s of CHECK_WEITER.steps"
        :key="s.title"
        class="flex min-w-0 flex-1 flex-col gap-[12px] rounded-[20px] bg-white p-[32px]"
      >
        <p class="text-[18px] font-normal">{{ s.label }}</p>
        <h3 class="text-[22px] font-semibold leading-[30px]">{{ s.title }}</h3>
        <p class="text-[40px] font-bold leading-[50px]">
          <span>{{ s.price }}</span>
          <span v-if="s.priceSuffix" class="text-[20px] leading-[0]">
            {{ s.priceSuffix }}
          </span>
        </p>
        <p class="text-[18px] font-normal leading-[25px]">{{ s.text }}</p>
      </article>
    </div>
  </section>
</template>
