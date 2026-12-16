<script setup lang="ts">
  import { CHECK_BEWEIS } from "~/constants/sichtbarkeitCheck"

  const { quote, views, platforms, reviews } = CHECK_BEWEIS
</script>

<template>
  <div class="flex flex-col gap-[48px]">
    <figure
      class="m-0 flex flex-col gap-[20px] rounded-[20px] bg-[#bde0fe] px-[48px] py-[40px] text-[#0e2138]"
    >
      <p class="text-[64px] font-bold leading-[48px]" aria-hidden="true">«</p>
      <blockquote class="m-0 text-[24px] font-medium leading-[36px]">
        {{ quote.text }}
      </blockquote>
      <figcaption class="flex flex-col gap-[2px]">
        <span class="text-[18px] font-semibold leading-[23px]">
          {{ quote.name }}
        </span>
        <span class="text-[16px] font-normal leading-[20px]">
          {{ quote.company }}
        </span>
      </figcaption>
    </figure>

    <div class="flex items-start gap-[24px]">
      <article
        v-for="(v, i) of views"
        :key="v.title"
        class="flex min-w-0 flex-1 flex-col gap-[12px] rounded-[20px] bg-[#13315c] p-[32px]"
      >
        <h3 class="text-[22px] font-semibold leading-[30px] text-white">
          {{ v.title }}
        </h3>
        <p
          class="text-[18px] font-normal leading-[25px] text-[#c9d6e6]"
          :class="i === 1 ? 'w-[480px]' : ''"
        >
          {{ v.text }}
        </p>
      </article>
    </div>

    <div class="flex items-start gap-[24px]">
      <article
        class="flex w-[928px] shrink-0 flex-col gap-[14px] rounded-[20px] bg-[#13315c] p-[32px]"
      >
        <h3 class="text-[22px] font-semibold leading-[30px] text-white">
          {{ platforms.title }}
        </h3>
        <dl
          class="m-0 grid grid-cols-[191px_1fr] gap-x-0 gap-y-[8px] whitespace-nowrap"
        >
          <template v-for="(g, i) of platforms.groups" :key="g.name">
            <dt
              class="text-[14px] font-semibold leading-[20px] text-[#bde0fe]"
              :class="i === 0 ? 'self-center' : ''"
            >
              {{ g.name }}
            </dt>
            <dd class="m-0 text-[18px] font-normal leading-[24px] text-white">
              {{ g.items }}
            </dd>
          </template>
        </dl>
        <p class="text-[13px] font-normal leading-[19px] text-[#c9d6e6]">
          {{ platforms.hint }}
        </p>
      </article>
      <article
        class="flex h-[261px] min-w-0 flex-1 flex-col gap-[20px] rounded-[20px] bg-white p-[32px] text-[#0e2138]"
      >
        <h3 class="text-[22px] font-semibold leading-[30px]">
          {{ reviews.title }}
        </h3>
        <p class="text-[72px] font-bold leading-[72px]">{{ reviews.number }}</p>
        <p class="text-[18px] font-normal leading-[25px]">{{ reviews.text }}</p>
      </article>
    </div>

    <p
      class="w-full text-center text-[16px] font-normal leading-[19px] text-[#c9d6e6]"
    >
      {{ CHECK_BEWEIS.date }}
    </p>
  </div>
</template>
