<script setup lang="ts">
import { colorToString } from "reka-ui";
import type { Color } from "reka-ui";

interface MarkColors {
  primary?: string | Color;
  info?: string | Color;
  success?: string | Color;
  warning?: string | Color;
  destructive?: string | Color;
}

const props = withDefaults(
  defineProps<{
    /** The color of each mark. The hex value is for the color picker only. */
    colors?: MarkColors;
  }>(),
  {
    colors: () => ({
      primary: "var(--primary, #171717)",
      info: "var(--info-foreground, #1d4ed8)",
      success: "var(--success-foreground, #047857)",
      warning: "var(--warning-foreground, #b45309)",
      destructive: "var(--destructive, #e7000b)",
    }),
  },
);

/** A color left out keeps the one that the class sets. */
const ink = (color?: string | Color) => ({
  "--highlight-color": typeof color === "object" ? colorToString(color) : color,
});
</script>

<template>
  <p class="max-w-md text-center leading-8">
    <mark class="highlight" :style="ink(props.colors?.primary)">Default</mark>,
    <mark class="highlight highlight-info-foreground" :style="ink(props.colors?.info)">info</mark>,
    <mark class="highlight highlight-success-foreground" :style="ink(props.colors?.success)"
      >success</mark
    >,
    <mark
      class="highlight highlight-warning-foreground font-semibold"
      :style="ink(props.colors?.warning)"
      >warning</mark
    >
    and
    <mark class="highlight highlight-destructive" :style="ink(props.colors?.destructive)"
      >destructive</mark
    >.
  </p>
</template>
