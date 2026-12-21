<script setup lang="ts">
import { Popover } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { type PopoverRootEmits, useForwardPropsEmits } from "reka-ui";
import { toRef } from "vue";

import { provideColorPickerContext } from "./context";
import type { ColorPickerRootProps } from "./types";
import { useColorPickerModel } from "./useColorPicker";

const props = withDefaults(defineProps<ColorPickerRootProps>(), {
  defaultValue: "#000000",
  disableAnimation: false,
});
const emits = defineEmits<PopoverRootEmits>();
const model = defineModel<string>();

const forwarded = useForwardPropsEmits(
  reactiveOmit(
    props,
    "class",
    "defaultValue",
    "disableAnimation",
    "disabled",
    "modelValue",
    "withAlpha",
  ),
  emits,
);

const { color, hex, commitColor, commitHex } = useColorPickerModel(
  model,
  props.defaultValue,
  () => props.withAlpha,
);

provideColorPickerContext({
  color,
  hex,
  withAlpha: toRef(props, "withAlpha"),
  disabled: toRef(props, "disabled"),
  disableAnimation: toRef(props, "disableAnimation"),
  commitColor,
  commitHex,
});
</script>

<template>
  <Popover v-bind="forwarded">
    <div data-slot="color-picker" :class="cn(props.class)">
      <slot :hex="hex" :color="color" />
    </div>
  </Popover>
</template>
