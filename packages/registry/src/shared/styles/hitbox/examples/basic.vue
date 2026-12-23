<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    /** `sm` is 8px, `default` is 12px, `lg` is 16px. */
    size?: "sm" | "default" | "lg";
    /** Which sides grow. `s` and `e` follow the text direction. */
    side?: "all" | "x" | "y" | "t" | "b" | "s" | "e";
    /** Shows the extra area. */
    debug?: boolean;
  }>(),
  { size: "default", side: "all", debug: true },
);

// Whole class names, so Tailwind finds them in this file.
const sizes = { sm: "hitbox-sm", default: "", lg: "hitbox-lg" };
const sides = {
  all: "",
  x: "hitbox-x",
  y: "hitbox-y",
  t: "hitbox-t",
  b: "hitbox-b",
  s: "hitbox-s",
  e: "hitbox-e",
};

const classes = computed(() =>
  cn("hitbox", sizes[props.size], sides[props.side], props.debug && "hitbox-debug"),
);
</script>

<template>
  <Checkbox :class="classes" aria-label="Accept terms" />
</template>
