<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import type { CursorMessageProps } from "./types";

const props = defineProps<CursorMessageProps>();
defineSlots<{
  /** What the person says. */
  default?: () => unknown;
}>();
</script>

<template>
  <div data-slot="cursor-message" dir="auto" :class="cn('text-sm', props.class)">
    <slot />
  </div>
</template>
