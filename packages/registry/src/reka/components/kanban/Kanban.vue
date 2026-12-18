<script setup lang="ts" generic="T">
import type { Plugins } from "@dnd-kit/abstract";
import { Accessibility, Feedback } from "@dnd-kit/dom";
import { move } from "@dnd-kit/helpers";
import { DragDropProvider } from "@dnd-kit/vue";
import type {
  DragDropProviderEmits,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
} from "@dnd-kit/vue";
import { reactiveOmit, usePreferredReducedMotion } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";
import { computed, shallowRef, toRef } from "vue";

import { createAnnouncements, screenReaderInstructions } from "./announcements";
import { provideKanbanContext } from "./context";
import { MOVE } from "./motion";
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

const plugins = computed(() => {
  const own =
    props.plugins ??
    ((defaults: Plugins) => [
      ...defaults,
      Feedback.configure({ dropAnimation: MOVE, keyboardTransition: MOVE }),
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
  valueAtStart = model.value;
  activeId.value = event.operation.source?.id;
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
    if (valueAtStart) model.value = valueAtStart;
    return;
  }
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
    @drag-start="onDragStart"
    @drag-over="onDragOver"
    @drag-end="onDragEnd"
  >
    <slot :columns="model" />
  </DragDropProvider>
</template>
