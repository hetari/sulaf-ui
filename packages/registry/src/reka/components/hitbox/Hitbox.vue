<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import type { HitboxProps } from "./types";
import { hitboxVariants } from "./variants";

const props = withDefaults(defineProps<HitboxProps>(), {
  as: "div",
  size: "default",
  position: "all",
  radius: "none",
  debug: false,
});

const sizes: Record<string, string> = { sm: "8px", default: "12px", lg: "16px" };
const size = computed(() => sizes[props.size] ?? props.size);
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="hitbox"
    :class="
      cn(
        hitboxVariants({ position: props.position, radius: props.radius, debug: props.debug }),
        props.class,
      )
    "
    :style="{ '--hitbox-size': size }"
  >
    <slot />
  </Primitive>
</template>
