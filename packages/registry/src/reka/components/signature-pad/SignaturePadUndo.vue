<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

import { useSignaturePadContext } from "./context";
import type { SignaturePadUndoProps } from "./types";

const props = withDefaults(defineProps<SignaturePadUndoProps>(), {
  as: "button",
  variant: "ghost",
  size: "sm",
});

defineSlots<{
  /** Replaces the text. */
  default?: () => unknown;
}>();

const { paths, editable, undo } = useSignaturePadContext();
const inactive = computed(() => !editable.value || !paths.value.length);
</script>

<template>
  <!-- No native `disabled`: the button would lose keyboard focus when the pad empties. -->
  <Button
    :as="as"
    :as-child="asChild"
    :variant="variant"
    :size="size"
    type="button"
    :aria-disabled="inactive || undefined"
    data-slot="signature-pad-undo"
    :class="cn('aria-disabled:cursor-default aria-disabled:opacity-50', props.class)"
    @click="editable && undo()"
  >
    <slot>Undo</slot>
  </Button>
</template>
