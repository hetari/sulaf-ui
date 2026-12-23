<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useLiveAnnouncer, useRafFn, useVModel, watchDebounced } from "@vueuse/core";
import { ListboxRoot, useForwardPropsEmits } from "reka-ui";
import type { AcceptableValue } from "reka-ui";
import { toRef, useTemplateRef } from "vue";

import { provideMarqueeSelectContext } from "./context";
import type { MarqueeSelectItemEntry } from "./context";
import type { MarqueeSelectEmits, MarqueeSelectProps } from "./types";

const props = withDefaults(defineProps<MarqueeSelectProps>(), {
  multiple: true,
  selectionBehavior: "replace",
  // A value that changes while the focus is elsewhere does not move the page.
  keepFocusOnValueChange: true,
  intersect: "touch",
  threshold: 4,
  announcement: (count: number) => (count ? `${count} selected` : "Selection cleared"),
});
const emits = defineEmits<MarqueeSelectEmits>();
defineSlots<{
  /** The content. `modelValue` is the current selection. */
  default?: (props: { modelValue: MarqueeSelectProps["modelValue"] }) => unknown;
}>();

// Not `defineModel`: a cleared single value is `undefined`, which must not fall back to `defaultValue`.
const model = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: props.defaultValue ?? (props.multiple ? [] : undefined),
});

const forwarded = useForwardPropsEmits(
  reactiveOmit(
    props,
    "class",
    "modelValue",
    "defaultValue",
    "intersect",
    "threshold",
    "announcement",
    "disableAnimation",
  ),
  ((name: string, ...args: unknown[]) => {
    if (name === "update:modelValue") model.value = args[0] as AcceptableValue;
    else (emits as (name: string, ...args: unknown[]) => void)(name, ...args);
  }) as typeof emits,
);

const root = useTemplateRef<{
  getItems: (includeDisabled?: boolean) => MarqueeSelectItemEntry[];
  highlightItem: (value: AcceptableValue) => void;
}>("root");

const getValues = () => (Array.isArray(model.value) ? model.value : []);
const getItems = () => root.value?.getItems(true) ?? [];

// Where a Shift click starts its range.
let anchor: AcceptableValue | undefined;

const { polite } = useLiveAnnouncer();
watchDebounced(
  () => getValues().length,
  (count) => polite(props.announcement(count)),
  { debounce: 400 },
);

// A frame later: after a new value, Reka highlights the first selected item, which would win.
let highlighted: AcceptableValue | undefined;
const { resume: highlightNextFrame } = useRafFn(() => root.value?.highlightItem(highlighted!), {
  immediate: false,
  once: true,
});
function highlight(value: AcceptableValue) {
  highlighted = value;
  highlightNextFrame();
}

provideMarqueeSelectContext({
  disableAnimation: toRef(() => props.disableAnimation),
  disabled: toRef(() => props.disabled),
  multiple: toRef(() => props.multiple),
  intersect: toRef(() => props.intersect),
  threshold: toRef(() => props.threshold),
  max: toRef(() => props.max),
  onInvalid: (value) => emits("invalid", value),
  getItems,
  getValues,
  setValues: (values) => (model.value = values),
  highlight,
  onStart: () => emits("marqueeStart"),
  onEnd: (payload) => emits("marqueeEnd", payload),
  // Cmd or Ctrl toggles one item and Shift selects a range, on top of Reka's plain click. A tap
  // toggles too: touch has no modifier keys, and no box to select more than one item with.
  onItemSelect(event) {
    const { originalEvent, value } = event.detail;
    const toggle =
      originalEvent.ctrlKey || originalEvent.metaKey || originalEvent.pointerType === "touch";
    if (!props.multiple || !(toggle || originalEvent.shiftKey)) {
      anchor = value;
      return;
    }
    event.preventDefault();
    const values = getValues();
    let next: AcceptableValue[];
    if (originalEvent.shiftKey) {
      const all = getItems()
        .filter((item) => !item.ref.hasAttribute("data-disabled"))
        .map((item) => item.value!);
      const to = all.indexOf(value!);
      // The anchor can be gone, such as a filtered row: the range is then the clicked item.
      const start = all.indexOf(anchor ?? values[0] ?? value!);
      const from = start < 0 ? to : start;
      const range = all.slice(Math.min(from, to), Math.max(from, to) + 1);
      next = toggle ? [...new Set([...values, ...range])] : range;
    } else {
      anchor = value;
      next = values.includes(value!)
        ? values.filter((other) => other !== value)
        : [...values, value!];
    }
    // Reka's `max` blocks a selection over the limit, and does not see this one.
    if (props.max && next.length > props.max) emits("invalid", next[props.max]!);
    else model.value = next;
    highlight(value!);
  },
});
</script>

<template>
  <ListboxRoot
    ref="root"
    v-slot="slotProps"
    v-bind="forwarded"
    :model-value="model"
    data-slot="marquee-select"
    :class="cn('bg-muted/40 flex w-full flex-col overflow-hidden rounded-xl', props.class)"
  >
    <slot v-bind="slotProps" />
  </ListboxRoot>
</template>
