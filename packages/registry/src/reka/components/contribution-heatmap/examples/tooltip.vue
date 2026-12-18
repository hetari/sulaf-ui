<script setup lang="ts">
import type {
  HeatmapCellProp,
  HeatmapMotionProps,
  HeatmapWeekdaysProps,
} from "@sulaf/registry/reka/components/contribution-heatmap";
import { formatDate } from "@vueuse/core";
import { shallowRef } from "vue";

type DemoProps = HeatmapWeekdaysProps &
  HeatmapMotionProps & {
    /** Theme color of the cells. */
    color?: "primary" | "chart-1" | "chart-2" | "chart-3" | "destructive";
    title?: string;
    /** What one count is, in plural. */
    unit?: string;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  color: "primary",
  title: "Tasks",
  unit: "tasks",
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

// Counts from 0 to 14.
const data = Object.fromEntries(
  Array.from({ length: 366 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return [formatDate(date, "YYYY-MM-DD"), Math.floor(Math.abs(Math.sin(i * 5)) * 15)];
  }),
);

const selected = shallowRef<HeatmapCellProp>();
</script>

<template>
  <div class="flex w-full flex-col items-center gap-4">
    <Heatmap
      :disable-animation="props.disableAnimation"
      :palette="palettes[props.color]"
      :data="data"
      :start-date="startDate"
      :end-date="endDate"
      @click:cell="selected = $event"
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
                  <div class="flex items-center gap-2">
                    <Badge variant="secondary">{{ cell.contributions }} {{ props.unit }}</Badge>
                    <span>{{ cell.weekdayLabel }}, {{ cell.dateLabel }}</span>
                  </div>
                </template>
              </HeatmapCell>
            </HeatmapRow>
          </HeatmapGrid>
        </HeatmapMain>
      </HeatmapContent>

      <HeatmapFooter>
        <HeatmapLegend />
      </HeatmapFooter>
    </Heatmap>

    <p aria-live="polite" class="text-sm text-muted-foreground">
      <template v-if="selected">
        {{ selected.dateLabel }}: {{ selected.contributions }} {{ props.unit }}
      </template>
      <template v-else>Select a day to see it here.</template>
    </p>
  </div>
</template>
