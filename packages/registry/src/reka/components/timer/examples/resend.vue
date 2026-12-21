<script setup lang="ts">
import type { TimerDisplayProps, TimerProps } from "@sulaf/registry/reka/components/timer";
import { reactiveOmit } from "@vueuse/core";

type Props = TimerProps &
  TimerDisplayProps & {
    /** The look of the button. */
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
    /** The size of the button. */
    size?: "default" | "xs" | "sm" | "lg";
  };

const props = withDefaults(defineProps<Props>(), {
  duration: 30_000,
  until: undefined,
  autoStart: true,
  units: () => ["minutes", "seconds"],
  separator: ":",
  size: "sm",
});
const timer = reactiveOmit(props, "separator", "variant", "size");
</script>

<template>
  <Timer v-slot="{ completed }" v-bind="timer" :key="String(props.autoStart)">
    <p class="flex items-baseline gap-1 text-sm text-muted-foreground">
      <template v-if="!completed">
        You can send a new code in
        <TimerDisplay as="span" :separator="props.separator" class="text-sm font-medium" />
      </template>
      <template v-else>You can send a new code now</template>
    </p>
    <!-- The button stays on the page, so it keeps keyboard focus. -->
    <TimerButton action="start" :variant="props.variant" :size="props.size">
      Send a new code
    </TimerButton>
  </Timer>
</template>
