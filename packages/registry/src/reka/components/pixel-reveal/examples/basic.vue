<script setup lang="ts">
import { PixelReveal } from "@sulaf/registry/reka/components/pixel-reveal";
import type { PixelRevealProps } from "@sulaf/registry/reka/components/pixel-reveal";
import type { SwapProps } from "@sulaf/registry/reka/components/swap";
import { type Color, colorToString } from "reka-ui";
import { computed } from "vue";

type DemoProps = Omit<SwapProps, "animation" | "asChild"> &
  Omit<PixelRevealProps, "color"> & {
    /** Color of the squares. */
    color?: string | Color;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  swapped: undefined,
  defaultSwapped: false,
  activationMode: "hover",
  disabled: false,
  disableAnimation: false,
  columns: 7,
  rows: 7,
  color: "var(--primary)",
  duration: 400,
});

// The color picker gives a color object, and the component takes a CSS string.
const bindings = computed(() => ({
  ...props,
  color: typeof props.color === "object" ? colorToString(props.color) : props.color,
}));
</script>

<template>
  <!-- `defaultSwapped` is a start value, so a change starts the component again. -->
  <PixelReveal
    v-bind="bindings"
    :key="String(props.defaultSwapped)"
    aria-label="Show the other photo"
    class="size-64"
  >
    <img
      src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop&q=80"
      alt=""
      class="size-full object-cover"
    />
    <template #reveal>
      <img
        src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&h=600&fit=crop&q=80"
        alt=""
        class="size-full object-cover"
      />
    </template>
  </PixelReveal>
</template>
