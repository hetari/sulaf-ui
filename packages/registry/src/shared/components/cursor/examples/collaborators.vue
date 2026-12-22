<script setup lang="ts">
import { type Color, colorToString } from "reka-ui";

type DemoProps = {
  saraName?: string;
  saraColor?: string | Color;
  omarName?: string;
  omarColor?: string | Color;
  omarMessage?: string;
};

const props = withDefaults(defineProps<DemoProps>(), {
  saraName: "Sara",
  saraColor: "var(--chart-1)",
  omarName: "Omar",
  omarColor: "var(--chart-2)",
  omarMessage: "Looks good to me",
});

const css = (color: string | Color) => (typeof color === "object" ? colorToString(color) : color);
</script>

<template>
  <div class="relative h-60 w-full max-w-md">
    <Cursor :x="40" :y="36" :name="props.saraName" :color="css(props.saraColor)" />
    <Cursor
      :x="64"
      :y="120"
      :name="props.omarName"
      :color="css(props.omarColor)"
      :message="props.omarMessage"
    />
  </div>
</template>
