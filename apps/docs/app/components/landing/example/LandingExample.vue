<script setup lang="ts">
import { RotateCcwIcon } from "@lucide/vue";
import {
  useDocumentVisibility,
  useIntersectionObserver,
  usePreferredReducedMotion,
} from "@vueuse/core";

import type { StoreArea } from "./data";
import LiveExample from "./LiveExample.vue";

/** A store dashboard that plays itself, over and over. */

const STEPS: { area: StoreArea; text: string }[] = [
  { area: "orders", text: "A new order comes in, goes to packing, then out of the door." },
  { area: "stats", text: "The month’s numbers and the goal ring move with it." },
  { area: "products", text: "Socks are restocked, and a cap joins the list." },
  { area: "upload", text: "The cap gets its photo." },
  { area: "date", text: "It goes on sale in two days." },
];

const PARTS = [
  { name: "Data grid", path: "data-display/data-grid" },
  { name: "Kanban", path: "layout/kanban" },
  { name: "Date field", path: "date-time/date-field" },
];

const app = useTemplateRef("app");

/* The tour: a list of beats. Each one waits, then changes the state of the app. */

type Beat = { step: number; wait: number; run?: () => unknown };

const BEATS: Beat[] = [
  { step: 0, wait: 1400, run: () => app.value?.newOrder() },
  { step: 0, wait: 1400, run: () => app.value?.move("packing") },
  { step: 0, wait: 1600, run: () => app.value?.move("shipped") },
  { step: 0, wait: 2000 },
  { step: 1, wait: 3200 },
  { step: 2, wait: 1200, run: () => app.value?.restock() },
  { step: 2, wait: 1200, run: () => app.value?.addProduct() },
  { step: 2, wait: 1600 },
  { step: 3, wait: 1000, run: () => app.value?.attach() },
  { step: 3, wait: 2800 },
  { step: 4, wait: 1200, run: () => app.value?.schedule() },
  { step: 4, wait: 2600 },
];

/** Each run is a new app, with the data as it was. */
const run = shallowRef(0);
const cursor = shallowRef(0);
const step = shallowRef<number>();
/** The visitor used the app. The tour waits until it has left the screen. */
const takenOver = shallowRef(false);
const reducedMotion = usePreferredReducedMotion();

const stage = useTemplateRef<HTMLElement>("stage");
const inView = shallowRef(false);
// The tour runs while enough of the app is in view.
useIntersectionObserver(
  stage,
  ([entry]) => {
    inView.value = entry?.isIntersecting ?? false;
  },
  { threshold: 0.3 },
);
/** Any part of the app on the screen. */
const onScreen = shallowRef(false);
useIntersectionObserver(stage, (entries) => {
  onScreen.value = entries.at(-1)?.isIntersecting ?? false;
});

function restart() {
  run.value++;
  cursor.value = 0;
  step.value = undefined;
  takenOver.value = false;
}

watch(onScreen, (visible) => {
  if (!visible && takenOver.value) restart();
});

const visibility = useDocumentVisibility();
const running = computed(
  () =>
    !takenOver.value &&
    inView.value &&
    visibility.value === "visible" &&
    reducedMotion.value !== "reduce",
);

// Leaving the screen drops the timer. Coming back waits for the same beat again.
watch([running, cursor], ([isRunning, index], _, onCleanup) => {
  const beat = BEATS[index];
  if (!isRunning || !beat) return;
  step.value = beat.step;
  const timer = setTimeout(() => {
    beat.run?.();
    if (index + 1 < BEATS.length) cursor.value = index + 1;
    else restart();
  }, beat.wait);
  onCleanup(() => clearTimeout(timer));
});

function takeOver() {
  takenOver.value = true;
}

// A finger that scrolls the page is not a touch of the app. A tap ends with `pointerup`.
function onPointerDown(event: PointerEvent) {
  if (event.pointerType !== "touch") takeOver();
}

const current = computed(() =>
  takenOver.value || step.value === undefined ? undefined : STEPS[step.value],
);

const note = computed(() => {
  if (takenOver.value) return "The dashboard is yours. Drag an order, edit a price, pick a day.";
  return current.value?.text ?? "Follow a day in the store, or just use the dashboard.";
});
</script>

<template>
  <section aria-labelledby="landing-example" class="flex flex-col gap-8 md:gap-10">
    <LandingHeading id="landing-example">A store dashboard</LandingHeading>

    <div class="flex min-w-0 flex-col gap-3">
      <div class="site-card flex items-center gap-4 px-5 py-3">
        <!-- Room for the longest note on a phone, so the app below never moves. -->
        <p class="min-h-21 flex-1 content-center text-lg leading-[1.55] text-pretty sm:min-h-8">
          {{ note }}
        </p>
        <p v-if="current" class="text-xs text-muted-foreground tabular-nums">
          Step {{ (step ?? 0) + 1 }} of {{ STEPS.length }}
        </p>
        <Transition
          enter-active-class="motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out"
          enter-from-class="translate-y-2 opacity-0"
        >
          <Button
            v-if="takenOver && reducedMotion !== 'reduce'"
            variant="secondary"
            size="sm"
            class="h-8 shrink-0 pointer-coarse:h-11"
            @click="restart"
          >
            <RotateCcwIcon
              aria-hidden="true"
              class="motion-safe:animate-in motion-safe:duration-700 motion-safe:spin-in-180"
            />
            <span class="max-sm:sr-only">Replay</span>
          </Button>
        </Transition>
      </div>

      <div
        ref="stage"
        class="min-w-0"
        @pointerdown.capture="onPointerDown"
        @pointerup.capture="takeOver"
        @keydown.capture="takeOver"
        @drop.capture="takeOver"
      >
        <LiveExample :key="run" ref="app" :active="current?.area" />
      </div>
      <ul aria-label="Components in the dashboard" class="flex flex-wrap gap-x-6 gap-y-1 px-2">
        <li v-for="part in PARTS" :key="part.path">
          <NuxtLink
            :to="`/docs/components/${part.path}`"
            class="inline-block rounded-sm py-2 text-brand-text underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {{ part.name }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
