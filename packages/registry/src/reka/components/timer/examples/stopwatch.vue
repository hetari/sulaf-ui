<script setup lang="ts">
import type { TimerDisplayProps, TimerProps } from "@sulaf/registry/reka/components/timer";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { ref } from "vue";

type Props = TimerProps &
  TimerDisplayProps & {
    /** The look of the buttons. */
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
    /** The size of the buttons. */
    size?: "default" | "xs" | "sm" | "lg";
  };

const props = withDefaults(defineProps<Props>(), {
  duration: undefined,
  until: undefined,
  units: () => ["minutes", "seconds", "milliseconds"],
  separator: ":",
  size: "sm",
});
const timer = reactiveOmit(props, "separator", "variant", "size");

const laps = ref<string[]>([]);
const format = (ms: number) => `${(ms / 1000).toFixed(2)} s`;
</script>

<template>
  <Timer
    v-slot="{ elapsed, running }"
    v-bind="timer"
    :key="String(props.autoStart)"
    @reset="laps = []"
  >
    <TimerDisplay :separator="props.separator" />
    <div class="flex flex-wrap justify-center gap-2">
      <TimerButton action="start" :variant="props.variant" :size="props.size" />
      <TimerButton action="pause" :variant="props.variant" :size="props.size" />
      <Button
        :variant="props.variant ?? 'outline'"
        :size="props.size"
        :disabled="!running"
        @click="laps.push(format(elapsed))"
      >
        Lap
      </Button>
      <TimerButton action="reset" :variant="props.variant" :size="props.size" />
    </div>
    <ol class="w-48 rounded-xl bg-muted/40 p-2 text-sm tabular-nums empty:hidden">
      <li v-for="(lap, index) in laps" :key="index" class="flex justify-between gap-3 px-2 py-1">
        <span class="text-muted-foreground">Lap {{ index + 1 }}</span>
        {{ lap }}
      </li>
    </ol>
  </Timer>
</template>
