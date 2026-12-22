<script setup lang="ts">
import type { CursorProps } from "@sulaf/registry/shared/components/cursor";
import { type Color, colorToString } from "reka-ui";

type DemoProps = Omit<CursorProps, "x" | "y" | "color"> & {
  x?: number;
  y?: number;
  color?: string | Color;
};

const props = withDefaults(defineProps<DemoProps>(), {
  x: 80,
  y: 40,
  name: "Sara",
  message: "Move this up a bit?",
  disableAnimation: true,
});
</script>

<template>
  <div class="relative h-40 w-full max-w-md overflow-clip">
    <Cursor
      v-bind="props"
      :color="typeof props.color === 'object' ? colorToString(props.color) : props.color"
    />
  </div>
</template>
