<script setup lang="ts">
import type { MarqueeProps } from "@sulaf/registry/reka/components/marquee";
import { Badge } from "@sulaf/ui/components/ui/badge";

const props = withDefaults(defineProps<MarqueeProps>(), {
  speed: 30,
  gap: 12,
  pauseOnHover: true,
  fade: true,
});

const first = ["Buttons", "Forms", "Tables", "Charts", "Dialogs"];
const second = ["Docs", "Demos", "Tests", "Registry", "Themes"];
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <Marquee v-bind="props">
      <Badge v-for="item in first" :key="item" variant="secondary">{{ item }}</Badge>
    </Marquee>
    <Marquee v-bind="props" reverse>
      <Badge v-for="item in second" :key="item" variant="secondary">{{ item }}</Badge>
    </Marquee>
  </div>
</template>
