<script setup lang="ts">
import { PopoverAnchor } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { TimeFieldInput, TimeFieldRoot, useForwardProps } from "reka-ui";
import type { TimeValue } from "reka-ui";
import { computed } from "vue";

import { useTimePickerContext } from "./context";
import type { TimePickerInputGroupProps } from "./types";
import { fromTime, localizeSegment, toTime } from "./utils";

defineOptions({ inheritAttrs: false });

const props = defineProps<TimePickerInputGroupProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = useTimePickerContext();

const time = computed(() => toTime(context.value));
const minValue = computed(() => toTime(context.min) ?? undefined);
const maxValue = computed(() => toTime(context.max) ?? undefined);
const step = computed(() => ({
  hour: context.hourStep,
  minute: context.minuteStep,
  second: context.secondStep,
}));

// Reka reads the hour cycle only once, so a new cycle needs a new field.
const fieldKey = computed(() => `${context.hourCycle}-${context.showSeconds}-${context.locale}`);

function onUpdate(next: TimeValue | null | undefined) {
  context.setValue(fromTime(next, context.showSeconds));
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
  else {
    (event.currentTarget as HTMLElement)
      .querySelector<HTMLElement>(
        "[data-reka-time-field-segment]:not([data-reka-time-field-segment=literal])",
      )
      ?.focus();
  }
}
</script>

<template>
  <PopoverAnchor as="div" data-slot="time-picker-anchor">
    <TimeFieldRoot
      :key="fieldKey"
      v-bind="{ ...$attrs, ...forwarded }"
      v-slot="{ segments }"
      data-slot="time-picker-input-group"
      :model-value="time"
      :hour-cycle="context.hourCycle"
      :granularity="context.showSeconds ? 'second' : 'minute'"
      :step="step"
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
          'dark:bg-input/30 border-input flex h-9 w-full min-w-0 cursor-text items-center rounded-md border bg-transparent ps-3 pe-1.5 text-sm shadow-xs transition-[color,box-shadow]',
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
      <TimeFieldInput
        v-for="(segment, index) in segments"
        :key="`${segment.part}-${index}`"
        :part="segment.part"
        data-slot="time-picker-segment"
        :class="
          cn(
            'rounded-sm px-0.5 tabular-nums caret-transparent outline-hidden select-none',
            'focus:bg-accent focus:text-accent-foreground data-placeholder:text-muted-foreground',
          )
        "
      >
        {{ localizeSegment(segment.part, segment.value, context.locale) }}
      </TimeFieldInput>
      <div data-slot="time-picker-actions" class="ms-auto flex items-center gap-0.5">
        <slot />
      </div>
    </TimeFieldRoot>
  </PopoverAnchor>
</template>
