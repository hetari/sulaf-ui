<script setup lang="ts">
import type {
  HeatmapMotionProps,
  HeatmapWeekdaysProps,
} from "@sulaf/registry/reka/components/contribution-heatmap";
import { refDebounced } from "@vueuse/core";
import { toRef } from "vue";

type DemoProps = HeatmapWeekdaysProps &
  HeatmapMotionProps & {
    /** Theme color of the cells. */
    color?: "primary" | "chart-1" | "chart-2" | "chart-3" | "destructive";
    username?: string;
    /** Text in the legend. */
    label?: string;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  color: "primary",
  username: "hetari",
  label: "Data from the GitHub API",
});

const palettes: Record<NonNullable<DemoProps["color"]>, string[]> = {
  primary: ["bg-muted", "bg-primary/25", "bg-primary/50", "bg-primary/75", "bg-primary"],
  "chart-1": ["bg-muted", "bg-chart-1/25", "bg-chart-1/50", "bg-chart-1/75", "bg-chart-1"],
  "chart-2": ["bg-muted", "bg-chart-2/25", "bg-chart-2/50", "bg-chart-2/75", "bg-chart-2"],
  "chart-3": ["bg-muted", "bg-chart-3/25", "bg-chart-3/50", "bg-chart-3/75", "bg-chart-3"],
  destructive: [
    "bg-muted",
    "bg-destructive/25",
    "bg-destructive/50",
    "bg-destructive/75",
    "bg-destructive",
  ],
};

// Wait for typing to stop. Without a token, GitHub allows 60 requests an hour.
const username = refDebounced(
  toRef(() => props.username),
  500,
);
</script>

<template>
  <Heatmap
    v-slot="{ githubProfile }"
    :disable-animation="props.disableAnimation"
    :github-username="username"
    :palette="palettes[props.color]"
  >
    <HeatmapHeader v-slot="{ totalContributions }" class="justify-start sm:justify-start">
      <div class="flex items-center gap-3">
        <img
          v-if="githubProfile"
          :src="githubProfile.avatar_url"
          alt=""
          class="size-10 rounded-full border border-border"
        />
        <div class="flex flex-col">
          <span class="text-sm font-semibold">
            GitHub activity of {{ githubProfile?.name || username }}
          </span>
          <span class="text-xs text-muted-foreground">
            {{ totalContributions.toLocaleString("en") }} contributions in the last year
          </span>
        </div>
      </div>
    </HeatmapHeader>

    <HeatmapContent v-slot="{ isLoading, isError }">
      <p v-if="isLoading" role="status" class="p-8 text-center text-sm text-muted-foreground">
        Loading GitHub activity...
      </p>
      <p v-else-if="isError" role="alert" class="p-8 text-center text-sm text-destructive">
        Could not load the GitHub activity of {{ username }}.
      </p>
      <HeatmapMain v-else>
        <HeatmapMonths />
        <HeatmapWeekdays :show-all="props.showAll" />
        <HeatmapGrid v-slot="{ cellGrid }">
          <HeatmapRow v-for="(row, i) in cellGrid" :key="i">
            <HeatmapCell v-for="cell in row" :key="cell.key" :cell="cell" />
          </HeatmapRow>
        </HeatmapGrid>
      </HeatmapMain>
    </HeatmapContent>

    <HeatmapFooter>
      <HeatmapLegend :label="props.label" />
    </HeatmapFooter>
  </Heatmap>
</template>
