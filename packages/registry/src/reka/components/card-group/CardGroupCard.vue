<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { cva } from "class-variance-authority";
import { Primitive } from "reka-ui";

import type { CardGroupCardProps, CardGroupCardTone } from "./types";

const props = withDefaults(defineProps<CardGroupCardProps>(), {
  tone: "default",
  as: "div",
});
defineSlots<{
  /** What the card shows. It is a column, with the first and last child at the edges. */
  default?: () => unknown;
}>();

// The tint is a gradient over `bg-card`, so a card still hides the one behind it.
const card = cva(
  "flex aspect-video flex-col justify-between gap-3 rounded-xl bg-card p-4 text-card-foreground shadow-lg ring-1 ring-foreground/10 forced-colors:outline-1 forced-colors:outline-solid",
  {
    variants: {
      tone: {
        default: "",
        "chart-1": "ring-chart-1/40 bg-linear-to-br from-chart-1/30 to-chart-1/10",
        "chart-2": "ring-chart-2/40 bg-linear-to-br from-chart-2/30 to-chart-2/10",
        "chart-3": "ring-chart-3/40 bg-linear-to-br from-chart-3/30 to-chart-3/10",
        "chart-4": "ring-chart-4/40 bg-linear-to-br from-chart-4/30 to-chart-4/10",
        "chart-5": "ring-chart-5/40 bg-linear-to-br from-chart-5/30 to-chart-5/10",
      } satisfies Record<CardGroupCardTone, string>,
    },
  },
);
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    data-slot="card-group-card"
    :class="cn(card({ tone }), props.class)"
  >
    <slot />
  </Primitive>
</template>
