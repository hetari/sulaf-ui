<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import { useTimerContext } from "./context";
import TimerUnit from "./TimerUnit.vue";
import type { TimerDisplayProps } from "./types";

const props = withDefaults(defineProps<TimerDisplayProps>(), { as: "div", separator: ":" });
defineSlots<{
  /** Your own units and text. Without it, each unit of `units` shows. */
  default?: () => unknown;
}>();

const { units } = useTimerContext();
</script>

<template>
  <!-- `ltr` keeps the units in order in a right-to-left page. -->
  <Primitive
    :as="as"
    :as-child="asChild"
    role="timer"
    dir="ltr"
    data-slot="timer-display"
    :class="cn('flex items-baseline gap-1 text-4xl font-semibold tabular-nums', props.class)"
  >
    <slot>
      <template v-for="(unit, index) in units" :key="unit">
        <span v-if="index" data-slot="timer-separator" class="text-muted-foreground">
          {{ unit === "milliseconds" ? "." : separator }}
        </span>
        <TimerUnit
          :unit="unit"
          :class="unit === 'milliseconds' ? 'text-muted-foreground' : undefined"
        />
      </template>
    </slot>
  </Primitive>
</template>
