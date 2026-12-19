<script setup lang="ts">
import type { SignaturePadProps } from "@sulaf/registry/reka/components/signature-pad";
import type { Color } from "reka-ui";
import { colorToString } from "reka-ui";
import { computed } from "vue";

const props = withDefaults(
  defineProps<
    Omit<SignaturePadProps, "penColor" | "backgroundColor"> & {
      penColor?: string | Color;
      backgroundColor?: string | Color;
    }
  >(),
  { format: "png", size: 4, thinning: 0.5, smoothing: 0.5, streamline: 0.5 },
);

const text = (color: string | Color | undefined) =>
  color && typeof color !== "string" ? colorToString(color) : color;
const pad = computed(() => ({
  ...props,
  penColor: text(props.penColor),
  backgroundColor: text(props.backgroundColor),
}));
</script>

<template>
  <SignaturePad v-bind="pad" class="max-w-md" />
</template>
