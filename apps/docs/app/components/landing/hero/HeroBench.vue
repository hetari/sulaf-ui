<script setup lang="ts">
import { CodeXmlIcon } from "@lucide/vue";
import CreditCardDemo from "@sulaf/registry/reka/components/credit-card/examples/basic.vue";
import MiniCalendarDemo from "@sulaf/registry/reka/components/mini-calendar/examples/basic.vue";
import SignaturePadDemo from "@sulaf/registry/reka/components/signature-pad/examples/basic.vue";
import { useElementSize } from "@vueuse/core";
import { ConfigProvider } from "reka-ui";
import type { Component } from "vue";

import HeroCuttingQueue from "./HeroCuttingQueue.vue";

type BenchItem = {
  name: string;
  title: string;
  category: string;
  demo: Component;
  caption: string;
  props?: Record<string, unknown>;
  /** Its place on a wide page. */
  place: string;
  clientOnly?: boolean;
};

// On a wide page the tiles fill a board of 12 columns and 6 rows.
const ITEMS: BenchItem[] = [
  {
    name: "credit-card",
    place: "xl:col-span-5 xl:col-start-1 xl:row-span-3 xl:row-start-1",
    title: "Credit Card",
    category: "data-display",
    demo: CreditCardDemo,
    caption: "Deposit for order 218",
    props: { name: "Nour Haddad" },
  },
  {
    name: "sortable",
    place: "xl:col-span-5 xl:col-start-1 xl:row-span-3 xl:row-start-4",
    title: "Sortable",
    category: "layout",
    demo: HeroCuttingQueue,
    caption: "Cutting queue, drag to reorder",
  },
  {
    name: "signature-pad",
    place: "xl:col-span-7 xl:col-start-6 xl:row-span-3 xl:row-start-1",
    title: "Signature Pad",
    category: "inputs",
    demo: SignaturePadDemo,
    caption: "Sign for the pickup",
  },
  {
    name: "mini-calendar",
    place: "xl:col-span-7 xl:col-start-6 xl:row-span-3 xl:row-start-4",
    title: "Mini Calendar",
    category: "date-time",
    demo: MiniCalendarDemo,
    caption: "Next fitting",
    props: { days: 5 },
    clientOnly: true,
  },
];

const active = shallowRef("credit-card");
const rtl = shallowRef(false);
const dir = computed(() => (rtl.value ? "rtl" : "ltr"));
const switchId = useId();

const shown = shallowRef<BenchItem>();
const sheetOpen = shallowRef(false);

let hoverTimer: ReturnType<typeof setTimeout> | undefined;
function hover(event: PointerEvent, name: string) {
  if (event.pointerType !== "mouse") return;
  clearTimeout(hoverTimer);
  hoverTimer = setTimeout(() => (active.value = name), 120);
}
const unhover = () => clearTimeout(hoverTimer);
onScopeDispose(unhover);

function showCode(item: BenchItem) {
  shown.value = item;
  sheetOpen.value = true;
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="site-card flex flex-col gap-1 p-1 md:flex-row md:items-center">
      <LandingCommand :item="`reka/${active}`" accent class="md:flex-1" />
      <div class="flex items-center gap-2 rounded-3xl bg-muted/60 px-4 py-3.5">
        <Switch :id="switchId" v-model="rtl" />
        <Label :for="switchId" class="whitespace-nowrap">Right to left</Label>
      </div>
    </div>

    <ConfigProvider :dir="dir">
      <div :dir="dir">
        <ul
          aria-label="Components to try"
          class="grid gap-4 sm:grid-cols-2 xl:grid-cols-12 xl:grid-rows-[repeat(6,7.5rem)]"
        >
          <!-- Point at, press or focus a tile, and the command above installs that component. -->
          <li
            v-for="item in ITEMS"
            :key="item.name"
            :data-active="active === item.name || undefined"
            class="group/card site-card flex min-w-0 flex-col gap-1 p-3"
            :class="item.place"
            @pointerenter="hover($event, item.name)"
            @pointerleave="unhover"
            @pointerdown.capture="active = item.name"
            @focusin="active = item.name"
          >
            <div
              class="flex min-h-40 min-w-0 flex-1 flex-col items-center justify-center gap-3 xl:min-h-0"
            >
              <p dir="auto" class="text-center text-xs text-muted-foreground">
                {{ item.caption }}
              </p>
              <div class="flex w-full min-w-0 justify-center">
                <ClientOnly v-if="item.clientOnly">
                  <component :is="item.demo" v-bind="item.props" />
                  <template #fallback><div class="h-16" /></template>
                </ClientOnly>
                <component :is="item.demo" v-else v-bind="item.props" />
              </div>
            </div>
            <div class="flex items-center justify-between gap-2 ps-2">
              <NuxtLink
                :to="`/docs/components/${item.category}/${item.name}`"
                class="truncate rounded-sm py-1 text-sm text-muted-foreground underline-offset-4 outline-none group-data-active/card:text-brand-text hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {{ item.title }}
              </NuxtLink>
              <Button
                variant="ghost"
                size="sm"
                class="text-muted-foreground"
                :aria-label="`View code of ${item.title}`"
                @click="showCode(item)"
              >
                <CodeXmlIcon />
                <span>View code</span>
              </Button>
            </div>
          </li>
        </ul>
      </div>
    </ConfigProvider>

    <Sheet v-model:open="sheetOpen">
      <SheetContent v-if="shown" class="w-full gap-0 sm:max-w-2xl">
        <SheetHeader class="pe-12">
          <SheetTitle>{{ shown.title }}</SheetTitle>
          <SheetDescription>
            The basic example of this component.
            <NuxtLink
              :to="`/docs/components/${shown.category}/${shown.name}`"
              class="text-brand-text underline underline-offset-4"
              >See all examples and props</NuxtLink
            >
          </SheetDescription>
        </SheetHeader>
        <div class="min-h-0 flex-1 overflow-y-auto px-4 pb-4 [&_.docs-scroll-area-root]:max-h-none">
          <Suspense>
            <ComponentSource :key="shown.name" :name="`${shown.name}/basic`" :revealable="false" />
            <template #fallback>
              <Skeleton class="h-72 w-full rounded-lg" />
            </template>
          </Suspense>
        </div>
      </SheetContent>
    </Sheet>
  </div>
</template>
