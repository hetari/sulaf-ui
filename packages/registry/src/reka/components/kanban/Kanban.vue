<script setup lang="ts" generic="T">
import type { Plugins } from "@dnd-kit/abstract";
import {
  Accessibility,
  Feedback,
  PointerActivationConstraints,
  PointerSensor,
  type Sensors,
} from "@dnd-kit/dom";
import { move } from "@dnd-kit/helpers";
import { DragDropProvider } from "@dnd-kit/vue";
import type {
  DragDropProviderEmits,
  DragEndEvent,
  DragMoveEvent,
  DragOverEvent,
  DragStartEvent,
} from "@dnd-kit/vue";
import { reactiveOmit, usePreferredReducedMotion } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";
import { computed, shallowRef, toRef } from "vue";

import { createAnnouncements, screenReaderInstructions } from "./announcements";
import { provideKanbanContext } from "./context";
import { MOVE, createDrop } from "./motion";
import type { KanbanProps, KanbanValue, UniqueIdentifier } from "./types";

const props = defineProps<KanbanProps<T>>();
const emits = defineEmits<DragDropProviderEmits>();
/** The columns and their items. Use `v-model`. */
const model = defineModel<KanbanValue<T>>({ default: () => ({}) });

const forwarded = useForwardPropsEmits(
  reactiveOmit(
    props as typeof props & { modelValue?: KanbanValue<T> },
    "modelValue",
    "getItemValue",
    "getItemLabel",
    "getColumnLabel",
    "disableAnimation",
    "plugins",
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

const columns = computed(() => Object.keys(model.value));
const ids = computed<Record<string, UniqueIdentifier[]>>(() =>
  Object.fromEntries(
    Object.entries(model.value).map(([column, items]) => [column, items.map(getValue)]),
  ),
);
const itemsById = computed(
  () =>
    new Map(
      Object.values(model.value)
        .flat()
        .map((item) => [getValue(item), item]),
    ),
);

const columnLabel = (column: string) => props.getColumnLabel?.(column) ?? column;

function itemLabel(id: UniqueIdentifier) {
  const item = itemsById.value.get(id);
  return (item !== undefined && props.getItemLabel?.(item)) || String(id);
}

const reducedMotion = usePreferredReducedMotion();
const animated = computed(() => !props.disableAnimation && reducedMotion.value !== "reduce");
const activeId = shallowRef<UniqueIdentifier>();

provideKanbanContext({
  columns,
  ids,
  activeId,
  columnLabel,
  animated,
  disableAnimation: toRef(props, "disableAnimation"),
});

// A handle has `touch-action: none` and nothing to tell a drag apart from, so it starts at once.
// A mouse on a whole card only needs the distance that keeps a click a click. Touch and pen on a
// whole card keep dnd-kit's long press, so the board still scrolls.
const tunedSensors = (defaults: Sensors): Sensors => [
  ...defaults,
  PointerSensor.configure({
    activationConstraints(event, source) {
      if (event.target instanceof Node && source.handle?.contains(event.target)) return undefined;
      if (event.pointerType === "mouse") {
        return [new PointerActivationConstraints.Distance({ value: 5 })];
      }
      const fallback = PointerSensor.defaults.activationConstraints;
      return typeof fallback === "function" ? fallback(event, source) : fallback;
    },
  }),
];

const drop = createDrop();

const plugins = computed(() => {
  const own =
    props.plugins ??
    ((defaults: Plugins) => [
      ...defaults,
      Feedback.configure({ dropAnimation: drop.animation, keyboardTransition: MOVE }),
      Accessibility.configure({
        announcements: createAnnouncements({ ids: () => ids.value, columnLabel, itemLabel }),
        screenReaderInstructions,
      }),
    ]);
  if (animated.value) return own;

  // A zero duration, not `null`: `null` also skips the focus restore after a keyboard drop.
  return (defaults: Plugins) => [
    ...(typeof own === "function" ? own(defaults) : own),
    Feedback.configure({ dropAnimation: { duration: 0 }, keyboardTransition: null }),
  ];
});

let valueAtStart: KanbanValue<T> | undefined;

function onDragStart(event: DragStartEvent) {
  drop.reset();
  valueAtStart = model.value;
  activeId.value = event.operation.source?.id;
}

// The pointer's path gives the drop its velocity. Keyboard moves have no `to`.
function onDragMove(event: DragMoveEvent) {
  if (event.to) drop.move(event.to);
}

// Cards move while they are dragged, so the target column makes room for them.
function onDragOver(event: DragOverEvent) {
  if (event.operation.source?.type !== "item") return;
  const current = ids.value;
  const next = move(current, event);
  if (next === current) return;

  model.value = Object.fromEntries(
    Object.entries(next).map(([column, items]) => [
      column,
      items.map((id) => itemsById.value.get(id)!),
    ]),
  );
}

// Columns move when they are dropped.
function onDragEnd(event: DragEndEvent) {
  activeId.value = undefined;
  if (event.canceled) {
    // A cancelled drag goes back from rest.
    drop.reset();
    if (valueAtStart) model.value = valueAtStart;
    return;
  }
  drop.release();
  if (event.operation.source?.type !== "column") return;

  const current = columns.value;
  const next = move(current, event);
  if (next === current) return;
  model.value = Object.fromEntries(next.map((column) => [column, model.value[column]!]));
}
</script>

<template>
  <DragDropProvider
    v-bind="forwarded"
    :plugins="plugins"
    :sensors="props.sensors ?? tunedSensors"
    @drag-start="onDragStart"
    @drag-move="onDragMove"
    @drag-over="onDragOver"
    @drag-end="onDragEnd"
  >
    <slot :columns="model" />
  </DragDropProvider>
</template>
