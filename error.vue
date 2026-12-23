<script setup lang="ts">
  import { computed, onMounted } from "vue"
  import type { NuxtError } from "#app"
  import { useHead } from "#imports"
  import NotFoundPage from "~/components/bexo/NotFoundPage.vue"
  import { NOT_FOUND_COPY, SERVER_ERROR_COPY } from "~/constants/notFound"

  const p = defineProps<{ error: NuxtError }>()

  const isNotFound = computed(() => p.error.statusCode === 404)
  const copy = computed(() =>
    isNotFound.value ? NOT_FOUND_COPY : SERVER_ERROR_COPY,
  )

  // The server has already answered with status 404 on the requested address.
  // Only the address bar changes, so search engines still see a real 404.
  onMounted(() => {
    if (isNotFound.value && window.location.pathname !== "/404")
      window.history.replaceState(window.history.state, "", "/404")
  })

  const LEGALLY_BANNER_URL =
    "https://legally-snippet.legal-cdn.com/v1/public/websites/H8xvpbgl0tQgVjzedqR5t8MX1rzhyE/cookie-banner/latest"

  // Nuxt renders this file instead of app.vue, so the head tags the site needs
  // (viewport, icon, cookie banner) are set here again.
  useHead({
    title: () =>
      isNotFound.value
        ? "Seite nicht gefunden — Bexolutions"
        : "Fehler — Bexolutions",
    htmlAttrs: { lang: "de-CH", class: "h-full" },
    bodyAttrs: { class: "h-full" },
    meta: [
      { name: "robots", content: "noindex, nofollow" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, shrink-to-fit=no",
      },
      { name: "theme-color", content: "#111827" },
    ],
    link: [{ rel: "icon", href: "/favicon.png", type: "image/png" }],
    script: [
      {
        src: `${LEGALLY_BANNER_URL}/blocker.js`,
        type: "text/javascript",
        defer: true,
      },
      {
        src: `${LEGALLY_BANNER_URL}/banner.js`,
        type: "text/javascript",
        defer: true,
        tagPosition: "bodyClose",
      },
    ],
  })
</script>

<template>
  <NotFoundPage :copy="copy" />
</template>
