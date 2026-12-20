<script setup lang="ts">
import { Card } from "@sulaf/ui/components/ui/card";
import { TooltipProvider } from "@sulaf/ui/components/ui/tooltip";
import { cn } from "@sulaf/ui/lib/utils";
import { type HTMLAttributes, computed, ref, useId } from "vue";

import type { GitHubProfile } from "../../../shared/hooks/use-github";
import { provideHeatmapContext } from "./context";
import type { HeatmapEmits, HeatmapProps } from "./types";
import { useHeatmap } from "./useHeatmap";
import { useHeatmapTooltip } from "./useHeatmapTooltip";

const props = withDefaults(defineProps<HeatmapProps & { class?: HTMLAttributes["class"] }>(), {
  data: () => ({}),
  thresholds: () => [0, 1, 3, 5, 7],
  palette: () => ["bg-muted", "bg-primary/25", "bg-primary/50", "bg-primary/75", "bg-primary"],
});
const emits = defineEmits<HeatmapEmits>();

defineSlots<{
  default: (props: { githubProfile: GitHubProfile | null }) => unknown;
}>();

const { cells, totalContributions, isLoading, isError, profile } = useHeatmap({
  githubUsername: () => props.githubUsername,
  data: () => props.data,
  startDate: () => props.startDate,
  endDate: () => props.endDate,
  thresholds: () => props.thresholds,
});

const focusedKey = ref<string>();
const tabStop = computed(() =>
  cells.value.some((cell) => cell.key === focusedKey.value)
    ? focusedKey.value
    : cells.value[0]?.key,
);

const id = useId();
provideHeatmapContext({
  id,
  cells,
  totalContributions,
  isLoading,
  isError,
  thresholds: computed(() => props.thresholds),
  palette: computed(() => props.palette),
  disableAnimation: computed(() => Boolean(props.disableAnimation)),
  onCellClick: (cell) => emits("click:cell", cell),
  tabStop,
  setTabStop: (key) => (focusedKey.value = key),
  tooltip: useHeatmapTooltip(),
});
</script>

<template>
  <!--
    A group, not a region: a page can hold several heatmaps, and landmarks must have unique names.
    `aria-label` is the name when there is no HeatmapHeader.
  -->
  <Card
    data-slot="contribution-heatmap"
    role="group"
    aria-label="Contribution heatmap"
    :aria-labelledby="id"
    :aria-busy="isLoading || undefined"
    :class="
      cn(
        'bg-muted/20 w-fit max-w-full gap-0 overflow-hidden rounded-xl border-0 py-4 shadow-none',
        props.class,
      )
    "
  >
    <TooltipProvider :delay-duration="250">
      <slot :github-profile="profile" />
    </TooltipProvider>
  </Card>
</template>
