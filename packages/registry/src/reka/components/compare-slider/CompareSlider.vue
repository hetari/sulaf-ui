<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { SliderRoot, useDirection, useForwardProps } from "reka-ui";
import { computed, toRef } from "vue";

import { provideCompareSliderContext } from "./context";
import type { CompareSliderEmits, CompareSliderProps } from "./types";

const props = withDefaults(defineProps<CompareSliderProps>(), {
  as: "div",
  defaultValue: 50,
  orientation: "horizontal",
  step: 1,
  dir: undefined,
  name: undefined,
});
const emit = defineEmits<Pick<CompareSliderEmits, "valueCommit">>();

const model = defineModel<number>();
// Only the first `defaultValue` counts.
const initialValue = props.defaultValue;
const position = computed(() => model.value ?? initialValue);

const forwarded = useForwardProps(
  reactiveOmit(props, "class", "modelValue", "defaultValue", "dir"),
);

const direction = useDirection(toRef(props, "dir"));
const vertical = computed(() => props.orientation === "vertical");

provideCompareSliderContext({
  position,
  vertical,
  rtl: computed(() => direction.value === "rtl"),
  disabled: toRef(props, "disabled"),
});
</script>

<template>
  <!-- `inverted` puts the start of a vertical slider at the top. -->
  <SliderRoot
    v-bind="forwarded"
    :model-value="[position]"
    :dir="direction"
    :inverted="vertical"
    thumb-alignment="overflow"
    data-slot="compare-slider"
    :class="
      cn(
        'relative block aspect-video w-full overflow-hidden rounded-lg select-none',
        'data-disabled:opacity-50 data-[orientation=horizontal]:touch-pan-y data-[orientation=vertical]:touch-pan-x',
        !disabled && (vertical ? 'cursor-ns-resize' : 'cursor-ew-resize'),
        props.class,
      )
    "
    @update:model-value="model = $event![0]!"
    @value-commit="emit('valueCommit', $event[0]!)"
  >
    <slot :model-value="position" />
  </SliderRoot>
</template>
