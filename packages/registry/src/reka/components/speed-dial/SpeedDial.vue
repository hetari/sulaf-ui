<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { onClickOutside, reactiveOmit, useTimeoutFn } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps, useId } from "reka-ui";
import { computed, reactive, toRef } from "vue";

import { provideSpeedDialRootContext } from "./context";
import type { SpeedDialEmits, SpeedDialProps } from "./types";

const props = withDefaults(defineProps<SpeedDialProps>(), {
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
    "disableAnimation",
    "class",
  ),
);
const { forwardRef, currentElement } = useForwardExpose();

const openModel = defineModel<boolean | undefined>("open", { default: undefined });
const open = computed({
  get: () => openModel.value ?? props.defaultOpen,
  set: (next) => (openModel.value = next),
});

const { start: startOpen, stop: stopOpen } = useTimeoutFn(
  () => setOpen(true),
  () => props.delay,
  { immediate: false },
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
function onEscape() {
  setOpen(false);
  currentElement.value?.querySelector<HTMLElement>("[data-slot='speed-dial-trigger']")?.focus();
}
onClickOutside(currentElement, () => setOpen(false));

function onFocusout(event: FocusEvent) {
  const next = event.relatedTarget as Node | null;
  if (next && !currentElement.value?.contains(next)) setOpen(false);
}

provideSpeedDialRootContext(
  reactive({
    open,
    side: toRef(props, "side"),
    disabled: toRef(() => Boolean(props.disabled)),
    disableAnimation: toRef(() => Boolean(props.disableAnimation)),
    contentId: useId(undefined, "speed-dial-content"),
    setOpen,
  }),
);
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    data-slot="speed-dial"
    :data-state="open ? 'open' : 'closed'"
    :data-side="side"
    :data-disabled="disabled ? '' : undefined"
    :class="cn('relative inline-flex', props.class)"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @focusout="onFocusout"
    @keydown.esc="onEscape"
  >
    <slot :open="open" />
  </Primitive>
</template>
