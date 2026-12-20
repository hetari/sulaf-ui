<script setup lang="ts">
import { TITLES, format, ringOf } from "./data";
import type { Order, Orders, StoreArea } from "./data";

defineProps<{ active?: StoreArea }>();
const orders = defineModel<Orders>({ required: true });

const findOrder = (id: string | number) =>
  Object.values(orders.value)
    .flat()
    .find((order) => order.id === id);
</script>

<template>
  <div
    data-area="orders"
    :class="ringOf(active, 'orders')"
    class="rounded-xl outline-2 transition-[outline-color] duration-200"
  >
    <Kanban
      v-model="orders"
      :get-item-value="(order: Order) => order.id"
      :get-item-label="(order: Order) => order.customer"
      :get-column-label="(column: string) => TITLES[column] ?? column"
    >
      <KanbanBoard class="flex-col items-stretch gap-2 sm:flex-row">
        <KanbanColumn
          v-for="(list, column) in orders"
          :key="column"
          :value="String(column)"
          :data-column-name="column"
        >
          <p class="flex justify-between px-2 py-1 text-sm font-medium">
            {{ TITLES[column] }}
            <span class="text-muted-foreground tabular-nums">{{ list.length }}</span>
          </p>
          <KanbanItem
            v-for="order in list"
            :key="order.id"
            :value="order.id"
            :data-order="order.id"
            class="rounded-xl bg-background p-3 shadow-xs dark:bg-accent"
          >
            <p class="flex justify-between gap-2 text-sm font-medium">
              <span class="truncate">{{ order.customer }}</span>
              <span class="font-normal text-muted-foreground tabular-nums">{{ order.id }}</span>
            </p>
            <p class="flex justify-between gap-2 text-xs text-muted-foreground">
              <span class="truncate">{{ order.items }}</span>
              <span class="tabular-nums">{{ format.format(order.total) }}</span>
            </p>
          </KanbanItem>
        </KanbanColumn>
      </KanbanBoard>
      <KanbanOverlay v-slot="{ value }">
        <div class="rounded-xl border bg-popover p-3 text-sm shadow-lg">
          {{ findOrder(value)?.customer }}
        </div>
      </KanbanOverlay>
    </Kanban>
  </div>
</template>
