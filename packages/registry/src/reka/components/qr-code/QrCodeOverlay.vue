<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { injectQrCodeContext } from "./context";
import type { QrCodeOverlayProps } from "./types";

const props = defineProps<QrCodeOverlayProps>();
const delegated = reactiveOmit(props, "class");

const { root, count, logo } = injectQrCodeContext();

/** The cleared square, as a part of the whole frame. */
const width = computed(() =>
  count.value ? `${(logo.value.width / (count.value + root.margin * 2)) * 100}%` : "0%",
);
</script>

<template>
  <Primitive
    v-bind="delegated"
    data-slot="qr-code-overlay"
    :class="
      cn(
        'absolute inset-0 m-auto flex items-center justify-center p-1 [&>img]:size-full [&>img]:object-contain [&>svg]:size-full',
        props.class,
      )
    "
    :style="{ width, height: width }"
  >
    <slot />
  </Primitive>
</template>
