<script setup lang="ts">
  import CheckHeading from "~/components/bexo/check/_CheckHeading.vue"
  import { CHECK_FAQ, CHECK_IMG } from "~/constants/sichtbarkeitCheck"

  const PRIVACY_WORD = "Datenschutzerklärung"

  function splitAnswer(answer: string): [string, string] | null {
    const at = answer.indexOf(PRIVACY_WORD)
    if (at < 0) return null
    return [answer.slice(0, at), answer.slice(at + PRIVACY_WORD.length)]
  }
</script>

<template>
  <section
    class="flex flex-col items-center gap-[48px] bg-white px-[120px] py-[96px]"
  >
    <CheckHeading :label="CHECK_FAQ.label" :title="CHECK_FAQ.title" />
    <div class="flex w-[1082px] flex-col gap-[20px] text-[#0e2138]">
      <details
        v-for="f of CHECK_FAQ.items"
        :key="f.q"
        open
        class="check-faq rounded-[20px] border border-[#0e2138] px-[40px] py-[28px]"
      >
        <summary class="flex cursor-pointer list-none items-center gap-[14px]">
          <h3 class="min-w-0 flex-1 text-[20px] font-bold leading-[26px]">
            {{ f.q }}
          </h3>
          <span
            class="relative block h-[6px] w-[20px] shrink-0"
            aria-hidden="true"
          >
            <NuxtImg
              :src="CHECK_IMG.faqMinus"
              alt=""
              class="absolute left-[-1px] top-[-1px] block h-[8px] w-[22px] max-w-none"
            />
            <span
              class="check-faq-vbar absolute left-[6px] top-[-8px] h-[22px] w-[8px] bg-[#0e2138]"
            ></span>
          </span>
        </summary>
        <p class="mt-[14px] text-[18px] font-normal leading-[28px]">
          <template v-if="splitAnswer(f.a)">
            {{ splitAnswer(f.a)![0] }}
            <a href="/datenschutz" class="hover:underline">
              {{ PRIVACY_WORD }}
            </a>
            {{ splitAnswer(f.a)![1] }}
          </template>
          <template v-else>{{ f.a }}</template>
        </p>
      </details>
    </div>
  </section>
</template>

<style scoped>
  .check-faq summary {
    list-style: none;
  }
  .check-faq summary::-webkit-details-marker {
    display: none;
  }
  .check-faq[open] .check-faq-vbar {
    display: none;
  }
</style>
