<script setup lang="ts" generic="T">
import type { Plugins } from "@dnd-kit/abstract";
import { RestrictToHorizontalAxis, RestrictToVerticalAxis } from "@dnd-kit/abstract/modifiers";
import { Accessibility, Feedback } from "@dnd-kit/dom";
import { isKeyboardEvent } from "@dnd-kit/dom/utilities";
import { DragDropProvider } from "@dnd-kit/vue";
import type { DragDropProviderEmits, DragDropProviderProps, DragEndEvent } from "@dnd-kit/vue";
import { isSortable } from "@dnd-kit/vue/sortable";
import { reactiveOmit, usePreferredReducedMotion } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";
import { computed, shallowRef, toRef } from "vue";

import { createAnnouncements, createScreenReaderInstructions } from "./announcements";
import { provideSortableContext } from "./context";
import { HandlePointerSensor, MOVE, createDrop, rubberBandTo } from "./motion";
import type { SortableProps, UniqueIdentifier } from "./types";

const props = withDefaults(defineProps<SortableProps<T>>(), { orientation: "vertical" });
const emits = defineEmits<DragDropProviderEmits>();
/** The items. Use `v-model`. */
const model = defineModel<T[]>({ default: () => [] });

const forwarded = useForwardPropsEmits(
  reactiveOmit(
    props as typeof props & { modelValue?: T[] },
    "modelValue",
    "orientation",
    "getItemValue",
    "getItemLabel",
    "disableAnimation",
    "plugins",
    "modifiers",
    "sensors",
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

const reducedMotion = usePreferredReducedMotion();
const animated = computed(() => !props.disableAnimation && reducedMotion.value !== "reduce");

provideSortableContext({
  ids,
  orientation: toRef(props, "orientation"),
  animated,
  disableAnimation: toRef(props, "disableAnimation"),
  contentElement,
});

const modifiers = computed(
  () =>
    props.modifiers ?? [
      ...(props.orientation === "vertical" ? [RestrictToVerticalAxis] : []),
      ...(props.orientation === "horizontal" ? [RestrictToHorizontalAxis] : []),
      rubberBandTo({ element: () => contentElement.value }),
    ],
);

const sensors = computed<DragDropProviderProps["sensors"]>(
  () => props.sensors ?? ((defaults) => [...defaults, HandlePointerSensor]),
);

const drop = createDrop();

function onDragMove(...[{ operation }, manager]: DragDropProviderEmits["dragMove"]) {
  if (!isKeyboardEvent(operation.activatorEvent)) drop.sample(manager.dragOperation.transform);
}

function getLabel(id: UniqueIdentifier) {
  const item = model.value[ids.value.indexOf(id)];
  return item === undefined || typeof props.getItemLabel !== "function"
    ? String(id)
    : props.getItemLabel(item);
}

const plugins = computed(() => {
  const own =
    props.plugins ??
    ((defaults: Plugins) => [
      ...defaults,
      Feedback.configure({ dropAnimation: drop.animation, keyboardTransition: MOVE }),
      Accessibility.configure({
        announcements: createAnnouncements({
          total: () => ids.value.length,
          label: getLabel,
          orientation: () => props.orientation,
        }),
        screenReaderInstructions: createScreenReaderInstructions(props.orientation),
      }),
    ]);
  if (animated.value) return own;

  // A zero duration, not `null`: `null` also skips the focus restore after a keyboard drop.
  return (defaults: Plugins) => [
    ...(typeof own === "function" ? own(defaults) : own),
    Feedback.configure({ dropAnimation: { duration: 0 }, keyboardTransition: null }),
  ];
});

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
    :sensors="sensors"
    @drag-start="drop.reset"
    @drag-move="onDragMove"
    @drag-end="onDragEnd"
  >
    <slot :items="model" />
  </DragDropProvider>
</template>
