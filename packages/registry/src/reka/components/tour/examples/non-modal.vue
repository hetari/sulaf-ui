<script setup lang="ts">
import { ref } from "vue";

import type { TourProps } from "../types";

const props = withDefaults(defineProps<TourProps>(), {
  modal: false,
  dismissible: false,
  autoScroll: true,
});
const open = ref(false);
const clicks = ref(0);

const steps = [
  {
    target: "#non-modal-analytics",
    title: "Analytics",
    text: "The page stays active. Click the card.",
  },
  {
    target: "#non-modal-projects",
    title: "Projects",
    text: "Scroll and click while the tour is open.",
  },
  { target: "#non-modal-team", title: "Team", text: "Use Finish to close the tour." },
];
</script>

<template>
  <div class="flex min-h-72 flex-col items-center justify-center gap-6">
    <div class="grid w-full max-w-lg grid-cols-3 gap-3">
      <button
        v-for="step in steps"
        :id="step.target.slice(1)"
        :key="step.target"
        type="button"
        class="rounded-lg border bg-card p-4 text-sm outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
        @click="clicks++"
      >
        {{ step.title }}
      </button>
    </div>
    <p class="text-sm text-muted-foreground">Clicks on the cards: {{ clicks }}</p>
    <Button @click="open = true">Start tour</Button>
    <Tour v-bind="props" v-model:open="open">
      <TourSpotlight />
      <TourSpotlightRing />
      <TourStep v-for="step in steps" :key="step.target" :target="step.target">
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>{{ step.title }}</TourTitle>
          <TourDescription>{{ step.text }}</TourDescription>
        </TourHeader>
        <TourFooter>
          <TourStepCounter class="sm:me-auto sm:self-center" />
          <div class="flex gap-2">
            <TourPrev />
            <TourNext />
          </div>
        </TourFooter>
      </TourStep>
    </Tour>
  </div>
</template>
