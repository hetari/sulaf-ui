<script setup lang="ts">
import type {
  HeatmapMotionProps,
  HeatmapWeekdaysProps,
} from "@sulaf/registry/reka/components/contribution-heatmap";
import { formatDate } from "@vueuse/core";
import { computed } from "vue";

type DemoProps = HeatmapWeekdaysProps &
  HeatmapMotionProps & {
    /** Theme color of the cells. */
    color?: "primary" | "chart-1" | "chart-2" | "chart-3" | "destructive";
    /** Smallest count of level 2. @preview min=2 max=20 step=1 */
    medium?: number;
    /** Smallest count of level 3. @preview min=21 max=35 step=1 */
    high?: number;
    /** Smallest count of level 4. @preview min=36 max=50 step=1 */
    veryHigh?: number;
    title?: string;
    /** Text in the legend. */
    label?: string;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  color: "primary",
  medium: 11,
  high: 21,
  veryHigh: 41,
  title: "Custom thresholds",
  label: "The legend follows the thresholds",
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

const startDate = new Date();
startDate.setFullYear(startDate.getFullYear() - 1);
const endDate = new Date();

// Counts from 0 to 49.
const data = Object.fromEntries(
  Array.from({ length: 366 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return [formatDate(date, "YYYY-MM-DD"), Math.floor(Math.abs(Math.sin(i * 3)) * 50)];
  }),
);

const thresholds = computed(() => [0, 1, props.medium, props.high, props.veryHigh]);
</script>

<template>
  <Heatmap
    :disable-animation="props.disableAnimation"
    :palette="palettes[props.color]"
    :data="data"
    :start-date="startDate"
    :end-date="endDate"
    :thresholds="thresholds"
  >
    <HeatmapHeader>
      <span class="text-sm font-semibold">{{ props.title }}</span>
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
