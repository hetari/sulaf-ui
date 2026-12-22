<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import CursorBody from "./CursorBody.vue";
import CursorMessage from "./CursorMessage.vue";
import CursorName from "./CursorName.vue";
import CursorPointer from "./CursorPointer.vue";
import type { CursorProps } from "./types";

const props = withDefaults(defineProps<CursorProps>(), { color: "var(--primary)" });
defineSlots<{
  /** Your own parts, in place of the arrow and the tag. */
  default?: () => unknown;
}>();

// `x` and `y` are screen coordinates, so the box stays on the physical left in RTL too.
// The glide is short (150ms) and eases out, not in and out: each new position restarts it, and a
// slow start would trail behind a stream of positions.
</script>

<template>
  <div
    data-slot="cursor"
    dir="ltr"
    :class="
      cn(
        'pointer-events-none absolute z-50 flex w-max flex-col items-start transition-[translate] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] select-none motion-reduce:transition-none',
        props.disableAnimation && 'transition-none',
        props.class,
      )
    "
    :style="{ left: 0, top: 0, translate: `${x}px ${y}px`, '--cursor-color': color }"
  >
    <slot>
      <CursorPointer />
      <CursorBody v-if="name || message">
        <CursorName v-if="name">{{ name }}</CursorName>
        <CursorMessage v-if="message">{{ message }}</CursorMessage>
      </CursorBody>
    </slot>
  </div>
</template>
