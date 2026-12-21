<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { reactive } from "vue";

import { provideTimerContext } from "./context";
import TimerDisplay from "./TimerDisplay.vue";
import type { TimerEmits, TimerProps, TimerState } from "./types";
import { useTimer } from "./useTimer";

const props = withDefaults(defineProps<TimerProps>(), {
  as: "div",
  duration: undefined,
  until: undefined,
  units: () => ["hours", "minutes", "seconds"],
});
const emit = defineEmits<TimerEmits>();
defineSlots<{
  /** The display and the buttons. Without it, only the time shows. */
  default?: (props: TimerState) => unknown;
}>();

const timer = useTimer({
  duration: () => props.duration,
  until: () => props.until,
  autoStart: props.autoStart,
  units: () => props.units,
  onStart: (elapsed) => emit("start", elapsed),
  onPause: (elapsed) => emit("pause", elapsed),
  onReset: () => emit("reset"),
  onComplete: () => emit("complete"),
});
provideTimerContext(timer);

const { values, elapsed, running, completed, start, pause, reset } = timer;
const state: TimerState = reactive({
  values,
  elapsed,
  running,
  completed,
  start,
  pause,
  reset,
});
defineExpose({ elapsed, running, completed, start, pause, reset });
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    data-slot="timer"
    :data-state="completed ? 'completed' : running ? 'running' : 'paused'"
    :class="cn('flex flex-col items-center gap-3', props.class)"
  >
    <slot v-bind="state">
      <TimerDisplay />
    </slot>
  </Primitive>
</template>
