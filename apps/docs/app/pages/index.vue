<script setup lang="ts">
const title = "Vue components that live in your repo";
const description =
  "Sulaf adds to shadcn-vue what it's missing: a data grid, a kanban board, file uploads, date fields and more. One command copies the source into your project.";

// Skipped while hydrating, for the reason in `docs/[...slug].vue`.
if (!useNuxtApp().isHydrating) {
  defineOgImage("Custom", {
    title,
    description,
    item: "reka/credit-card",
  });
}
</script>

<template>
  <div
    class="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pt-12 pb-16 md:gap-24 md:pt-20 md:pb-24"
  >
    <LandingHero :title="title" />

    <!-- Hydrated while the page is idle: doing it as they scroll into view stops the scroll. -->
    <LazyLandingExample hydrate-on-idle />
    <LazyLandingTools hydrate-on-idle />
    <!-- Not lazy: its layout changes on mount, which must not happen under the reader. -->
    <LandingTeardown />
    <LandingSource />
    <LandingAgents />
    <LandingIndex />
  </div>
</template>
