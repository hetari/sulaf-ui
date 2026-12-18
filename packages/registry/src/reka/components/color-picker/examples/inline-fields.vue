<script setup lang="ts">
import type {
  ColorPickerContentProps,
  ColorPickerRootProps,
  ColorPickerTriggerProps,
} from "@sulaf/registry/reka/components/color-picker";
import { reactiveOmit, reactivePick, useCloned } from "@vueuse/core";
import { type Color, colorToString } from "reka-ui";

type DemoProps = Pick<ColorPickerRootProps, "withAlpha" | "disabled" | "disableAnimation"> &
  ColorPickerTriggerProps &
  ColorPickerContentProps & {
    /** Starting stroke color. */
    strokeColor?: string | Color;
    /** Starting fill color. */
    fillColor?: string | Color;
  };

// `undefined` keeps each picker's own choice until you change the control.
const props = withDefaults(defineProps<DemoProps>(), {
  strokeColor: "#e11d48",
  fillColor: "#fecdd3",
  align: "start",
  sideOffset: 8,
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
});

const rootProps = reactivePick(props, "withAlpha", "disabled", "disableAnimation");
const contentProps = reactiveOmit(
  props,
  "strokeColor",
  "fillColor",
  "withAlpha",
  "disabled",
  "disableAnimation",
  "variant",
  "ariaLabel",
  "class",
);

const toHex = (value: string | Color) => (typeof value === "object" ? colorToString(value) : value);

const { cloned: stroke } = useCloned(() => toHex(props.strokeColor));
const { cloned: fill } = useCloned(() => toHex(props.fillColor));
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <label class="flex flex-col gap-1.5 text-xs font-medium text-foreground">
      Stroke
      <ColorPicker v-model="stroke" v-bind="rootProps">
        <ColorPickerTrigger
          :variant="props.variant ?? 'default'"
          :aria-label="props.ariaLabel || 'Pick stroke color'"
        />
        <ColorPickerContent v-bind="contentProps" :hide-preview="props.hidePreview ?? false" />
      </ColorPicker>
    </label>
    <label class="flex flex-col gap-1.5 text-xs font-medium text-foreground">
      Fill
      <ColorPicker v-model="fill" v-bind="rootProps">
        <ColorPickerTrigger
          :variant="props.variant ?? 'swatch'"
          :aria-label="props.ariaLabel || 'Fill color'"
        />
        <ColorPickerContent v-bind="contentProps" :hide-preview="props.hidePreview ?? true" />
      </ColorPicker>
    </label>
  </div>
</template>
