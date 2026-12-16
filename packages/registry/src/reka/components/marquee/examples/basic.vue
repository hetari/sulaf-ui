<script setup lang="ts">
import { Badge } from "@sulaf/ui/components/ui/badge";

import type { MarqueeProps } from "..";

const props = withDefaults(defineProps<MarqueeProps>(), {
  speed: 40,
  gap: 16,
  pauseOnHover: true,
  fade: true,
});

const tags = ["Vue", "Nuxt", "Reka UI", "Tailwind", "TypeScript", "Vite", "Vitest", "VueUse"];
</script>

<template>
  <Marquee v-bind="props" class="w-full max-w-md">
    <Badge v-for="tag in tags" :key="tag" variant="secondary">{{ tag }}</Badge>
  </Marquee>
</template>
