<script setup lang="ts">
import type {
  ColorPickerContentProps,
  ColorPickerRootProps,
  ColorPickerTriggerProps,
} from "@sulaf/registry/reka/components/color-picker";
import { reactiveOmit, reactivePick, useCloned } from "@vueuse/core";
import { type Color, colorToString } from "reka-ui";

type DemoProps = ColorPickerRootProps &
  ColorPickerTriggerProps &
  ColorPickerContentProps & {
    /** Starting color. */
    defaultValue?: string | Color;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  defaultValue: "#f97316",
  variant: "swatch",
  ariaLabel: "Background color",
  align: "start",
  sideOffset: 8,
  open: undefined,
  defaultOpen: undefined,
  modal: undefined,
  unmountOnHide: undefined,
  asChild: undefined,
  forceMount: undefined,
  sideFlip: undefined,
  alignFlip: undefined,
  avoidCollisions: undefined,
  hideShiftedArrow: undefined,
  hideWhenDetached: undefined,
  disableUpdateOnLayoutShift: undefined,
  prioritizePosition: undefined,
  disableOutsidePointerEvents: undefined,
  hidePreview: true,
  hideFields: true,
});

const rootProps = reactivePick(
  props,
  "open",
  "defaultOpen",
  "modal",
  "unmountOnHide",
  "withAlpha",
  "disabled",
  "disableAnimation",
);
const contentProps = reactiveOmit(
  props,
  "open",
  "defaultOpen",
  "modal",
  "unmountOnHide",
  "withAlpha",
  "disabled",
  "disableAnimation",
  "defaultValue",
  "variant",
  "ariaLabel",
  "class",
);

const toHex = (value: string | Color) => (typeof value === "object" ? colorToString(value) : value);

const { cloned: color } = useCloned(() => toHex(props.defaultValue));
</script>

<template>
  <ColorPicker v-model="color" v-bind="rootProps" class="w-auto">
    <ColorPickerTrigger :variant="props.variant" :aria-label="props.ariaLabel" />
    <ColorPickerContent v-bind="contentProps" />
  </ColorPicker>
</template>
