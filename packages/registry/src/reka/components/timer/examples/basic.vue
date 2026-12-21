<script setup lang="ts">
import type { TimerDisplayProps, TimerProps } from "@sulaf/registry/reka/components/timer";
import { reactiveOmit } from "@vueuse/core";

type Props = TimerProps &
  TimerDisplayProps & {
    /** The look of the buttons. */
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
    /** The size of the buttons. */
    size?: "default" | "xs" | "sm" | "lg";
  };

const props = withDefaults(defineProps<Props>(), {
  duration: 300_000,
  until: undefined,
  units: () => ["minutes", "seconds"],
  separator: ":",
  size: "sm",
});
const timer = reactiveOmit(props, "separator", "variant", "size");
</script>

<template>
  <Timer v-bind="timer" :key="String(props.autoStart)">
    <TimerDisplay :separator="props.separator" />
    <div class="flex flex-wrap justify-center gap-2">
      <TimerButton action="start" :variant="props.variant" :size="props.size" />
      <TimerButton action="pause" :variant="props.variant" :size="props.size" />
      <TimerButton action="reset" :variant="props.variant" :size="props.size" />
    </div>
  </Timer>
</template>
