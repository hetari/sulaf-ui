<script setup lang="ts">
import { Popover } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps, useId, useLocale } from "reka-ui";
import { computed, reactive, ref } from "vue";

import { provideTimePickerContext } from "./context";
import type {
  TimePickerEmits,
  TimePickerPart,
  TimePickerPeriodValue,
  TimePickerProps,
  TimePickerValue,
} from "./types";
import { parseTime, resolveHourCycle, withPart } from "./utils";

const props = withDefaults(defineProps<TimePickerProps>(), {
  defaultValue: "",
  defaultOpen: false,
  openOnFocus: false,
  inputGroupClickAction: "focus",
  hourStep: 1,
  minuteStep: 1,
  secondStep: 1,
  disableAnimation: false,
  as: "div",
});
const emits = defineEmits<TimePickerEmits>();

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "modelValue",
    "defaultValue",
    "open",
    "defaultOpen",
    "openOnFocus",
    "inputGroupClickAction",
    "min",
    "max",
    "hourStep",
    "minuteStep",
    "secondStep",
    "showSeconds",
    "hourCycle",
    "locale",
    "name",
    "disabled",
    "readonly",
    "required",
    "invalid",
    "disableAnimation",
    "class",
  ),
);

const valueModel = defineModel<TimePickerValue | undefined>("modelValue", { default: undefined });
const value = computed({
  get: () => valueModel.value ?? props.defaultValue,
  set: (next) => (valueModel.value = next),
});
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

function setValue(next: string) {
  if (props.disabled || props.readonly || value.value === next) return;
  value.value = next;
}

const hourCycle = computed(() => resolveHourCycle(props.hourCycle, locale.value));

function setPart(part: TimePickerPart, next: number | TimePickerPeriodValue) {
  setValue(
    withPart(parseTime(value.value), part, next, {
      hourCycle: hourCycle.value,
      showSeconds: props.showSeconds,
      min: props.min,
      max: props.max,
    }),
  );
}

const contentId = useId(undefined, "time-picker-content");

provideTimePickerContext(
  reactive({
    value,
    time: computed(() => parseTime(value.value)),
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
    setOpen,
  }),
);
</script>

<template>
  <Popover :open="open" @update:open="setOpen">
    <Primitive
      v-bind="forwarded"
      data-slot="time-picker"
      :data-time-picker="contentId"
      :data-disabled="disabled ? '' : undefined"
      :data-readonly="readonly ? '' : undefined"
      :data-invalid="invalid ? '' : undefined"
      :class="cn('relative flex flex-col gap-2', props.class)"
    >
      <slot :value="value" :open="open" />
    </Primitive>
  </Popover>
</template>
