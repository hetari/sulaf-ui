<script setup lang="ts">
import { ColorAreaThumb, ColorSliderThumb } from "reka-ui";

defineProps<{
  /** Renders the thumb of the color area, not of a slider. */
  area?: boolean;
}>();
</script>

<template>
  <!-- The ring answers a press anywhere on the control, not only on the thumb itself. -->
  <component
    :is="area ? ColorAreaThumb : ColorSliderThumb"
    class="block size-4 cursor-pointer rounded-full border-2 border-foreground bg-background shadow-md ring-ring/50 not-data-disabled:group-active/control:ring-3 motion-safe:transition-shadow focus-visible:outline-none focus-visible:ring-3"
  />
</template>
