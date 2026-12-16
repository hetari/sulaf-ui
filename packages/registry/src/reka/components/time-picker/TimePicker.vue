<script setup lang="ts">
import { Popover } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useVModel } from "@vueuse/core";
import { Primitive, useForwardProps, useId, useLocale } from "reka-ui";
import { computed, reactive, ref } from "vue";

import { provideTimePickerContext } from "./context";
import type {
  TimePickerEmits,
  TimePickerPart,
  TimePickerPeriodValue,
  TimePickerProps,
} from "./types";
import { parseTime, resolveHourCycle, withPart } from "./utils";

const props = withDefaults(defineProps<TimePickerProps>(), {
  // Without these, an absent prop becomes `""` or `false`, and the picker is always controlled.
  modelValue: undefined,
  open: undefined,
  defaultValue: "",
  defaultOpen: false,
  openOnFocus: false,
  inputGroupClickAction: "focus",
  hourStep: 1,
  minuteStep: 1,
  secondStep: 1,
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
    "class",
  ),
);

const value = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: props.defaultValue,
});
const open = useVModel(props, "open", emits, { passive: true, defaultValue: props.defaultOpen });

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
  if (props.disabled || props.readonly || (value.value ?? "") === next) return;
  value.value = next;
}

const hourCycle = computed(() => resolveHourCycle(props.hourCycle, locale.value));

function setPart(part: TimePickerPart, next: number | TimePickerPeriodValue) {
  setValue(
    withPart(parseTime(value.value), part, next, {
      hourCycle: hourCycle.value,
      showSeconds: Boolean(props.showSeconds),
      min: props.min,
      max: props.max,
    }),
  );
}

const contentId = useId(undefined, "time-picker-content");

provideTimePickerContext(
  reactive({
    value: computed(() => value.value ?? ""),
    open: computed(() => Boolean(open.value)),
    disabled: computed(() => Boolean(props.disabled)),
    readonly: computed(() => Boolean(props.readonly)),
    invalid: computed(() => Boolean(props.invalid)),
    required: computed(() => Boolean(props.required)),
    showSeconds: computed(() => Boolean(props.showSeconds)),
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
    openedViaFocus: computed(() => viaFocus.value && Boolean(open.value)),
    labelId: useId(undefined, "time-picker-label"),
    triggerId: useId(undefined, "time-picker-trigger"),
    contentId,
    setPart,
    setValue,
    setOpen,
  }),
);
</script>

<template>
  <Popover :open="Boolean(open)" @update:open="setOpen">
    <Primitive
      v-bind="forwarded"
      data-slot="time-picker"
      :data-time-picker="contentId"
      :data-disabled="disabled ? '' : undefined"
      :data-readonly="readonly ? '' : undefined"
      :data-invalid="invalid ? '' : undefined"
      :class="cn('relative flex flex-col gap-2', props.class)"
    >
      <slot :value="value ?? ''" :open="Boolean(open)" />
    </Primitive>
  </Popover>
</template>
