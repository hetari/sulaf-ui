<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import type { CursorPointerProps } from "./types";

const props = defineProps<CursorPointerProps>();

// The tip of the path is at the corner of the box, so it lands on `x` and `y`.
</script>

<template>
  <svg
    data-slot="cursor-pointer"
    aria-hidden="true"
    viewBox="0 0 20 20"
    :class="cn('size-4 shrink-0 fill-(--cursor-color) drop-shadow-sm', props.class)"
  >
    <path
      d="M19.438 6.716 1.115.05A.832.832 0 0 0 .05 1.116L6.712 19.45a.834.834 0 0 0 1.557.025l3.198-8 7.995-3.2a.833.833 0 0 0 0-1.559h-.024Z"
    />
  </svg>
</template>
