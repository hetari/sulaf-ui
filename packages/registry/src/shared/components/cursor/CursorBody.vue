<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import type { CursorBodyProps } from "./types";

const props = defineProps<CursorBodyProps>();
defineSlots<{
  /** The name and the message. */
  default?: () => unknown;
}>();

// The text is white below a relative luminance (`y`) of 0.179 and black above it: one of the two
// always reaches 4.5:1 on an opaque color. A limit on OKLCH lightness drops to 4:1 for some colors.
</script>

<template>
  <div
    data-slot="cursor-body"
    :class="
      cn(
        'ms-3.5 flex w-max max-w-56 flex-col rounded-xl bg-(--cursor-color) py-1 ps-2.5 pe-3 text-xs wrap-break-word text-[color(from_var(--cursor-color)_xyz_calc(clamp(0,(0.179-y)*1000,1)*0.9505)_clamp(0,(0.179-y)*1000,1)_calc(clamp(0,(0.179-y)*1000,1)*1.089))] shadow-sm has-data-[slot=cursor-message]:rounded-ss-sm',
        props.class,
      )
    "
  >
    <slot />
  </div>
</template>
