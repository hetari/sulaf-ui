<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import {
  onClickOutside,
  reactiveOmit,
  tryOnMounted,
  useEventListener,
  useFocusWithin,
} from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { computed, reactive, ref, toRef, watch } from "vue";

import { provideStackRootContext } from "./context";
import StackItems from "./StackItems";
import type { StackEmits, StackProps } from "./types";

const props = withDefaults(defineProps<StackProps>(), {
  // Without this, an absent `expanded` becomes `false` and the stack is always controlled.
  expanded: undefined,
  defaultExpanded: false,
  side: "bottom",
  itemCount: 3,
  gap: 10,
  scale: 0.05,
  offset: 14,
  expandOnHover: false,
  disableAnimation: false,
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
    "disableAnimation",
    "class",
  ),
);
const { forwardRef, currentElement } = useForwardExpose();

// The `expanded` prop wins when it is set, so a controlled stack never drifts from its owner.
const uncontrolled = ref(props.defaultExpanded);
const expanded = computed(() => props.expanded ?? uncontrolled.value);

// With `expandOnHover`, the stack is open while the pointer or focus is inside,
// or while a mouse button is held down in it, such as in a drag.
// Touch has no hover: a tap opens the stack, and a tap outside closes it.
const hovered = ref(false);
const pressed = ref(false);
const tapped = ref(false);
onClickOutside(currentElement, () => (tapped.value = false));
const { focused } = useFocusWithin(currentElement);

function setExpanded(value: boolean) {
  if (expanded.value === value) return;
  uncontrolled.value = value;
  emits("update:expanded", value);
}

watch(
  () => hovered.value || pressed.value || tapped.value || focused.value,
  (active) => {
    if (props.expandOnHover) setExpanded(active);
  },
);

function onPointerEnter(event: PointerEvent) {
  hovered.value = event.pointerType === "mouse";
}

function onPointerDown(event: PointerEvent) {
  pressed.value = event.pointerType === "mouse";
}

// A scroll that starts in the stack cancels the pointer, so it never counts as a tap.
function onPointerUp(event: PointerEvent) {
  if (event.pointerType !== "mouse") tapped.value = true;
}

// A native drag cancels the pointer when it starts, so `dragend` ends the press, not `pointercancel`.
useEventListener("pointerup", () => (pressed.value = false));
useEventListener("dragend", () => (pressed.value = false));

const sizes = ref<number[]>([]);

// The items get their height after mount. Wait until that is painted, or a stack
// that starts expanded would fan out on page load.
const ready = ref(false);
tryOnMounted(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => (ready.value = true)));
});

provideStackRootContext(
  reactive({
    side: toRef(props, "side"),
    itemCount: toRef(props, "itemCount"),
    expandedItemCount: computed(() => props.expandedItemCount ?? Number.POSITIVE_INFINITY),
    gap: toRef(props, "gap"),
    scale: toRef(props, "scale"),
    offset: toRef(props, "offset"),
    expanded: computed(() => Boolean(expanded.value)),
    disableAnimation: toRef(props, "disableAnimation"),
    animated: computed(() => ready.value && !props.disableAnimation),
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
    @pointerleave="hovered = false"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
  >
    <StackItems><slot /></StackItems>
  </Primitive>
</template>
