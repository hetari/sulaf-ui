<script setup lang="ts">
import { PopoverAnchor } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import {
  TimeFieldInput,
  TimeFieldRoot,
  TimeRangeFieldInput,
  TimeRangeFieldRoot,
  useForwardPropsEmits,
} from "reka-ui";
import type { SegmentPart, TimeRangeFieldRootProps, TimeValue } from "reka-ui";
import { computed } from "vue";
import type { Component } from "vue";

import { useTimePickerContext } from "./context";
import type {
  TimePickerInputGroupEmits,
  TimePickerInputGroupProps,
  TimePickerRangeType,
} from "./types";
import { focusFirstPart, fromTime, localizeSegment, toTime } from "./utils";

defineOptions({ inheritAttrs: false });

const props = defineProps<TimePickerInputGroupProps>();
const emits = defineEmits<TimePickerInputGroupEmits>();
const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

const context = useTimePickerContext();

defineSlots<{
  /** Buttons at the end of the field. */
  default?: () => any;
}>();

// Typed as any component: the two fields have different value types, so their union cannot.
const fieldRoot = computed<Component>(() => (context.range ? TimeRangeFieldRoot : TimeFieldRoot));
const fieldInput = computed<Component>(() =>
  context.range ? TimeRangeFieldInput : TimeFieldInput,
);
const fieldValue = computed(() =>
  context.range
    ? {
        start: toTime(context.values.start) ?? undefined,
        end: toTime(context.values.end) ?? undefined,
      }
    : toTime(context.value),
);
const minValue = computed(() => toTime(context.min) ?? undefined);
const maxValue = computed(() => toTime(context.max) ?? undefined);
const step = computed(() => ({
  hour: context.hourStep,
  minute: context.minuteStep,
  second: context.secondStep,
}));

// Reka reads the hour cycle only once, so a new cycle needs a new field.
const fieldKey = computed(() => `${context.hourCycle}-${context.showSeconds}-${context.locale}`);

type TimeRange = NonNullable<TimeRangeFieldRootProps["modelValue"]>;

function onUpdate(next: TimeValue | TimeRange | null | undefined) {
  if (next && "start" in next) {
    context.setRange({
      start: fromTime(next.start, context.showSeconds),
      end: fromTime(next.end, context.showSeconds),
    });
  } else {
    context.setValue(fromTime(next, context.showSeconds));
  }
}

type Segments = { part: SegmentPart; value: string }[];

// A range field has one list of parts for each end.
function toGroups(segments: Segments | Record<TimePickerRangeType, Segments>) {
  if (Array.isArray(segments)) return [{ type: undefined, segments }];
  return (["start", "end"] as const).map((type) => ({ type, segments: segments[type] }));
}

function onFocusin(event: FocusEvent) {
  const target = event.target as HTMLElement;
  if (context.openOnFocus && !context.open && target.hasAttribute("data-reka-time-field-segment")) {
    context.setOpen(true, true);
  }
}

// A click on the empty space of the field, not on a part or a button.
function onClick(event: MouseEvent) {
  const target = event.target as HTMLElement;
  if (context.disabled || context.readonly) return;
  if (target.closest("[data-reka-time-field-segment], button")) return;
  if (context.inputGroupClickAction === "open") context.setOpen(true);
  else focusFirstPart(event.currentTarget as HTMLElement);
}
</script>

<template>
  <PopoverAnchor as="div" data-slot="time-picker-anchor">
    <!-- Reka has one field for a time, and one for a range. Both take the same setup. -->
    <component
      :is="fieldRoot"
      :key="fieldKey"
      v-bind="{ ...$attrs, ...forwarded }"
      v-slot="{ segments }"
      data-slot="time-picker-input-group"
      :model-value="fieldValue"
      :hour-cycle="context.hourCycle"
      :granularity="context.showSeconds ? 'second' : 'minute'"
      :step="step"
      :allow-wrap="context.range ? context.allowWrap : undefined"
      :min-value="minValue"
      :max-value="maxValue"
      :locale="context.locale"
      :name="context.name"
      :disabled="context.disabled"
      :readonly="context.readonly"
      :required="context.required"
      :aria-labelledby="context.labelId"
      :aria-invalid="context.invalid || undefined"
      :class="
        cn(
          'dark:bg-input/30 border-input flex h-9 w-full min-w-0 cursor-text items-center rounded-md border bg-transparent ps-3 pe-1.5 text-sm shadow-xs',
          'motion-safe:transition-[color,box-shadow]',
          'focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-3',
          'data-invalid:border-destructive data-invalid:ring-destructive/20 dark:data-invalid:ring-destructive/40',
          'aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40',
          'data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50',
          props.class,
        )
      "
      @update:model-value="onUpdate"
      @focusin="onFocusin"
      @click="onClick"
    >
      <template v-for="group in toGroups(segments)" :key="group.type ?? 'time'">
        <span
          v-if="group.type === 'end'"
          aria-hidden="true"
          data-slot="time-picker-separator"
          class="text-muted-foreground px-1.5"
        >
          –
        </span>
        <div
          :role="group.type && 'group'"
          :aria-label="group.type && (group.type === 'start' ? 'Start time' : 'End time')"
          :data-type="group.type"
          class="flex items-center"
        >
          <component
            :is="fieldInput"
            v-for="(segment, index) in group.segments"
            :key="`${segment.part}-${index}`"
            :part="segment.part"
            :type="group.type"
            data-slot="time-picker-segment"
            class="data-placeholder:text-muted-foreground focus:bg-primary focus:text-primary-foreground focus:data-placeholder:text-primary-foreground rounded-sm px-0.5 tabular-nums caret-transparent outline-hidden select-none"
          >
            {{ localizeSegment(segment.part, segment.value, context.locale) }}
          </component>
        </div>
      </template>
      <div data-slot="time-picker-actions" class="ms-auto flex items-center gap-0.5">
        <slot />
      </div>
    </component>
  </PopoverAnchor>
</template>
