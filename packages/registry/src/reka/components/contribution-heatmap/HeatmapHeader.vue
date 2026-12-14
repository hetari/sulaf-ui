<script setup lang="ts">
import { CardHeader } from "@sulaf/ui/components/ui/card";
import { cn } from "@sulaf/ui/lib/utils";
import type { HTMLAttributes } from "vue";

import { injectHeatmapContext } from "./context";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();

const { id, totalContributions } = injectHeatmapContext();
</script>

<template>
  <CardHeader
    :id="id"
    data-slot="contribution-heatmap-header"
    :class="cn('flex flex-col sm:flex-row sm:items-center sm:justify-between', props.class)"
  >
    <slot :total-contributions="totalContributions" />
  </CardHeader>
</template>
