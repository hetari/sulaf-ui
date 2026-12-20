<script setup lang="ts">
import { TITLES, format, ringOf } from "./data";
import type { Order, Orders, StoreArea } from "./data";

const props = defineProps<{ orders: Orders; active?: StoreArea }>();

const allOrders = computed(() => Object.values(props.orders).flat());
const recent = computed(() =>
  allOrders.value.toSorted((a, b) => Number(b.id) - Number(a.id)).slice(0, 4),
);
const statusOf = (order: Order) =>
  TITLES[
    Object.keys(props.orders).find((column) => props.orders[column]?.includes(order)) ?? "new"
  ];

/* Numbers. The month before the latest orders, plus those orders. */

const revenue = computed(() => 8240 + allOrders.value.reduce((sum, order) => sum + order.total, 0));
const count = computed(() => 121 + allOrders.value.length);
const GOAL = 10_000;
const goal = computed(() => Math.min(100, Math.round((revenue.value / GOAL) * 100)));

const STATS = computed(() => [
  { label: "Revenue", value: format.format(revenue.value), note: "12% over November" },
  { label: "Orders", value: String(count.value), note: "9 still to ship" },
  { label: "Average order", value: format.format(revenue.value / count.value), note: "This month" },
]);

const WEEK = [
  { day: "Mon", sales: 46 },
  { day: "Tue", sales: 58 },
  { day: "Wed", sales: 41 },
  { day: "Thu", sales: 72 },
  { day: "Fri", sales: 88 },
  { day: "Sat", sales: 64 },
  { day: "Sun", sales: 95 },
];
</script>

<template>
  <div class="flex flex-col gap-3">
    <dl
      data-area="stats"
      :class="ringOf(active, 'stats')"
      class="grid gap-3 rounded-2xl outline-2 transition-[outline-color] duration-200 sm:grid-cols-3"
    >
      <div v-for="stat in STATS" :key="stat.label" class="rounded-2xl bg-muted/40 p-4">
        <dt class="text-xs text-muted-foreground">{{ stat.label }}</dt>
        <dd class="text-2xl font-medium tracking-[-0.02em] tabular-nums">{{ stat.value }}</dd>
        <dd class="text-xs text-muted-foreground">{{ stat.note }}</dd>
      </div>
    </dl>

    <div class="grid gap-3 md:grid-cols-[minmax(0,1fr)_14rem]">
      <div class="flex flex-col gap-3 rounded-2xl bg-muted/40 p-4">
        <p class="text-sm font-medium">Sales this week</p>
        <ul class="flex h-36 items-stretch gap-2">
          <li v-for="bar in WEEK" :key="bar.day" class="flex flex-1 flex-col gap-1">
            <div class="flex flex-1 items-end">
              <div
                class="w-full rounded-md"
                :class="bar.day === 'Sun' ? 'bg-foreground/50' : 'bg-foreground/15'"
                :style="{ height: `${bar.sales}%` }"
              />
            </div>
            <span class="text-center text-xs text-muted-foreground">{{ bar.day }}</span>
            <span class="sr-only">{{ bar.sales }} sales</span>
          </li>
        </ul>
      </div>
      <div class="flex flex-col items-center justify-center gap-2 rounded-2xl bg-muted/40 p-4">
        <CircularProgress
          :model-value="goal"
          :max="100"
          :size="104"
          :thickness="8"
          aria-label="Monthly goal"
        >
          <CircularProgressIndicator>
            <CircularProgressTrack />
            <CircularProgressRange />
          </CircularProgressIndicator>
          <CircularProgressValueText class="text-lg" />
        </CircularProgress>
        <p class="text-xs text-muted-foreground">of a {{ format.format(GOAL) }} month</p>
      </div>
    </div>

    <div class="rounded-2xl bg-muted/40 p-4">
      <p class="text-sm font-medium">Latest orders</p>
      <ul class="mt-1">
        <li v-for="order in recent" :key="order.id" class="flex items-center gap-3 py-1.5">
          <span class="text-xs text-muted-foreground tabular-nums">{{ order.id }}</span>
          <span class="min-w-0 flex-1 truncate">{{ order.customer }}</span>
          <span class="text-xs text-muted-foreground">{{ statusOf(order) }}</span>
          <span class="w-12 text-end tabular-nums">{{ format.format(order.total) }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
