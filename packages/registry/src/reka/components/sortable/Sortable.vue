<script setup lang="ts" generic="T">
import type { Plugins } from "@dnd-kit/abstract";
import { RestrictToHorizontalAxis, RestrictToVerticalAxis } from "@dnd-kit/abstract/modifiers";
import { Accessibility } from "@dnd-kit/dom";
import { RestrictToElement } from "@dnd-kit/dom/modifiers";
import { DragDropProvider } from "@dnd-kit/vue";
import type { DragDropProviderEmits, DragEndEvent } from "@dnd-kit/vue";
import { isSortable } from "@dnd-kit/vue/sortable";
import { reactiveOmit } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";
import { computed, shallowRef, toRef } from "vue";

import { createAnnouncements, createScreenReaderInstructions } from "./announcements";
import { provideSortableContext } from "./context";
import type { SortableProps, UniqueIdentifier } from "./types";

const props = withDefaults(defineProps<SortableProps<T>>(), { orientation: "vertical" });
const emits = defineEmits<DragDropProviderEmits>();
const model = defineModel<T[]>({ default: () => [] });

const forwarded = useForwardPropsEmits(
  reactiveOmit(
    props as typeof props & { modelValue?: T[] },
    "modelValue",
    "orientation",
    "getItemValue",
    "getItemLabel",
    "plugins",
    "modifiers",
  ),
  emits,
);

function getValue(item: T): UniqueIdentifier {
  if (typeof props.getItemValue === "function") return props.getItemValue(item);
  if (typeof item === "object" && item !== null) {
    throw new Error("`getItemValue` is required when the items are objects.");
  }
  return item as UniqueIdentifier;
}

const ids = computed(() => model.value.map(getValue));
const contentElement = shallowRef<HTMLElement | null>(null);

provideSortableContext({ ids, orientation: toRef(props, "orientation"), contentElement });

const modifiers = computed(
  () =>
    props.modifiers ?? [
      ...(props.orientation === "vertical" ? [RestrictToVerticalAxis] : []),
      ...(props.orientation === "horizontal" ? [RestrictToHorizontalAxis] : []),
      RestrictToElement.configure({ element: () => contentElement.value }),
    ],
);

function getLabel(id: UniqueIdentifier) {
  const item = model.value[ids.value.indexOf(id)];
  return item === undefined || typeof props.getItemLabel !== "function"
    ? String(id)
    : props.getItemLabel(item);
}

const plugins = computed(
  () =>
    props.plugins ??
    ((defaults: Plugins) => [
      ...defaults,
      Accessibility.configure({
        announcements: createAnnouncements({
          total: () => ids.value.length,
          label: getLabel,
          orientation: () => props.orientation,
        }),
        screenReaderInstructions: createScreenReaderInstructions(props.orientation),
      }),
    ]),
);

function onDragEnd(event: DragEndEvent) {
  if (event.canceled) return;
  const { source } = event.operation;
  if (!isSortable(source) || source.initialIndex === source.index) return;

  const next = [...model.value];
  next.splice(source.index, 0, ...next.splice(source.initialIndex, 1));
  model.value = next;
}
</script>

<template>
  <DragDropProvider
    v-bind="forwarded"
    :plugins="plugins"
    :modifiers="modifiers"
    @drag-end="onDragEnd"
  >
    <slot :items="model" />
  </DragDropProvider>
</template>
