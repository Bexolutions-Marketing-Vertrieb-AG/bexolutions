<script setup lang="ts">
  import CheckBeweisDetails from "~/components/bexo/check/_CheckBeweisDetails.vue"
  import CheckHeading from "~/components/bexo/check/_CheckHeading.vue"
  import { CHECK_BEWEIS, CHECK_IMG } from "~/constants/sichtbarkeitCheck"
</script>

<template>
  <section class="flex flex-col gap-[48px] bg-[#0e2138] px-[120px] py-[96px]">
    <CheckHeading
      :label="CHECK_BEWEIS.label"
      :title="CHECK_BEWEIS.title"
      tone="light"
      align="left"
    >
      <p
        class="w-[707px] text-[18px] font-normal leading-[28px] text-[#c9d6e6]"
      >
        {{ CHECK_BEWEIS.intro }}
      </p>
    </CheckHeading>

    <div
      class="flex items-center gap-[64px] rounded-[20px] bg-[#13315c] px-[48px] py-[40px]"
    >
      <div class="flex min-w-0 flex-1 flex-col gap-[6px]">
        <p class="text-[96px] font-bold leading-[104px] text-[#bde0fe]">
          {{ CHECK_BEWEIS.main.number }}
        </p>
        <p class="text-[24px] font-semibold leading-[32px] text-white">
          {{ CHECK_BEWEIS.main.text }}
        </p>
        <p class="text-[18px] font-normal leading-[25px] text-[#c9d6e6]">
          {{ CHECK_BEWEIS.main.compare }}
        </p>
      </div>
      <div class="flex min-w-0 flex-1 flex-col gap-[14px]">
        <p class="text-[14px] font-medium leading-[20px] text-[#c9d6e6]">
          {{ CHECK_BEWEIS.composedLabel }}
        </p>
        <div
          v-for="c of CHECK_BEWEIS.composed"
          :key="c.label"
          class="flex items-center gap-[16px]"
        >
          <p
            class="whitespace-nowrap text-[40px] font-bold leading-[40px] text-white"
          >
            {{ c.number }}
          </p>
          <p
            class="min-w-0 flex-1 text-[18px] font-normal leading-[28px] text-[#c9d6e6]"
          >
            {{ c.label }}
          </p>
        </div>
      </div>
    </div>

    <div class="relative h-[279px] w-full overflow-hidden rounded-[30px]">
      <NuxtImg
        :src="CHECK_IMG.beweisFoto"
        alt="Person zeigt auf einen Marketingbericht mit Diagrammen"
        class="absolute left-0 top-[-109.86%] block h-[303.98%] w-full max-w-none"
      />
    </div>

    <div class="flex items-start gap-[24px]">
      <article
        v-for="t of CHECK_BEWEIS.tiles"
        :key="t.title"
        class="flex min-w-0 flex-1 flex-col gap-[10px] rounded-[20px] bg-white p-[32px] text-[#0e2138]"
      >
        <h3 class="text-[18px] font-semibold leading-[26px]">{{ t.title }}</h3>
        <p
          class="text-[32px] font-semibold leading-[40px] tracking-[-0.32px] text-[#13315c]"
        >
          {{ t.range }}
        </p>
        <p class="text-[18px] font-normal leading-[25px]">{{ t.plus }}</p>
        <p class="text-[13px] font-normal leading-[18px]">
          {{ CHECK_BEWEIS.tileHint }}
        </p>
      </article>
    </div>

    <CheckBeweisDetails />
  </section>
</template>
