<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed, reactive, toRef } from "vue";

import { provideSwapContext } from "./context";
import type { SwapEmits, SwapProps } from "./types";

const props = withDefaults(defineProps<SwapProps>(), {
  defaultSwapped: false,
  activationMode: "click",
  animation: "fade",
  disableAnimation: false,
  as: "div",
});
defineEmits<SwapEmits>();

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "swapped",
    "defaultSwapped",
    "activationMode",
    "animation",
    "disabled",
    "disableAnimation",
    "class",
  ),
);

// `default: undefined` stops Vue from turning an absent `swapped` into `false`.
const model = defineModel<boolean | undefined>("swapped", { default: undefined });
const swapped = computed({
  get: () => model.value ?? props.defaultSwapped,
  set: (value) => (model.value = value),
});

function toggle() {
  if (!props.disabled) swapped.value = !swapped.value;
}

function onClick(event: MouseEvent) {
  // In hover mode a mouse click does nothing: the pointer already swapped it.
  // A tap has no hover, and a keyboard click has no `detail`, so both toggle.
  const pointerType = (event as PointerEvent).pointerType;
  const isTap = pointerType === "touch" || pointerType === "pen";
  const isKeyboard = event.detail === 0 && event.target === event.currentTarget;
  if (props.activationMode === "click" || isTap || isKeyboard) toggle();
}

function onKeydown(event: KeyboardEvent) {
  // A native button clicks itself, and a key from a child is not for the root.
  const root = event.currentTarget as Element;
  if (event.target !== root || root.tagName === "BUTTON") return;
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  toggle();
}

function onHover(event: PointerEvent) {
  if (props.activationMode !== "hover" || event.pointerType !== "mouse" || props.disabled) return;
  swapped.value = event.type === "pointerenter";
}

const animation = toRef(() => props.animation);
const disableAnimation = toRef(() => props.disableAnimation);

provideSwapContext(reactive({ swapped, animation, disableAnimation }));
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="swap"
    role="button"
    :tabindex="disabled ? undefined : 0"
    :aria-pressed="swapped"
    :disabled="disabled || undefined"
    :aria-disabled="disabled || undefined"
    :data-state="swapped ? 'on' : 'off'"
    :data-animation="animation"
    :data-disabled="disabled ? '' : undefined"
    :class="
      cn(
        'group/swap relative inline-flex cursor-pointer select-none items-center justify-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:cursor-not-allowed data-disabled:opacity-50',
        animation === 'flip' && 'perspective-distant',
        props.class,
      )
    "
    @click="onClick"
    @keydown="onKeydown"
    @pointerenter="onHover"
    @pointerleave="onHover"
  >
    <slot :swapped="swapped" />
  </Primitive>
</template>
