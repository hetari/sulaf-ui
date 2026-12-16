<script setup lang="ts">
import { onKeyStroke } from "@vueuse/core";
import { ref } from "vue";

import type { TourProps } from "../types";

const props = withDefaults(defineProps<TourProps>(), {
  modal: true,
  dismissible: true,
  autoScroll: true,
});
const open = ref(false);
const step = ref(0);

const steps = [
  { target: "#keyboard-a", title: "One", text: "Press the right arrow for the next step." },
  { target: "#keyboard-b", title: "Two", text: "Press the left arrow to go back." },
  { target: "#keyboard-c", title: "Three", text: "Press Escape to close." },
];

onKeyStroke("ArrowRight", () => open.value && step.value < steps.length - 1 && step.value++);
onKeyStroke("ArrowLeft", () => open.value && step.value > 0 && step.value--);
onKeyStroke("?", () => (open.value = true));
</script>

<template>
  <div class="flex min-h-72 flex-col items-center justify-center gap-6">
    <div class="grid w-full max-w-lg grid-cols-3 gap-3">
      <div
        v-for="item in steps"
        :id="item.target.slice(1)"
        :key="item.target"
        class="rounded-lg border bg-card p-4 text-center text-sm"
      >
        {{ item.title }}
      </div>
    </div>
    <p class="text-sm text-muted-foreground">
      Press <Kbd>?</Kbd> to start the tour. Use <Kbd>←</Kbd> and <Kbd>→</Kbd> to move.
    </p>
    <Tour v-bind="props" v-model:open="open" v-model:value="step">
      <TourSpotlight />
      <TourSpotlightRing />
      <TourStep v-for="item in steps" :key="item.target" :target="item.target">
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>{{ item.title }}</TourTitle>
          <TourDescription>{{ item.text }}</TourDescription>
        </TourHeader>
        <TourFooter>
          <TourStepCounter />
          <div class="flex gap-2">
            <TourPrev />
            <TourNext />
          </div>
        </TourFooter>
      </TourStep>
    </Tour>
  </div>
</template>
