<script setup lang="ts">
  import BexoSection from "~/components/bexo/BexoSection.vue"
  import SichtbarkeitCheckMobileProof from "~/components/bexo/mobile/SichtbarkeitCheckMobileProof.vue"
  import {
    CHECK_ABLAUF,
    CHECK_CTA_LABEL,
    CHECK_EXAMPLE,
    CHECK_GRUENDE,
    CHECK_HERO,
    CHECK_IMG,
    CHECK_NUTZEN,
    CHECK_TOOL_URL,
  } from "~/constants/sichtbarkeitCheck"
</script>

<template>
  <div class="min-w-0 text-[#0e2138]">
    <BexoSection class="bg-[#f1f6fc]">
      <p class="text-xs font-semibold tracking-[0.08em]">
        {{ CHECK_HERO.eyebrow }}
      </p>
      <h1 class="mt-3 text-[32px] font-bold leading-tight text-[#13315c]">
        {{ CHECK_HERO.h1Lines.join(" ") }}
      </h1>
      <p class="mt-4 text-base leading-relaxed">{{ CHECK_HERO.intro }}</p>
      <p class="mt-4 text-sm font-medium">{{ CHECK_HERO.note }}</p>
      <a
        :href="CHECK_TOOL_URL"
        target="_blank"
        rel="noopener noreferrer"
        class="bexo-btn-navy bexo-btn-block mt-6"
      >
        {{ CHECK_CTA_LABEL }}
      </a>

      <div
        class="mt-8 rounded-[24px] bg-white p-5 shadow-[0_12px_32px_#0d21381a]"
      >
        <p class="text-[11px] font-semibold tracking-[0.06em] text-[#546274]">
          {{ CHECK_EXAMPLE.label }}
        </p>
        <p class="mt-3 text-base font-medium">{{ CHECK_EXAMPLE.company }}</p>
        <p class="mt-1 text-sm text-[#546274]">{{ CHECK_EXAMPLE.query }}</p>
        <p class="mt-3 text-2xl font-semibold leading-snug">
          {{ CHECK_EXAMPLE.result }}
        </p>
        <div
          v-for="r of CHECK_EXAMPLE.rows"
          :key="r.name"
          class="mt-3 border-t border-[#dde6f0] pt-3"
        >
          <div class="flex items-start justify-between gap-3">
            <p class="min-w-0 break-words text-sm font-semibold">
              {{ r.name }}
            </p>
            <span
              class="shrink-0 whitespace-nowrap rounded-[14px] px-3 py-1 text-xs font-semibold"
              :class="
                r.found
                  ? 'bg-[#e3f2e8] text-[#14532d]'
                  : 'bg-[#eceff2] text-[#546274]'
              "
            >
              {{ r.found ? "Gefunden" : "Nicht gefunden" }}
            </span>
          </div>
          <p v-if="r.detail" class="mt-1 text-sm text-[#546274]">
            {{ r.detail }}
          </p>
        </div>
        <p class="mt-3 text-xs text-[#546274]">{{ CHECK_EXAMPLE.aiNote }}</p>
      </div>
    </BexoSection>

    <BexoSection>
      <p class="text-center text-base">{{ CHECK_NUTZEN.label }}</p>
      <h2 class="mt-2 text-center text-2xl font-semibold leading-snug">
        {{ CHECK_NUTZEN.title }}
      </h2>
      <div class="mt-6 flex flex-col gap-4">
        <article
          v-for="c of CHECK_NUTZEN.cards"
          :key="c.title"
          class="relative rounded-[20px] border border-[#0e2138] p-5"
        >
          <NuxtImg
            :src="c.icon"
            alt=""
            width="32"
            height="32"
            class="absolute right-5 top-5 h-8 w-8"
          />
          <h3 class="pr-12 text-xl font-semibold leading-snug">
            {{ c.title }}
          </h3>
          <p class="mt-3 text-base leading-relaxed">{{ c.text }}</p>
        </article>
      </div>
      <NuxtImg
        :src="CHECK_IMG.nutzenFoto"
        alt="Menschen gehen an einer Betonwand vorbei"
        class="mt-6 h-[200px] w-full rounded-[24px] object-cover"
      />
    </BexoSection>

    <BexoSection class="bg-[#0e2138]">
      <p class="text-center text-base text-white">{{ CHECK_ABLAUF.label }}</p>
      <h2
        class="mt-2 text-center text-2xl font-semibold leading-snug text-white"
      >
        {{ CHECK_ABLAUF.title }}
      </h2>
      <div class="mt-6 flex flex-col gap-4">
        <article
          v-for="s of CHECK_ABLAUF.steps"
          :key="s.nr"
          class="rounded-[20px] bg-white p-5"
        >
          <p class="text-5xl font-extrabold">{{ s.nr }}</p>
          <h3 class="mt-2 text-xl font-semibold leading-snug">{{ s.title }}</h3>
          <p class="mt-2 text-base leading-relaxed">{{ s.text }}</p>
        </article>
      </div>
    </BexoSection>

    <BexoSection>
      <p class="text-center text-base">{{ CHECK_GRUENDE.label }}</p>
      <h2 class="mt-2 text-center text-2xl font-semibold leading-snug">
        {{ CHECK_GRUENDE.title }}
      </h2>
      <p class="mt-4 text-center text-base leading-relaxed">
        {{ CHECK_GRUENDE.intro }}
      </p>
      <div class="mt-6 flex flex-col gap-4">
        <article
          v-for="c of CHECK_GRUENDE.cards"
          :key="c.title"
          class="rounded-[20px] border border-[#0e2138] p-5"
        >
          <h3 class="text-xl font-semibold leading-snug">{{ c.title }}</h3>
          <p class="mt-2 text-base leading-relaxed">{{ c.text }}</p>
        </article>
      </div>
      <p class="mt-6 text-center text-base leading-relaxed">
        {{ CHECK_GRUENDE.bridge }}
      </p>
    </BexoSection>

    <SichtbarkeitCheckMobileProof />
  </div>
</template>
