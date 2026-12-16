<script setup lang="ts">
  import { BEXO_CTA_TERMIN, BEXO_NAV_LINKS } from "~/constants/bexoNav"
</script>

<template>
  <header class="flex items-start bg-white px-[120px] pb-[59px] pt-[64px]">
    <div class="flex items-center gap-[345px]">
      <a href="/" aria-label="Bexolutions Startseite" class="block shrink-0">
        <span class="bexo-nav-logo block h-[107px] w-[107.428px]"></span>
      </a>
      <div class="flex items-center gap-[53px]">
        <nav class="flex w-[367px] items-center gap-[24px] whitespace-nowrap">
          <a
            v-for="n of BEXO_NAV_LINKS"
            :key="n.l"
            :href="n.to"
            class="text-[16px] font-medium text-[#0e2138] transition hover:opacity-70"
          >
            {{ n.l }}
          </a>
        </nav>
        <div class="flex items-center gap-[10px]">
          <a
            href="/kontakt"
            class="rounded-[30px] bg-[#13315c] px-[46px] py-[12px] text-[16px] font-medium text-white transition hover:brightness-110"
          >
            Kontakt
          </a>
          <a
            :href="BEXO_CTA_TERMIN.href"
            class="whitespace-nowrap rounded-[30px] bg-[#bde0fe] px-[46px] py-[12px] text-[16px] font-medium text-[#0e2138] transition hover:brightness-95"
          >
            Gespräch buchen
          </a>
        </div>
      </div>
    </div>
  </header>
</template>
