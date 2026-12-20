<script setup lang="ts">
import { ChartBarIcon, LayoutDashboardIcon, ShoppingBagIcon, TagIcon, User } from "@lucide/vue";

import type { Column, Order, Orders, StoreArea, View } from "./data";
import LiveExampleCustomers from "./LiveExampleCustomers.vue";
import LiveExampleOrders from "./LiveExampleOrders.vue";
import LiveExampleOverview from "./LiveExampleOverview.vue";
import LiveExampleProducts from "./LiveExampleProducts.vue";

/** An invented shop's back office, for the self-playing tour of the home page. */

const props = defineProps<{
  /** The panel the tour works in. */
  active?: StoreArea;
}>();

const NAV: { value: View; label: string; icon: Component }[] = [
  { value: "overview", label: "Overview", icon: LayoutDashboardIcon },
  { value: "orders", label: "Orders", icon: ShoppingBagIcon },
  { value: "products", label: "Products", icon: TagIcon },
  { value: "customers", label: "Customers", icon: User },
];
const VIEW_OF: Record<StoreArea, View> = {
  stats: "overview",
  orders: "orders",
  products: "products",
  upload: "products",
  date: "products",
};

const orders = ref<Orders>({
  new: [
    { id: "1041", customer: "Lina Haddad", items: "Linen shirt, 2", total: 118 },
    { id: "1040", customer: "Marco Bianchi", items: "Canvas tote", total: 34 },
  ],
  packing: [{ id: "1039", customer: "Aiko Tanaka", items: "Wool socks, 3", total: 42 }],
  shipped: [
    { id: "1038", customer: "Omar Said", items: "Field jacket", total: 164 },
    { id: "1037", customer: "Eva Novak", items: "Linen shirt", total: 59 },
  ],
});

const findOrder = (id: string) =>
  Object.values(orders.value)
    .flat()
    .find((order) => order.id === id);

/* Views */

const view = shallowRef<View>("overview");
const scroller = useTemplateRef<HTMLElement>("scroller");
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scrolls inside the app, never the page, until the element is in sight. */
function pan(selector: string) {
  const box = scroller.value;
  const target = box?.querySelector(selector);
  if (!box || !target) return;
  const frame = box.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  if (!rect.width) return;
  // The start of a panel that is larger than the frame matters more than its end.
  const past = (start: number, end: number, from: number, to: number) =>
    start < from ? start - from : end > to ? Math.min(end - to, start - from) : 0;
  box.scrollBy({
    left: past(rect.left, rect.right, frame.left, frame.right),
    top: past(rect.top, rect.bottom, frame.top, frame.bottom),
    behavior: reduced() ? "auto" : "smooth",
  });
}

watch(
  () => props.active,
  async (area) => {
    if (!area) return;
    view.value = VIEW_OF[area];
    await nextTick();
    pan(`[data-area="${area}"]`);
  },
);

/* What the tour can do. It changes state, and never sends events or moves focus. */

const NEXT = "1042";

function newOrder() {
  if (findOrder(NEXT)) return;
  const order = { id: NEXT, customer: "Noor Karim", items: "Field jacket", total: 164 };
  orders.value = { ...orders.value, new: [order, ...(orders.value.new ?? [])] };
}

/** Moves the new order, and slides its card from where it was. */
async function move(to: Column) {
  const card = () => scroller.value?.querySelector<HTMLElement>(`[data-order="${NEXT}"]`);
  const order = findOrder(NEXT);
  if (!order) return;
  const from = card()?.getBoundingClientRect();
  const without = (list: Order[] = []) => list.filter((item) => item !== order);
  const next: Orders = {
    new: without(orders.value.new),
    packing: without(orders.value.packing),
    shipped: without(orders.value.shipped),
  };
  next[to] = [order, ...(next[to] ?? [])];
  orders.value = next;
  await nextTick();

  const element = card();
  if (!element || !from?.width) return;
  const now = element.getBoundingClientRect();
  if (!reduced()) {
    element.animate(
      [{ translate: `${from.x - now.x}px ${from.y - now.y}px` }, { translate: "0 0" }],
      { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }
  pan(`[data-column-name="${to}"]`);
}

const products = useTemplateRef("products");

defineExpose({
  newOrder,
  move,
  restock: () => products.value?.restock(),
  addProduct: () => products.value?.addProduct(),
  attach: () => products.value?.attach(),
  schedule: () => products.value?.schedule(),
});
</script>

<template>
  <div
    class="site-card grid min-w-0 gap-3 p-3 lg:grid-cols-[12rem_minmax(0,1fr)]"
    role="group"
    aria-label="Northwind Goods, a demo store dashboard"
  >
    <div class="flex min-w-0 flex-col gap-3 rounded-2xl bg-muted/40 p-2">
      <div class="flex items-baseline justify-between gap-3 px-2 pt-1 lg:flex-col lg:gap-0">
        <p class="text-lg font-medium tracking-[-0.01em]">Northwind Goods</p>
        <p class="text-xs text-muted-foreground">An invented store</p>
      </div>
      <nav aria-label="Dashboard" class="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
        <Button
          v-for="item in NAV"
          :key="item.value"
          variant="ghost"
          :aria-current="view === item.value ? 'page' : undefined"
          class="h-9 shrink-0 justify-start gap-2 rounded-xl text-muted-foreground aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-xs pointer-coarse:h-11 dark:aria-[current=page]:bg-accent"
          @click="view = item.value"
        >
          <component :is="item.icon" aria-hidden="true" />
          {{ item.label }}
        </Button>
      </nav>
      <p class="mt-auto px-2 pb-1 text-xs text-muted-foreground max-lg:hidden">
        <ChartBarIcon aria-hidden="true" class="me-1 inline size-3.5" />
        December, so far
      </p>
    </div>

    <!-- One height for every view, so the page never moves while the tour changes them. -->
    <div ref="scroller" class="no-scrollbar h-[34rem] min-w-0 overflow-auto p-0.5">
      <LiveExampleOverview v-show="view === 'overview'" :orders="orders" :active="active" />
      <LiveExampleOrders v-show="view === 'orders'" v-model="orders" :active="active" />
      <LiveExampleProducts v-show="view === 'products'" ref="products" :active="active" />
      <LiveExampleCustomers v-show="view === 'customers'" />
    </div>
  </div>
</template>
