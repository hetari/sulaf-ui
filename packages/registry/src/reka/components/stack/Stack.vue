<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useEventListener } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed, reactive, ref, toRef } from "vue";

import { provideStackRootContext } from "./context";
import StackItems from "./StackItems";
import type { StackEmits, StackProps } from "./types";

const props = withDefaults(defineProps<StackProps>(), {
  // Without this, an absent `expanded` becomes `false` and the stack is always controlled.
  expanded: undefined,
  defaultExpanded: false,
  side: "bottom",
  itemCount: 3,
  gap: 8,
  scale: 0.05,
  offset: 10,
  expandOnHover: false,
  as: "div",
});
const emits = defineEmits<StackEmits>();

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "expanded",
    "defaultExpanded",
    "side",
    "itemCount",
    "expandedItemCount",
    "gap",
    "scale",
    "offset",
    "expandOnHover",
    "class",
  ),
);
const { forwardRef, currentElement } = useForwardExpose();

// The `expanded` prop wins when it is set, so a controlled stack never drifts from its owner.
const uncontrolled = ref(props.defaultExpanded);
const expanded = computed(() => props.expanded ?? uncontrolled.value);

// The stack stays open while a pointer is held down inside it, such as in a drag.
const pressed = ref(false);
let dragging = false;
let hovered = false;

function setExpanded(value: boolean) {
  if (expanded.value === value) return;
  uncontrolled.value = value;
  emits("update:expanded", value);
}

/** Closes a hover stack when no pointer and no focus keeps it open. */
function collapse(focused: Node | null = document.activeElement) {
  if (!props.expandOnHover || hovered || pressed.value) return;
  if (!currentElement.value?.contains(focused)) setExpanded(false);
}

function onPointerEnter(event: PointerEvent) {
  if (event.pointerType !== "mouse") return;
  hovered = true;
  if (props.expandOnHover) setExpanded(true);
}

function onPointerLeave(event: PointerEvent) {
  if (event.pointerType !== "mouse") return;
  hovered = false;
  collapse();
}

function onFocusin() {
  if (props.expandOnHover) setExpanded(true);
}

function onFocusout(event: FocusEvent) {
  collapse(event.relatedTarget as Node | null);
}

function release() {
  if (!pressed.value) return;
  pressed.value = false;
  dragging = false;
  collapse();
}

useEventListener("pointerup", release);
// A native drag cancels the pointer when it starts, so `dragend` releases it instead.
useEventListener("pointercancel", () => {
  if (!dragging) release();
});
useEventListener("dragstart", (event: DragEvent) => {
  dragging = pressed.value && !event.defaultPrevented;
});
useEventListener("dragend", release);

const sizes = ref<number[]>([]);

provideStackRootContext(
  reactive({
    side: toRef(props, "side"),
    itemCount: toRef(props, "itemCount"),
    expandedItemCount: computed(() => props.expandedItemCount ?? Number.POSITIVE_INFINITY),
    gap: toRef(props, "gap"),
    scale: toRef(props, "scale"),
    offset: toRef(props, "offset"),
    expanded: computed(() => Boolean(expanded.value)),
    sizes,
    setSize: (index: number, size: number) => {
      if (sizes.value[index] !== size) sizes.value[index] = size;
    },
  }),
);

const state = computed(() => (expanded.value ? "expanded" : "collapsed"));
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    data-slot="stack"
    :data-state="state"
    :data-side="side"
    :class="cn('relative isolate', props.class)"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @pointerdown="pressed = true"
    @focusin="onFocusin"
    @focusout="onFocusout"
  >
    <StackItems><slot /></StackItems>
  </Primitive>
</template>
