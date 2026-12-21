<script setup lang="ts" generic="T extends TimePickerModelValue = TimePickerValue">
import { Popover } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive, useId, useLocale } from "reka-ui";
import { computed, reactive, ref } from "vue";

import { provideTimePickerContext } from "./context";
import type {
  TimePickerEmits,
  TimePickerModelValue,
  TimePickerPart,
  TimePickerPeriodValue,
  TimePickerProps,
  TimePickerRangeType,
  TimePickerRangeValue,
  TimePickerValue,
} from "./types";
import { laterTime, parseTime, resolveHourCycle, toRange, withPart } from "./utils";

const props = withDefaults(defineProps<TimePickerProps<T>>(), {
  defaultOpen: false,
  openOnFocus: false,
  inputGroupClickAction: "focus",
  hourStep: 1,
  minuteStep: 1,
  secondStep: 1,
  disableAnimation: false,
  as: "div",
});
const emits = defineEmits<TimePickerEmits<T>>();
defineSlots<{
  /** The parts of the picker. `value` is a time, or `{ start, end }` with `range`. */
  default?: (props: {
    value: T extends string ? TimePickerValue : TimePickerRangeValue;
    open: boolean;
  }) => any;
}>();

const valueModel = defineModel<T | undefined>("modelValue", { default: undefined });
const values = computed(() => toRange(valueModel.value ?? props.defaultValue ?? "", props.range));
const value = computed(() => values.value.start);
// What `v-model` gets: the range object, or the plain time.
const model = computed(
  () =>
    (props.range ? values.value : value.value) as T extends string
      ? TimePickerValue
      : TimePickerRangeValue,
);
const openModel = defineModel<boolean | undefined>("open", { default: undefined });
const open = computed({
  get: () => openModel.value ?? props.defaultOpen,
  set: (next) => (openModel.value = next),
});

const appLocale = useLocale();
const locale = computed(() => props.locale ?? appLocale.value);

// True when the list opened because a part of the field got focus: focus must stay there.
const viaFocus = ref(false);

function setOpen(next: boolean, byFocus = false) {
  if (next && (props.disabled || props.readonly)) return;
  viaFocus.value = next && byFocus;
  open.value = next;
}

function setRange(next: TimePickerRangeValue) {
  const { start, end } = values.value;
  if (props.disabled || props.readonly || (next.start === start && next.end === end)) return;
  valueModel.value = (props.range ? next : next.start) as T;
}

function setValue(next: TimePickerValue, type: TimePickerRangeType = "start") {
  setRange({ ...values.value, [props.range ? type : "start"]: next });
}

const clear = () => setRange({ start: "", end: "" });

const hourCycle = computed(() => resolveHourCycle(props.hourCycle, locale.value));

const times = computed(() => ({
  start: parseTime(values.value.start),
  end: parseTime(values.value.end),
}));

// The lists of the end also stop at the start, unless the range can go past midnight.
const limits = computed(() => ({
  start: { min: props.min, max: props.max },
  end: {
    min: props.range && !props.allowWrap ? laterTime(props.min, values.value.start) : props.min,
    max: props.max,
  },
}));

function setPart(
  part: TimePickerPart,
  next: number | TimePickerPeriodValue,
  type: TimePickerRangeType = "start",
) {
  const end = props.range ? type : "start";
  setValue(
    withPart(times.value[end], part, next, {
      hourCycle: hourCycle.value,
      showSeconds: props.showSeconds,
      ...limits.value[end],
    }),
    end,
  );
}

const contentId = useId(undefined, "time-picker-content");

provideTimePickerContext(
  reactive({
    value,
    time: computed(() => times.value.start),
    range: computed(() => props.range),
    allowWrap: computed(() => props.allowWrap),
    values,
    times,
    limits,
    open,
    disabled: computed(() => props.disabled),
    readonly: computed(() => props.readonly),
    invalid: computed(() => props.invalid),
    required: computed(() => props.required),
    disableAnimation: computed(() => props.disableAnimation),
    showSeconds: computed(() => props.showSeconds),
    hourCycle,
    hourStep: computed(() => props.hourStep),
    minuteStep: computed(() => props.minuteStep),
    secondStep: computed(() => props.secondStep),
    min: computed(() => props.min),
    max: computed(() => props.max),
    locale,
    name: computed(() => props.name),
    openOnFocus: computed(() => props.openOnFocus),
    inputGroupClickAction: computed(() => props.inputGroupClickAction),
    openedViaFocus: computed(() => viaFocus.value && open.value),
    labelId: useId(undefined, "time-picker-label"),
    contentId,
    setPart,
    setValue,
    setRange,
    clear,
    setOpen,
  }),
);
</script>

<template>
  <Popover :open="open" @update:open="setOpen">
    <Primitive
      :as="props.as"
      :as-child="props.asChild"
      data-slot="time-picker"
      :data-time-picker="contentId"
      :data-disabled="props.disabled ? '' : undefined"
      :data-readonly="props.readonly ? '' : undefined"
      :data-invalid="props.invalid ? '' : undefined"
      :class="cn('relative flex flex-col gap-2', props.class)"
    >
      <slot :value="model" :open="open" />
    </Primitive>
  </Popover>
</template>
