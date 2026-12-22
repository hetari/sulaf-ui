<script setup lang="ts">
import { PixelReveal } from "@sulaf/registry/reka/components/pixel-reveal";
import type { PixelRevealProps } from "@sulaf/registry/reka/components/pixel-reveal";
import type { SwapProps } from "@sulaf/registry/reka/components/swap";
import { Button } from "@sulaf/ui/components/ui/button";
import { type Color, colorToString } from "reka-ui";
import { computed, ref } from "vue";

// The demo owns `swapped`, so it is not a control.
type DemoProps = Omit<SwapProps, "animation" | "asChild" | "swapped" | "defaultSwapped"> &
  Omit<PixelRevealProps, "color" | "swapped" | "defaultSwapped"> & {
    /** Color of the squares. */
    color?: string | Color;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  activationMode: "click",
  disabled: false,
  disableAnimation: false,
  columns: 12,
  rows: 12,
  color: "var(--foreground)",
  duration: 400,
});

// The color picker gives a color object, and the component takes a CSS string.
const bindings = computed(() => ({
  ...props,
  color: typeof props.color === "object" ? colorToString(props.color) : props.color,
}));

const swapped = ref(false);
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <PixelReveal
      v-bind="bindings"
      v-model:swapped="swapped"
      aria-label="Show the other photo"
      class="size-64"
    >
      <img
        src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&h=600&fit=crop&q=80"
        alt=""
        class="size-full object-cover grayscale"
      />
      <template #reveal>
        <img
          src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&h=600&fit=crop&q=80"
          alt=""
          class="size-full object-cover"
        />
      </template>
    </PixelReveal>
    <Button
      variant="outline"
      size="sm"
      class="pointer-coarse:h-11"
      :disabled="props.disabled"
      @click="swapped = !swapped"
    >
      {{ swapped ? "Show black and white" : "Show color" }}
    </Button>
  </div>
</template>
