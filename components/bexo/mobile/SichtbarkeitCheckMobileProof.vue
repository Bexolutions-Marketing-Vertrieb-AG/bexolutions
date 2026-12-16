<script setup lang="ts">
  import BexoSection from "~/components/bexo/BexoSection.vue"
  import {
    CHECK_BEWEIS,
    CHECK_CTA,
    CHECK_CTA_LABEL,
    CHECK_FAQ,
    CHECK_IMG,
    CHECK_TOOL_URL,
    CHECK_WEITER,
  } from "~/constants/sichtbarkeitCheck"

  const { main, composed, tiles, quote, views, platforms, reviews } =
    CHECK_BEWEIS
</script>

<template>
  <div class="min-w-0 text-[#0e2138]">
    <BexoSection class="bg-[#0e2138]">
      <p class="text-base text-[#bde0fe]">{{ CHECK_BEWEIS.label }}</p>
      <h2 class="mt-2 text-2xl font-semibold leading-snug text-white">
        {{ CHECK_BEWEIS.title }}
      </h2>
      <p class="mt-3 text-base leading-relaxed text-[#c9d6e6]">
        {{ CHECK_BEWEIS.intro }}
      </p>

      <div class="mt-6 rounded-[20px] bg-[#13315c] p-5">
        <p class="text-[64px] font-bold leading-none text-[#bde0fe]">
          {{ main.number }}
        </p>
        <p class="mt-2 text-xl font-semibold leading-snug text-white">
          {{ main.text }}
        </p>
        <p class="mt-1 text-base text-[#c9d6e6]">{{ main.compare }}</p>
        <p class="mt-5 text-sm font-medium text-[#c9d6e6]">
          {{ CHECK_BEWEIS.composedLabel }}
        </p>
        <div
          v-for="c of composed"
          :key="c.label"
          class="mt-2 flex items-baseline gap-3"
        >
          <span class="text-3xl font-bold text-white">{{ c.number }}</span>
          <span class="text-base text-[#c9d6e6]">{{ c.label }}</span>
        </div>
      </div>

      <NuxtImg
        :src="CHECK_IMG.beweisFoto"
        alt="Person zeigt auf einen Marketingbericht mit Diagrammen"
        class="mt-6 h-[180px] w-full rounded-[24px] object-cover"
      />

      <div class="mt-6 flex flex-col gap-4">
        <article
          v-for="t of tiles"
          :key="t.title"
          class="rounded-[20px] bg-white p-5"
        >
          <h3 class="text-lg font-semibold">{{ t.title }}</h3>
          <p class="mt-2 text-[28px] font-bold leading-tight text-[#13315c]">
            {{ t.range }}
          </p>
          <p class="mt-1 text-base">{{ t.plus }}</p>
          <p class="mt-1 text-xs">{{ CHECK_BEWEIS.tileHint }}</p>
        </article>
      </div>

      <figure class="m-0 mt-6 rounded-[20px] bg-[#bde0fe] p-5">
        <p class="text-5xl font-bold leading-none" aria-hidden="true">«</p>
        <blockquote class="m-0 mt-3 text-lg font-medium leading-relaxed">
          {{ quote.text }}
        </blockquote>
        <figcaption class="mt-4">
          <span class="block text-base font-semibold">{{ quote.name }}</span>
          <span class="block text-sm">{{ quote.company }}</span>
        </figcaption>
      </figure>

      <div class="mt-6 flex flex-col gap-4">
        <article
          v-for="v of views"
          :key="v.title"
          class="rounded-[20px] bg-[#13315c] p-5"
        >
          <h3 class="text-xl font-semibold leading-snug text-white">
            {{ v.title }}
          </h3>
          <p class="mt-2 text-base leading-relaxed text-[#c9d6e6]">
            {{ v.text }}
          </p>
        </article>
        <article class="rounded-[20px] bg-[#13315c] p-5">
          <h3 class="text-xl font-semibold leading-snug text-white">
            {{ platforms.title }}
          </h3>
          <dl class="m-0 mt-3 flex flex-col gap-3">
            <div v-for="g of platforms.groups" :key="g.name">
              <dt class="text-sm font-semibold text-[#bde0fe]">{{ g.name }}</dt>
              <dd class="m-0 text-base text-white">{{ g.items }}</dd>
            </div>
          </dl>
          <p class="mt-3 text-xs text-[#c9d6e6]">{{ platforms.hint }}</p>
        </article>
        <article class="rounded-[20px] bg-white p-5">
          <h3 class="text-xl font-semibold">{{ reviews.title }}</h3>
          <p class="mt-2 text-6xl font-bold leading-none">
            {{ reviews.number }}
          </p>
          <p class="mt-2 text-base">{{ reviews.text }}</p>
        </article>
      </div>
      <p class="mt-6 text-center text-sm leading-relaxed text-[#c9d6e6]">
        {{ CHECK_BEWEIS.date }}
      </p>
    </BexoSection>

    <BexoSection class="bg-[#f1f6fc]">
      <p class="text-center text-base">{{ CHECK_WEITER.label }}</p>
      <h2 class="mt-2 text-center text-2xl font-semibold leading-snug">
        {{ CHECK_WEITER.title }}
      </h2>
      <div class="mt-6 flex flex-col gap-4">
        <article
          v-for="s of CHECK_WEITER.steps"
          :key="s.title"
          class="rounded-[20px] bg-white p-5"
        >
          <p class="text-base">{{ s.label }}</p>
          <h3 class="mt-2 text-xl font-semibold">{{ s.title }}</h3>
          <p class="mt-2 font-bold">
            <span class="text-4xl">{{ s.price }}</span>
            <span v-if="s.priceSuffix" class="text-lg">
              {{ s.priceSuffix }}
            </span>
          </p>
          <p class="mt-2 text-base leading-relaxed">{{ s.text }}</p>
        </article>
      </div>
    </BexoSection>

    <BexoSection>
      <p class="text-center text-base">{{ CHECK_FAQ.label }}</p>
      <h2 class="mt-2 text-center text-2xl font-semibold leading-snug">
        {{ CHECK_FAQ.title }}
      </h2>
      <div class="mt-6 flex flex-col gap-3">
        <details
          v-for="f of CHECK_FAQ.items"
          :key="f.q"
          class="rounded-[20px] border border-[#0e2138] px-5 py-4"
        >
          <summary class="cursor-pointer text-base font-bold leading-snug">
            {{ f.q }}
          </summary>
          <p class="mt-3 text-base leading-relaxed">{{ f.a }}</p>
        </details>
      </div>
    </BexoSection>

    <BexoSection compact-top>
      <div
        class="relative overflow-hidden rounded-[32px] px-5 py-10 text-center"
      >
        <NuxtImg
          :src="CHECK_IMG.ctaFoto"
          alt=""
          class="absolute inset-0 h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-[#0e2138b3]"></div>
        <h2 class="relative text-2xl font-semibold leading-snug text-white">
          {{ CHECK_CTA.title }}
        </h2>
        <p class="relative mt-3 text-base text-white">{{ CHECK_CTA.text }}</p>
        <a
          :href="CHECK_TOOL_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="bexo-btn-primary bexo-btn-block relative mt-5"
        >
          {{ CHECK_CTA_LABEL }}
        </a>
      </div>
    </BexoSection>
  </div>
</template>
