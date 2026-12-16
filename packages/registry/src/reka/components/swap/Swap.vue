<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed, reactive, ref } from "vue";

import { provideSwapContext } from "./context";
import type { SwapEmits, SwapProps } from "./types";

const props = withDefaults(defineProps<SwapProps>(), {
  // Without this, an absent `swapped` becomes `false` and the swap is always controlled.
  swapped: undefined,
  defaultSwapped: false,
  activationMode: "click",
  animation: "fade",
  as: "div",
});
const emits = defineEmits<SwapEmits>();

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "swapped",
    "defaultSwapped",
    "activationMode",
    "animation",
    "disabled",
    "class",
  ),
);

// The `swapped` prop wins when it is set, so a controlled swap never drifts from its owner.
const uncontrolled = ref(props.defaultSwapped);
const swapped = computed(() => props.swapped ?? uncontrolled.value);

const isClick = computed(() => props.activationMode === "click");

function setSwapped(value: boolean) {
  if (props.disabled || swapped.value === value) return;
  uncontrolled.value = value;
  emits("update:swapped", value);
}

function onClick(event: MouseEvent) {
  if (props.disabled) return;
  // A touch screen has no hover, so a tap toggles the swap there too.
  const pointerType = (event as PointerEvent).pointerType;
  const isTap = pointerType === "touch" || pointerType === "pen";
  // A native button turns Enter and Space into a click with no `detail`.
  const isKeyboard = event.detail === 0 && event.target === event.currentTarget;
  if (isClick.value || isTap || isKeyboard) setSwapped(!swapped.value);
}

function onKeydown(event: KeyboardEvent) {
  // A native button clicks itself, and a key from a child is not for the root.
  const target = event.target as Element;
  if (target !== event.currentTarget || target.tagName === "BUTTON") return;
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  setSwapped(!swapped.value);
}

function onPointerEnter(event: PointerEvent) {
  if (props.activationMode === "hover" && event.pointerType === "mouse") setSwapped(true);
}

function onPointerLeave(event: PointerEvent) {
  if (props.activationMode === "hover" && event.pointerType === "mouse") setSwapped(false);
}

provideSwapContext(reactive({ swapped: computed(() => swapped.value) }));
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="swap"
    role="button"
    :tabindex="disabled ? undefined : 0"
    :aria-pressed="swapped"
    :disabled="as === 'button' || asChild ? disabled || undefined : undefined"
    :aria-disabled="disabled || undefined"
    :data-state="swapped ? 'on' : 'off'"
    :data-animation="animation"
    :data-disabled="disabled ? '' : undefined"
    :class="
      cn(
        'group/swap relative inline-flex cursor-pointer select-none items-center justify-center data-disabled:cursor-not-allowed data-disabled:opacity-50',
        animation === 'flip' && 'perspective-distant',
        props.class,
      )
    "
    @click="onClick"
    @keydown="onKeydown"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
  >
    <slot :swapped="swapped" />
  </Primitive>
</template>
