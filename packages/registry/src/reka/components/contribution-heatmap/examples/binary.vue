<script setup lang="ts">
import type {
  HeatmapMotionProps,
  HeatmapWeekdaysProps,
} from "@sulaf/registry/reka/components/contribution-heatmap";
import { formatDate } from "@vueuse/core";

type DemoProps = HeatmapWeekdaysProps &
  HeatmapMotionProps & {
    /** Theme color of the cells. */
    color?: "primary" | "chart-1" | "chart-2" | "chart-3" | "destructive";
    title?: string;
    /** Word for a day with activity. */
    activeLabel?: string;
    /** Word for a day without activity. */
    inactiveLabel?: string;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  color: "primary",
  title: "Daily check-ins",
  activeLabel: "Active",
  inactiveLabel: "Inactive",
});

const palettes: Record<NonNullable<DemoProps["color"]>, string[]> = {
  primary: ["bg-muted", "bg-primary"],
  "chart-1": ["bg-muted", "bg-chart-1"],
  "chart-2": ["bg-muted", "bg-chart-2"],
  "chart-3": ["bg-muted", "bg-chart-3"],
  destructive: ["bg-muted", "bg-destructive"],
};

const startDate = new Date();
startDate.setFullYear(startDate.getFullYear() - 1);
const endDate = new Date();

// 1 on about one day in three.
const data = Object.fromEntries(
  Array.from({ length: 366 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return [formatDate(date, "YYYY-MM-DD"), Math.abs(Math.sin(i * 7)) > 0.85 ? 1 : 0];
  }),
);
</script>

<template>
  <Heatmap
    :disable-animation="props.disableAnimation"
    :palette="palettes[props.color]"
    :data="data"
    :start-date="startDate"
    :end-date="endDate"
    :thresholds="[0, 1]"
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
            <HeatmapCell v-for="cell in row" :key="cell.key" :cell="cell">
              <template #tooltip>
                {{ cell.contributions ? props.activeLabel : props.inactiveLabel }} on
                {{ cell.dateLabel }}
              </template>
            </HeatmapCell>
          </HeatmapRow>
        </HeatmapGrid>
      </HeatmapMain>
    </HeatmapContent>

    <HeatmapFooter>
      <HeatmapLegend>
        <template #before>
          <span class="me-1 text-[10px]">{{ props.inactiveLabel }}</span>
        </template>
        <template #after>
          <span class="ms-1 text-[10px]">{{ props.activeLabel }}</span>
        </template>
      </HeatmapLegend>
    </HeatmapFooter>
  </Heatmap>
</template>
