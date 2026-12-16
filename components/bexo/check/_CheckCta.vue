<script setup lang="ts">
  import {
    CHECK_CTA,
    CHECK_CTA_LABEL,
    CHECK_IMG,
    CHECK_TOOL_URL,
  } from "~/constants/sichtbarkeitCheck"
</script>

<template>
  <section class="bg-white px-[120px] pb-[96px]">
    <div
      class="relative flex flex-col items-center gap-[24px] overflow-hidden rounded-[60px] p-[64px]"
    >
      <NuxtImg
        :src="CHECK_IMG.ctaFoto"
        alt=""
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div class="absolute inset-0 bg-[#0e2138b3]"></div>
      <h2
        class="relative w-full text-center text-[36px] font-semibold leading-[46px] text-white"
      >
        {{ CHECK_CTA.title }}
      </h2>
      <p class="relative w-full text-center text-[18px] font-normal text-white">
        {{ CHECK_CTA.text }}
      </p>
      <a
        :href="CHECK_TOOL_URL"
        target="_blank"
        rel="noopener noreferrer"
        class="relative rounded-[30px] bg-[#bde0fe] px-[46px] py-[12px] text-[16px] font-medium leading-[20px] text-[#0e2138] transition hover:brightness-95"
      >
        {{ CHECK_CTA_LABEL }}
      </a>
    </div>
  </section>
</template>
