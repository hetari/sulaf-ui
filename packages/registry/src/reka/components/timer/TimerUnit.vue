<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { useTimerContext } from "./context";
import type { TimerUnitProps } from "./types";

const props = withDefaults(defineProps<TimerUnitProps>(), { as: "span" });
defineSlots<{
  /** Replaces the number. `text` has the leading zeros. */
  default?: (props: { value: number; text: string }) => unknown;
}>();

const { values, ready } = useTimerContext();
const value = computed(() => values.value[props.unit]);
const text = computed(() =>
  ready.value ? String(value.value).padStart(props.unit === "milliseconds" ? 3 : 2, "0") : "--",
);
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    data-slot="timer-unit"
    :data-unit="unit"
    :class="cn(props.class)"
  >
    <slot :value="value" :text="text">{{ text }}</slot>
  </Primitive>
</template>
