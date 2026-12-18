<script setup lang="ts" generic="Range extends boolean = false">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import {
  DateFieldInput,
  DateFieldRoot,
  DateRangeFieldInput,
  DateRangeFieldRoot,
  useForwardProps,
} from "reka-ui";
import type { SegmentPart } from "reka-ui";
import { computed, shallowRef, watch } from "vue";
import type { Component } from "vue";

import type { DateFieldEmits, DateFieldProps, DateFieldValue } from "./types";

// Attributes go to the Reka root through `v-bind`, not to the component twice.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<DateFieldProps<Range>>(), {
  separator: "–",
  startLabel: "Start date",
  endLabel: "End date",
});
const emits = defineEmits<DateFieldEmits<Range>>();
defineSlots<{
  /** Content at the end of the field, such as an icon or a button. */
  default?: (props: {
    /** The current value. */
    modelValue: DateFieldValue<Range> | null | undefined;
    /** The value is out of range or unavailable. */
    isInvalid: boolean;
  }) => unknown;
}>();

const forwarded = useForwardProps(
  reactiveOmit(props, "range", "separator", "startLabel", "endLabel", "defaultValue", "class"),
);

// The two roots and their parts have other prop types, so the template cannot check a union of them.
const Root = computed<Component>(() => (props.range ? DateRangeFieldRoot : DateFieldRoot));
const Input = computed<Component>(() => (props.range ? DateRangeFieldInput : DateFieldInput));

// Reka reads these only when the root mounts, so a new one needs a new root.
const rootKey = computed(() =>
  [props.range, props.granularity, props.hourCycle, props.locale, props.hideTimeZone].join(),
);

// A new root starts from the last value, not from `defaultValue` again.
const latest = shallowRef<unknown>(props.defaultValue);
// A single date is not a start value for a range, and the other way round.
watch(
  () => props.range,
  () => (latest.value = undefined),
);

function onUpdate(value: DateFieldEmits<Range>["update:modelValue"][0]) {
  latest.value = value;
  emits("update:modelValue", value);
}

type Segment = { part: SegmentPart; value: string };

/** One list of parts for a date, or a named list for each end of a range. */
function toGroups(segments: Segment[] | { start: Segment[]; end: Segment[] }) {
  if (Array.isArray(segments)) return [{ type: undefined, label: undefined, segments }];
  return [
    { type: "start", label: props.startLabel, segments: segments.start },
    { type: "end", label: props.endLabel, segments: segments.end },
  ];
}
</script>

<template>
  <component
    :is="Root"
    :key="rootKey"
    v-bind="{ ...$attrs, ...forwarded }"
    v-slot="{ segments, modelValue, isInvalid }"
    :default-value="latest"
    data-slot="date-field"
    :data-range="range ? '' : undefined"
    :class="
      cn(
        'dark:bg-input/30 border-input flex min-h-9 w-full min-w-0 flex-wrap items-center gap-x-2 rounded-md border bg-transparent ps-3 pe-1.5 text-sm shadow-xs pointer-coarse:min-h-11',
        'motion-safe:transition-[color,box-shadow]',
        'focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-3',
        'data-invalid:border-destructive data-invalid:ring-destructive/20 dark:data-invalid:ring-destructive/40',
        'aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40',
        'data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50',
        props.class,
      )
    "
    @update:model-value="onUpdate"
    @update:placeholder="emits('update:placeholder', $event)"
  >
    <template v-for="(group, index) in toGroups(segments)" :key="group.type ?? 'date'">
      <span v-if="index" aria-hidden="true" class="text-muted-foreground">{{ separator }}</span>
      <span
        :role="group.type ? 'group' : undefined"
        :aria-label="group.label"
        :data-slot="group.type ? `date-field-${group.type}` : undefined"
        class="flex items-center"
      >
        <component
          :is="Input"
          v-for="(segment, position) in group.segments"
          :key="`${segment.part}-${position}`"
          :part="segment.part"
          :type="group.type"
          data-slot="date-field-segment"
          class="data-placeholder:text-muted-foreground focus:bg-primary focus:text-primary-foreground focus:data-placeholder:text-primary-foreground min-w-6 rounded-sm px-0.5 py-0.5 text-center whitespace-pre tabular-nums caret-transparent outline-hidden select-none pointer-coarse:px-1.5 pointer-coarse:py-2"
        >
          {{ segment.value }}
        </component>
      </span>
    </template>
    <span v-if="$slots.default" data-slot="date-field-actions" class="ms-auto flex items-center">
      <slot :model-value="modelValue" :is-invalid="isInvalid" />
    </span>
  </component>
</template>
