<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import { useCardGroupContext } from "./context";
import { space } from "./space";

defineProps<{ count: number }>();

const group = useCardGroupContext();
</script>

<template>
  <!-- The front of the wallet. It sits over the lower half of the cards and follows the last one. -->
  <div
    data-slot="card-group-pocket"
    aria-hidden="true"
    :class="
      cn(
        '-mx-3 flex h-1/2 translate-y-[calc(var(--offset)*var(--space)*1px+0.75rem)] justify-center self-end rounded-t-lg rounded-b-3xl ring-1 ring-foreground/10 forced-colors:outline-1 forced-colors:outline-solid bg-muted p-2 shadow-[0_-8px_24px_-12px] shadow-foreground/25 [grid-area:1/1]',
        space(group),
        !group.disableAnimation &&
          'ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[translate] motion-safe:duration-240',
      )
    "
    :style="{ '--offset': (count - 1) / 2, zIndex: count }"
  >
    <div class="size-full rounded-t-md rounded-b-2xl border border-dashed border-foreground/20" />
  </div>
</template>
