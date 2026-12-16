<script setup lang="ts">
  import CheckHeading from "~/components/bexo/check/_CheckHeading.vue"
  import { CHECK_ABLAUF } from "~/constants/sichtbarkeitCheck"
</script>

<template>
  <section class="flex flex-col gap-[48px] bg-[#0e2138] px-[120px] py-[96px]">
    <CheckHeading
      :label="CHECK_ABLAUF.label"
      :title="CHECK_ABLAUF.title"
      tone="light"
    />
    <div class="flex items-stretch gap-[24px] text-[#0e2138]">
      <article
        v-for="(s, i) of CHECK_ABLAUF.steps"
        :key="s.nr"
        class="flex min-w-0 flex-1 flex-col gap-[14px] rounded-[20px] bg-white p-[32px]"
      >
        <p class="text-[64px] font-extrabold leading-[81px]">{{ s.nr }}</p>
        <h3 class="text-[22px] font-semibold leading-[30px]">{{ s.title }}</h3>
        <p
          class="text-[18px] font-normal leading-[25px]"
          :class="i === 0 ? 'w-[262px]' : ''"
        >
          {{ s.text }}
        </p>
      </article>
    </div>
  </section>
</template>
