<script setup lang="ts">
  import { definePageMeta, useHead } from "#imports"
  import NotFoundPage from "~/components/bexo/NotFoundPage.vue"

  definePageMeta({ layout: false })

  useHead({
    title: "Seite nicht gefunden — Bexolutions",
    meta: [
      {
        name: "robots",
        content: "noindex, nofollow",
      },
    ],
  })
</script>

<template>
  <NotFoundPage />
</template>
