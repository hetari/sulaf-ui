<script setup lang="ts">
import { ref } from "vue";

import type { TourProps } from "../types";

const props = withDefaults(defineProps<TourProps>(), {
  modal: true,
  dismissible: true,
  autoScroll: true,
});
const open = ref(false);

const steps = [
  { target: "#placement-a", side: "top", align: "start", text: "side top, align start." },
  { target: "#placement-b", side: "right", align: "center", text: "side right, align center." },
  {
    target: "#placement-c",
    side: "bottom",
    align: "end",
    sideOffset: 32,
    text: "side bottom, align end, sideOffset 32.",
  },
  {
    target: "#placement-d",
    side: "left",
    align: "center",
    text: "side left. It flips if there is no room.",
  },
] as const;
</script>

<template>
  <div class="flex min-h-96 flex-col items-center justify-center gap-6">
    <div class="grid grid-cols-2 gap-x-48 gap-y-16">
      <div
        v-for="step in steps"
        :id="step.target.slice(1)"
        :key="step.target"
        class="rounded-lg border bg-card px-6 py-4 text-center text-sm"
      >
        {{ step.target.slice(-1).toUpperCase() }}
      </div>
    </div>
    <Button @click="open = true">Start tour</Button>
    <Tour v-bind="props" v-model:open="open">
      <TourSpotlight />
      <TourSpotlightRing />
      <TourStep
        v-for="step in steps"
        :key="step.target"
        :target="step.target"
        :side="step.side"
        :align="step.align"
        :side-offset="'sideOffset' in step ? step.sideOffset : undefined"
      >
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>Step {{ step.target.slice(-1).toUpperCase() }}</TourTitle>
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
