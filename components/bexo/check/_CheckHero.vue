<script setup lang="ts">
  import {
    CHECK_CTA_LABEL,
    CHECK_EXAMPLE,
    CHECK_HERO,
    CHECK_TOOL_URL,
  } from "~/constants/sichtbarkeitCheck"
</script>

<template>
  <section
    class="flex items-center gap-[80px] bg-[#f1f6fc] px-[120px] py-[96px]"
  >
    <div class="flex w-[620px] shrink-0 flex-col items-start gap-[26px]">
      <p
        class="relative top-px w-full text-[13px] font-semibold tracking-[1.04px] text-[#0e2138]"
      >
        {{ CHECK_HERO.eyebrow }}
      </p>
      <h1
        class="relative top-px w-full text-[48px] font-bold leading-[60.48px] text-[#13315c]"
      >
        <span v-for="l of CHECK_HERO.h1Lines" :key="l" class="block">
          {{ l + " " }}
        </span>
      </h1>
      <p class="w-full text-[18px] font-normal leading-[28px] text-[#0e2138]">
        {{ CHECK_HERO.intro }}
      </p>
      <p class="w-[470px] text-[15px] font-medium text-[#0e2138]">
        {{ CHECK_HERO.note }}
      </p>
      <a
        :href="CHECK_TOOL_URL"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-[30px] bg-[#0e2138] px-[46px] py-[12px] text-[16px] font-medium text-white transition hover:brightness-125"
      >
        {{ CHECK_CTA_LABEL }}
      </a>
    </div>

    <div
      class="flex w-[572px] shrink-0 flex-col gap-[18px] rounded-[24px] bg-white p-[32px] shadow-[0px_12px_32px_0px_#0d21381a]"
    >
      <p class="text-[12px] font-semibold tracking-[0.72px] text-[#546274]">
        {{ CHECK_EXAMPLE.label }}
      </p>
      <p class="text-[16px] font-medium leading-[20px] text-[#0e2138]">
        {{ CHECK_EXAMPLE.company }}
      </p>
      <p class="text-[14px] font-normal text-[#546274]">
        {{ CHECK_EXAMPLE.query }}
      </p>
      <p class="text-[30px] font-semibold leading-[38px] text-[#0e2138]">
        {{ CHECK_EXAMPLE.result }}
      </p>
      <div
        v-for="r of CHECK_EXAMPLE.rows"
        :key="r.name"
        class="flex flex-col gap-[6px] border-t border-[#dde6f0] py-[14px]"
      >
        <div class="flex items-center gap-[12px]">
          <p class="min-w-0 flex-1 text-[16px] font-semibold text-[#0e2138]">
            {{ r.name }}
          </p>
          <span
            class="whitespace-nowrap rounded-[14px] px-[12px] py-[5px] text-[13px] font-semibold"
            :class="
              r.found
                ? 'bg-[#e3f2e8] text-[#14532d]'
                : 'bg-[#eceff2] text-[#546274]'
            "
          >
            {{ r.found ? "Gefunden" : "Nicht gefunden" }}
          </span>
        </div>
        <p v-if="r.detail" class="text-[14px] font-normal text-[#546274]">
          {{ r.detail }}
        </p>
      </div>
      <p class="text-[13px] font-normal text-[#546274]">
        {{ CHECK_EXAMPLE.aiNote }}
      </p>
    </div>
  </section>
</template>
