<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import {
  onClickOutside,
  reactiveOmit,
  useEventListener,
  useTimeoutFn,
  useVModel,
} from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps, useId } from "reka-ui";
import { computed, reactive, toRef } from "vue";

import { provideSpeedDialRootContext } from "./context";
import type { SpeedDialEmits, SpeedDialProps } from "./types";

const props = withDefaults(defineProps<SpeedDialProps>(), {
  // Without this, an absent `open` becomes `false` and the dial is always controlled.
  open: undefined,
  defaultOpen: false,
  side: "top",
  activationMode: "click",
  delay: 150,
  as: "div",
});
const emits = defineEmits<SpeedDialEmits>();

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "open",
    "defaultOpen",
    "side",
    "activationMode",
    "delay",
    "disabled",
    "class",
  ),
);
const { forwardRef, currentElement } = useForwardExpose();

const open = useVModel(props, "open", emits, {
  passive: true,
  defaultValue: props.defaultOpen,
});

const { start: startOpen, stop: stopOpen } = useTimeoutFn(
  () => setOpen(true),
  () => props.delay,
  {
    immediate: false,
  },
);
const { start: startClose, stop: stopClose } = useTimeoutFn(() => setOpen(false), 100, {
  immediate: false,
});

function setOpen(value: boolean) {
  // A dismissal also cancels a hover that has not opened the dial yet.
  if (!value) stopOpen();
  // A disabled dial cannot open, but it can still close.
  if (open.value === value || (value && props.disabled)) return;
  open.value = value;
}

function onPointerEnter(event: PointerEvent) {
  if (props.activationMode !== "hover" || event.pointerType !== "mouse") return;
  stopClose();
  startOpen();
}

function onPointerLeave(event: PointerEvent) {
  if (props.activationMode !== "hover" || event.pointerType !== "mouse") return;
  stopOpen();
  startClose();
}

// The dial closes on Escape, on a click outside, and when focus leaves it.
useEventListener(
  () => (open.value ? document : undefined),
  "keydown",
  (event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    setOpen(false);
    currentElement.value?.querySelector<HTMLElement>("[data-slot='speed-dial-trigger']")?.focus();
  },
);
onClickOutside(currentElement, () => setOpen(false));

function onFocusout(event: FocusEvent) {
  const next = event.relatedTarget as Node | null;
  if (next && !currentElement.value?.contains(next)) setOpen(false);
}

provideSpeedDialRootContext(
  reactive({
    open: computed(() => Boolean(open.value)),
    side: toRef(props, "side"),
    disabled: toRef(() => Boolean(props.disabled)),
    contentId: useId(undefined, "speed-dial-content"),
    setOpen,
  }),
);

const state = computed(() => (open.value ? "open" : "closed"));
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    data-slot="speed-dial"
    :data-state="state"
    :data-side="side"
    :data-disabled="disabled ? '' : undefined"
    :class="cn('relative inline-flex', props.class)"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focusout="onFocusout"
  >
    <slot :open="open" />
  </Primitive>
</template>
