<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import type { CursorNameProps } from "./types";

const props = defineProps<CursorNameProps>();
defineSlots<{
  /** The name of the person. */
  default?: () => unknown;
}>();
</script>

<template>
  <div data-slot="cursor-name" dir="auto" :class="cn('font-medium', props.class)">
    <slot />
  </div>
</template>
