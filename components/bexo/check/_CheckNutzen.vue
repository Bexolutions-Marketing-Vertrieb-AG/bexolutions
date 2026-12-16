<script setup lang="ts">
  import CheckHeading from "~/components/bexo/check/_CheckHeading.vue"
  import { CHECK_IMG, CHECK_NUTZEN } from "~/constants/sichtbarkeitCheck"
</script>

<template>
  <section class="flex flex-col gap-[48px] bg-white px-[120px] py-[96px]">
    <CheckHeading :label="CHECK_NUTZEN.label" :title="CHECK_NUTZEN.title" />
    <div class="grid grid-cols-2 gap-[24px]">
      <article
        v-for="c of CHECK_NUTZEN.cards"
        :key="c.title"
        class="relative flex flex-col gap-[14px] rounded-[20px] border border-[#0e2138] bg-white p-[32px]"
      >
        <h3 class="text-[22px] font-semibold leading-[30px] text-[#0e2138]">
          {{ c.title }}
        </h3>
        <p class="text-[16px] font-normal leading-[25px] text-[#0e2138]">
          {{ c.text }}
        </p>
        <NuxtImg
          :src="c.icon"
          alt=""
          width="32"
          height="32"
          class="absolute right-[32px] top-[32px] block h-[32px] w-[32px]"
        />
      </article>
    </div>
    <div class="relative h-[410px] w-full overflow-hidden rounded-[30px]">
      <NuxtImg
        :src="CHECK_IMG.nutzenFoto"
        alt="Menschen gehen an einer Betonwand vorbei"
        class="absolute left-[0.25%] top-[-91.62%] block h-[232.68%] w-full max-w-none"
      />
    </div>
  </section>
</template>
