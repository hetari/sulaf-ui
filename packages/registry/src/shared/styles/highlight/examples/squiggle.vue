<script setup lang="ts">
import { colorToString } from "reka-ui";
import type { Color } from "reka-ui";

const props = withDefaults(
  defineProps<{
    /** The text before the marked words. */
    text?: string;
    /** The words with the line under them. */
    words?: string;
    /** The color of the words and the line. The hex value is for the color picker only. */
    color?: string | Color;
  }>(),
  {
    text: "Send the report by",
    words: "Friday at noon",
    color: "var(--info-foreground, #1d4ed8)",
  },
);
</script>

<template>
  <p class="text-center text-lg wrap-anywhere">
    {{ props.text }}
    <span
      class="highlight-squiggle highlight-info-foreground font-semibold"
      :style="{
        '--highlight-color':
          typeof props.color === 'object' ? colorToString(props.color) : props.color,
      }"
      >{{ props.words }}</span
    >.
  </p>
</template>
