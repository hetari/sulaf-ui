<script setup lang="ts">
import type { ShineBorderProps } from "@sulaf/registry/reka/components/shine-border";
import { ShineBorder } from "@sulaf/registry/reka/components/shine-border";
import { Card, CardDescription } from "@sulaf/ui/components/ui/card";
import { type Color, colorToString } from "reka-ui";
import { computed } from "vue";

type DemoProps = Omit<ShineBorderProps, "shineColor"> & {
  /** One color, or a list of colors. */
  shineColor?: string | Color | (string | Color)[];
};

const props = withDefaults(defineProps<DemoProps>(), {
  borderWidth: 2,
  duration: 14,
  shineColor: () => ["#ffaa40", "#9c40ff"],
  disableAnimation: true,
});

const toHex = (value: string | Color) => (typeof value === "object" ? colorToString(value) : value);
const shine = computed(() => ({ ...props, shineColor: [props.shineColor].flat().map(toHex) }));
</script>

<template>
  <Card
    class="relative flex min-h-40 w-full max-w-sm flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border-0 bg-muted/40 p-6 text-center shadow-none"
  >
    <p class="text-sm leading-none font-medium">Still</p>
    <CardDescription class="text-xs">The shine stands in one place</CardDescription>
    <ShineBorder v-bind="shine" />
  </Card>
</template>
