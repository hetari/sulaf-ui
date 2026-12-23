<script setup lang="ts">
import type { MarqueeSelectProps } from "@sulaf/registry/reka/components/marquee-select";

// The panel does not read Reka's props, so the demo lists the ones to change.
const props = withDefaults(
  defineProps<
    MarqueeSelectProps & {
      orientation?: "horizontal" | "vertical";
      selectionBehavior?: "toggle" | "replace";
      disabled?: boolean;
      loop?: boolean;
      highlightOnHover?: boolean;
      keepFocusOnValueChange?: boolean;
      max?: number;
    }
  >(),
  {
    orientation: "horizontal",
    multiple: true,
    selectionBehavior: "replace",
    intersect: "touch",
    threshold: 4,
    max: 0,
    disabled: false,
    loop: false,
    highlightOnHover: false,
    keepFocusOnValueChange: true,
    disableAnimation: true,
  },
);

const swatches = ["Sand", "Clay", "Moss", "Slate", "Ink", "Bone", "Rust", "Sage"];
</script>

<template>
  <MarqueeSelect v-bind="props" class="max-w-sm">
    <MarqueeSelectContent aria-label="Colors" class="grid grid-cols-4 gap-3">
      <MarqueeSelectItem
        v-for="swatch in swatches"
        :key="swatch"
        :value="swatch"
        class="text-center"
      >
        {{ swatch }}
      </MarqueeSelectItem>
    </MarqueeSelectContent>
  </MarqueeSelect>
</template>
