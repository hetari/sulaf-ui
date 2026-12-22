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
  /** Color at the head of the second light. */
  secondColorFrom?: string | Color;
  /** Color in the middle of the second light. */
  secondColorTo?: string | Color;
};

const props = withDefaults(defineProps<DemoProps>(), {
  size: 80,
  duration: 8,
  delay: 0,
  colorFrom: "#ffaa40",
  colorTo: "#9c40ff",
  secondColorFrom: "#2563eb",
  secondColorTo: "#22d3ee",
  initialOffset: 0,
  borderWidth: 2,
});

const toHex = (value?: string | Color) =>
  typeof value === "object" ? colorToString(value) : value;
const beam = computed(() => {
  // The second colors belong to the demo, so they must not reach the DOM as attributes.
  const { secondColorFrom: _from, secondColorTo: _to, ...shared } = props;
  return { ...shared, colorFrom: toHex(props.colorFrom), colorTo: toHex(props.colorTo) };
});
</script>

<template>
  <Card
    class="relative flex min-h-40 w-full max-w-sm flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border-0 bg-muted/40 p-6 text-center shadow-none"
  >
    <p class="text-sm leading-none font-medium">Two beams</p>
    <CardDescription class="text-xs">Half a turn apart</CardDescription>
    <BorderBeam v-bind="beam" />
    <!-- Half a turn ahead. A still light has no turn, so it moves to the other side instead. -->
    <BorderBeam
      v-bind="beam"
      :delay="props.delay + props.duration / 2"
      :initial-offset="(props.initialOffset + (props.disableAnimation ? 50 : 0)) % 100"
      :color-from="toHex(props.secondColorFrom)"
      :color-to="toHex(props.secondColorTo)"
    />
  </Card>
</template>
