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
    /** Starting color. */
    defaultValue?: string | Color;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  defaultValue: "#56d799",
  withAlpha: false,
  variant: "default",
  disabled: false,
  ariaLabel: "Pick color",
  align: "start",
  sideOffset: 8,
  hidePreview: false,
  hideFields: false,
});

const toHex = (value: string | Color) => (typeof value === "object" ? colorToString(value) : value);

const { cloned: color } = useCloned(() => toHex(props.defaultValue));
</script>

<template>
  <ColorPicker
    v-model="color"
    :with-alpha="props.withAlpha"
    :disabled="props.disabled"
    class="w-full max-w-xs"
  >
    <ColorPickerTrigger :variant="props.variant" :aria-label="props.ariaLabel" />
    <ColorPickerContent
      :align="props.align"
      :side-offset="props.sideOffset"
      :hide-preview="props.hidePreview"
      :hide-fields="props.hideFields"
    />
  </ColorPicker>
</template>
