<script setup lang="ts">
import type { MarqueeProps } from "@sulaf/registry/reka/components/marquee";
import { Badge } from "@sulaf/ui/components/ui/badge";

const props = withDefaults(defineProps<MarqueeProps>(), {
  speed: 40,
  gap: 16,
  pauseOnHover: true,
  fade: true,
  disableAnimation: true,
});

const tags = ["Vue", "Nuxt", "Reka UI", "Tailwind", "TypeScript", "Vite", "Vitest", "VueUse"];
</script>

<template>
  <Marquee v-bind="props" class="w-full max-w-md">
    <Badge v-for="tag in tags" :key="tag" variant="secondary">{{ tag }}</Badge>
  </Marquee>
</template>
