<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, refAutoReset } from "@vueuse/core";
import { SliderRoot, useDirection, useForwardProps } from "reka-ui";
import { computed, toRef, watch } from "vue";

import { provideCompareSliderContext } from "./context";
import type { CompareSliderEmits, CompareSliderProps } from "./types";

const props = withDefaults(defineProps<CompareSliderProps>(), { defaultValue: 50 });
const emit = defineEmits<Pick<CompareSliderEmits, "valueCommit">>();

const model = defineModel<number>();
// Only the first `defaultValue` counts.
const initialValue = props.defaultValue;
const position = computed(() => model.value ?? initialValue);

const forwarded = useForwardProps(
  reactiveOmit(props, "class", "modelValue", "defaultValue", "dir", "disableAnimation"),
);

const direction = useDirection(toRef(props, "dir"));
const vertical = computed(() => props.orientation === "vertical");

// A jump glides: a press on the track, or a new value from outside. A drag and the keys stay still.
// The time is a little longer than the 250ms transition, so the end is not cut off.
const jumped = refAutoReset(false, 300);
let fromInput = false;

function onInput(value: number) {
  fromInput = true;
  model.value = value;
}

function onPointerdown(event: PointerEvent) {
  jumped.value = !(event.target as Element).closest('[role="slider"]');
}

watch(position, (value, previous) => {
  // Small steps from outside are a stream, such as a synced slider, and must not lag.
  if (!fromInput && Math.abs(value - previous) > 5) jumped.value = true;
  fromInput = false;
});

provideCompareSliderContext({
  position,
  vertical,
  rtl: computed(() => direction.value === "rtl"),
  disabled: toRef(props, "disabled"),
  gliding: computed(() => jumped.value && !props.disableAnimation),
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
        'relative block aspect-video w-full overflow-hidden rounded-2xl bg-muted select-none',
        'data-disabled:opacity-50 data-[orientation=horizontal]:touch-pan-y data-[orientation=vertical]:touch-pan-x',
        !disabled && (vertical ? 'cursor-ns-resize' : 'cursor-ew-resize'),
        props.class,
      )
    "
    @pointerdown="onPointerdown"
    @keydown="jumped = false"
    @update:model-value="onInput($event![0]!)"
    @value-commit="emit('valueCommit', $event[0]!)"
  >
    <slot :model-value="position" />
  </SliderRoot>
</template>
