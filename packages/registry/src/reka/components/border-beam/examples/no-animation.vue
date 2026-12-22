<script setup lang="ts">
import type { BorderBeamProps } from "@sulaf/registry/reka/components/border-beam";
import { BorderBeam } from "@sulaf/registry/reka/components/border-beam";
import { Card, CardDescription } from "@sulaf/ui/components/ui/card";
import { type Color, colorToString } from "reka-ui";
import { computed } from "vue";

type DemoProps = Omit<BorderBeamProps, "colorFrom" | "colorTo"> & {
  /** Color at the head of the light. */
  colorFrom?: string | Color;
  /** Color in the middle of the light, before it fades out. */
  colorTo?: string | Color;
};

const props = withDefaults(defineProps<DemoProps>(), {
  size: 120,
  duration: 6,
  delay: 0,
  colorFrom: "#ffaa40",
  colorTo: "#9c40ff",
  initialOffset: 20,
  borderWidth: 1,
  disableAnimation: true,
});

const toHex = (value?: string | Color) =>
  typeof value === "object" ? colorToString(value) : value;
const beam = computed(() => ({
  ...props,
  colorFrom: toHex(props.colorFrom),
  colorTo: toHex(props.colorTo),
}));
</script>

<template>
  <Card
    class="relative flex min-h-40 w-full max-w-sm flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border-0 bg-muted/40 p-6 text-center shadow-none"
  >
    <p class="text-sm leading-none font-medium">Still</p>
    <CardDescription class="text-xs">The light stands in one place</CardDescription>
    <BorderBeam v-bind="beam" />
  </Card>
</template>
