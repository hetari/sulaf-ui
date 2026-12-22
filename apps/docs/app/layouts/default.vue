<script lang="ts" setup>
import { NAVIGATION } from "~/lib/navigation";

const route = useRoute();
</script>

<template>
  <div
    class="relative z-10 flex min-h-svh flex-col bg-background overflow-x-clip"
    data-slot="layout"
  >
    <SiteHeader />
    <main class="flex flex-1 flex-col">
      <slot />
    </main>
    <LandingFooter v-if="route.path === NAVIGATION.home.href" />
    <SiteFooter v-else />
  </div>
</template>
