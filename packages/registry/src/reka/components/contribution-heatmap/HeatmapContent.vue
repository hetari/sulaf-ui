<script setup lang="ts">
import { CardContent } from "@sulaf/ui/components/ui/card";
import { ScrollArea, ScrollBar } from "@sulaf/ui/components/ui/scroll-area";
import { cn } from "@sulaf/ui/lib/utils";
import type { HTMLAttributes } from "vue";

import { injectHeatmapContext } from "./context";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();

const { isLoading, isError, cells } = injectHeatmapContext();
</script>

<template>
  <CardContent data-slot="contribution-heatmap-content" :class="cn('p-0', props.class)">
    <ScrollArea>
      <div class="w-max min-w-full p-6">
        <slot :is-loading="isLoading" :is-error="isError" :cells="cells" />
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  </CardContent>
</template>
