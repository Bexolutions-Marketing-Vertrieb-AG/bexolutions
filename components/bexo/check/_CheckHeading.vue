<script setup lang="ts">
  defineProps<{
    label: string
    title: string
    tone?: "dark" | "light"
    align?: "center" | "left"
  }>()
</script>

<template>
  <div
    class="flex w-full flex-col gap-[14px]"
    :class="[
      align === 'left' ? 'items-start' : 'items-center text-center',
      tone === 'light' ? 'text-white' : 'text-[#0e2138]',
    ]"
  >
    <p
      class="w-full text-[18px] font-normal"
      :class="align === 'left' ? 'text-[#bde0fe]' : ''"
    >
      {{ label }}
    </p>
    <h2 class="w-full text-[36px] font-semibold leading-[46px]">
      {{ title }}
    </h2>
    <slot />
  </div>
</template>
