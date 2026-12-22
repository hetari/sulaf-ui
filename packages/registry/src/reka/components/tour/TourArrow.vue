<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";
import type { CSSProperties } from "vue";

import { useTourStepContext } from "./context";
import type { TourArrowProps } from "./types";

const props = withDefaults(defineProps<TourArrowProps>(), { width: 10, height: 5 });

const step = useTourStepContext();

const OPPOSITE = { top: "bottom", right: "left", bottom: "top", left: "right" } as const;
const ORIGIN = { top: "", right: "0 0", bottom: "center 0", left: "100% 0" } as const;
const TRANSFORM = {
  top: "translateY(100%)",
  right: "translateY(50%) rotate(90deg) translateX(-50%)",
  bottom: "rotate(180deg)",
  left: "translateY(50%) rotate(-90deg) translateX(50%)",
} as const;

const style = computed<CSSProperties>(() => {
  const side = step.side.value;
  const { arrowX, arrowY } = step;
  return {
    position: "absolute" as const,
    left: arrowX.value != null ? `${arrowX.value}px` : undefined,
    top: arrowY.value != null ? `${arrowY.value}px` : undefined,
    [OPPOSITE[side]]: 0,
    transformOrigin: ORIGIN[side],
    transform: TRANSFORM[side],
    visibility: step.hideArrow.value ? ("hidden" as const) : undefined,
  };
});
</script>

<template>
  <span
    v-if="!step.centered.value"
    :ref="(el) => (step.arrowEl.value = el as HTMLElement | null)"
    data-slot="tour-arrow"
    :style="style"
  >
    <svg
      viewBox="0 0 30 10"
      preserveAspectRatio="none"
      aria-hidden="true"
      :width="props.width"
      :height="props.height"
      :class="cn('block fill-popover stroke-foreground/10', props.class)"
    >
      <polygon points="0,0 30,0 15,10" />
    </svg>
  </span>
</template>
