<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { clamp, reactiveOmit } from "@vueuse/core";
import { ProgressRoot, useForwardPropsEmits } from "reka-ui";
import { computed, toRef } from "vue";

import { provideCircularProgressContext } from "./context";
import type { CircularProgressEmits, CircularProgressProps } from "./types";

const props = withDefaults(defineProps<CircularProgressProps>(), {
  size: 48,
  thickness: 4,
  getValueText: (value, max) =>
    typeof value === "number" ? `${Math.round((value / max) * 100)}%` : undefined,
});
const emits = defineEmits<CircularProgressEmits>();
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, "class", "size", "thickness", "disableAnimation"),
  emits,
);

provideCircularProgressContext({
  size: toRef(props, "size"),
  thickness: toRef(props, "thickness"),
  radius: computed(() => Math.max(0, (props.size - props.thickness) / 2)),
  disableAnimation: toRef(props, "disableAnimation"),
});
</script>

<template>
  <ProgressRoot
    v-slot="{ modelValue: value }"
    v-bind="forwarded"
    :model-value="
      typeof modelValue === 'number' ? clamp(modelValue, 0, max && max > 0 ? max : 100) : modelValue
    "
    data-slot="circular-progress"
    :class="
      cn('relative inline-flex shrink-0 items-center justify-center text-primary', props.class)
    "
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <slot :model-value="value" />
  </ProgressRoot>
</template>
