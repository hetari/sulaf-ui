<script setup lang="ts">
import type {
  HeatmapLegendProps,
  HeatmapMotionProps,
  HeatmapWeekdaysProps,
} from "@sulaf/registry/reka/components/contribution-heatmap";
import { formatDate } from "@vueuse/core";

type DemoProps = HeatmapWeekdaysProps & HeatmapMotionProps & HeatmapLegendProps;

const props = withDefaults(defineProps<DemoProps>(), {
  disableAnimation: true,
  label: "Hover a day or a swatch",
});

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
const startDate = daysAgo(51 * 7);
</script>

<template>
  <Heatmap
    :data="data"
    :start-date="startDate"
    :end-date="endDate"
    :disable-animation="props.disableAnimation"
  >
    <HeatmapHeader>
      <span class="text-sm font-semibold">Contribution activity</span>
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
