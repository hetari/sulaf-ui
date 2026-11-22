<script setup lang="ts">
import { type SpringOptions, animate, useMotionValue, useReducedMotion } from "motion-v";
import { computed, onBeforeUnmount, ref, watch } from "vue";

import SlidingNumberRoller from "./SlidingNumberRoller.vue";
import {
  COUNT_TRANSITION,
  type CreateNumberFormatterOptions,
  type NumberFormatter,
  ROLLER_TRANSITION,
  createNumberFormatter,
  formatNumber,
  intLength,
} from "./useSlidingNumber";

const props = withDefaults(
  defineProps<{
    number: number;
    fromNumber?: number;
    padStart?: boolean;
    thousandSeparator?: string;
    /** Custom formatter for the accessible label (rollers ignore this). */
    formatter?: NumberFormatter;
    /** Built-in label formatting when `formatter` is not set. */
    formatOptions?: CreateNumberFormatterOptions;
    delay?: number;
    transition?: SpringOptions;
  }>(),
  {
    padStart: false,
    thousandSeparator: undefined,
    formatter: undefined,
    formatOptions: undefined,
    delay: 0,
    transition: undefined,
  },
);

const emit = defineEmits<{
  numberChange: [value: number];
}>();

const reduce = useReducedMotion();

const factor = computed(() => 1);
const toUnits = (value: number) => Math.round(value * factor.value);

const isCounting = () => props.fromNumber !== undefined;
const initialValue = props.fromNumber ?? 0;

const motionValue = useMotionValue(initialValue);
const units = useMotionValue(toUnits(initialValue));

const layout = ref({
  intLength: intLength(toUnits(initialValue), factor.value),
  negative: toUnits(initialValue) < 0,
});

motionValue.on("change", (latest) => units.set(toUnits(latest)));

units.on("change", (latest) => {
  const next = {
    intLength: intLength(latest, factor.value),
    negative: latest < 0,
  };
  if (layout.value.intLength !== next.intLength || layout.value.negative !== next.negative) {
    layout.value = next;
  }
  emit("numberChange", latest / factor.value);
});

watch(
  () => [props.number, props.delay, reduce.value] as const,
  ([number, delay, isReduced], _, onCleanup) => {
    const timeoutId = globalThis.setTimeout(
      () => {
        if (isCounting() && !isReduced) {
          animate(motionValue, number, COUNT_TRANSITION);
        } else {
          motionValue.jump(number);
        }
      },
      isReduced ? 0 : delay,
    );
    onCleanup(() => clearTimeout(timeoutId));
  },
  { immediate: true },
);

onBeforeUnmount(() => motionValue.stop());

const shownIntLength = computed(() =>
  props.padStart
    ? Math.max(Math.floor(Math.abs(props.number)).toString().length, layout.value.intLength)
    : layout.value.intLength,
);

const intPlaces = computed(() => {
  const length = shownIntLength.value;
  const f = factor.value;
  return Array.from({ length }, (_, i) => Math.pow(10, length - i - 1) * f);
});

const rollerTransition = computed(() => (props.transition ?? ROLLER_TRANSITION) as SpringOptions);

const defaultLabelFormatter = computed(() =>
  props.formatOptions !== undefined
    ? createNumberFormatter({
        decimals: 0,
        decimalSeparator: ".",
        thousandSeparator: props.thousandSeparator,
        padLength: props.padStart ? shownIntLength.value : 0,
        ...props.formatOptions,
      })
    : (value: number) =>
        formatNumber(value, {
          decimals: 0,
          decimalSeparator: ".",
          thousandSeparator: props.thousandSeparator,
          padLength: props.padStart ? shownIntLength.value : 0,
        }),
);

const accessibleLabel = computed(() => {
  const format = props.formatter ?? defaultLabelFormatter.value;
  return format(props.number);
});

const separatorAfterPlace = (place: number, index: number) => {
  if (props.thousandSeparator === undefined) return false;
  const digitsToRight = intPlaces.value.length - index - 1;
  return digitsToRight > 0 && digitsToRight % 3 === 0;
};
</script>

<template>
  <span data-slot="sliding-number" class="inline-flex items-center" v-bind="$attrs">
    <span class="sr-only">{{ accessibleLabel }}</span>
    <template v-for="(place, index) in intPlaces" :key="`int-${place}`">
      <SlidingNumberRoller
        :units="units"
        :place="place"
        :reduce="reduce"
        :transition="rollerTransition"
      />
      <span v-if="separatorAfterPlace(place, index)" aria-hidden="true">{{
        thousandSeparator
      }}</span>
    </template>
  </span>
</template>
