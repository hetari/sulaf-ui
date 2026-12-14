<script setup lang="ts">
import type {
  ColorPickerContentProps,
  ColorPickerRootProps,
  ColorPickerTriggerProps,
} from "@sulaf/registry/reka/components/color-picker";
import { useCloned } from "@vueuse/core";
import { type Color, colorToString } from "reka-ui";

type DemoProps = Pick<ColorPickerRootProps, "withAlpha" | "disabled"> &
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
  withAlpha: false,
  variant: undefined,
  disabled: false,
  ariaLabel: undefined,
  align: "start",
  sideOffset: 8,
  hidePreview: undefined,
  hideFields: false,
});

const toHex = (value: string | Color) => (typeof value === "object" ? colorToString(value) : value);

const { cloned: stroke } = useCloned(() => toHex(props.strokeColor));
const { cloned: fill } = useCloned(() => toHex(props.fillColor));
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <label class="flex flex-col gap-1.5 text-xs font-medium text-foreground">
      Stroke
      <ColorPicker v-model="stroke" :with-alpha="props.withAlpha" :disabled="props.disabled">
        <ColorPickerTrigger
          :variant="props.variant ?? 'default'"
          :aria-label="props.ariaLabel || 'Pick stroke color'"
        />
        <ColorPickerContent
          :align="props.align"
          :side-offset="props.sideOffset"
          :hide-preview="props.hidePreview ?? false"
          :hide-fields="props.hideFields"
        />
      </ColorPicker>
    </label>
    <label class="flex flex-col gap-1.5 text-xs font-medium text-foreground">
      Fill
      <ColorPicker v-model="fill" :with-alpha="props.withAlpha" :disabled="props.disabled">
        <ColorPickerTrigger
          :variant="props.variant ?? 'swatch'"
          :aria-label="props.ariaLabel || 'Fill color'"
        />
        <ColorPickerContent
          :align="props.align"
          :side-offset="props.sideOffset"
          :hide-preview="props.hidePreview ?? true"
          :hide-fields="props.hideFields"
        />
      </ColorPicker>
    </label>
  </div>
</template>
