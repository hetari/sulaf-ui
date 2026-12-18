<script setup lang="ts">
import type {
  HeatmapLegendProps,
  HeatmapMotionProps,
  HeatmapWeekdaysProps,
} from "@sulaf/registry/reka/components/contribution-heatmap";
import { formatDate } from "@vueuse/core";
import { computed } from "vue";

type DemoProps = HeatmapWeekdaysProps &
  HeatmapMotionProps &
  HeatmapLegendProps & {
    /** Theme color of the cells. */
    color?: "primary" | "chart-1" | "chart-2" | "chart-3" | "destructive";
    /** Days to show, in weeks. @preview min=4 max=53 step=1 */
    weeks?: number;
    title?: string;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  color: "primary",
  weeks: 52,
  label: "Commits, pull requests, and issues",
  title: "Contribution activity",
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

// The same numbers on the server and in the browser.
const random = (seed: number) => {
  const x = Math.sin(seed) * 100000;
  return x - Math.floor(x);
};

const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

const data = Object.fromEntries(
  Array.from({ length: 371 }, (_, i) => [
    formatDate(daysAgo(i), "YYYY-MM-DD"),
    random(i) > 0.4 ? Math.floor(random(i + 1) * 10) : 0,
  ]),
);

const endDate = new Date();
const startDate = computed(() => daysAgo((props.weeks - 1) * 7));
</script>

<template>
  <Heatmap
    :data="data"
    :start-date="startDate"
    :end-date="endDate"
    :disable-animation="props.disableAnimation"
    :palette="palettes[props.color]"
  >
    <HeatmapHeader>
      <span class="text-sm font-medium">{{ props.title }}</span>
    </HeatmapHeader>

    <HeatmapContent>
      <HeatmapMain>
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
