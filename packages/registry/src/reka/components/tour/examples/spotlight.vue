<script setup lang="ts">
import { ref } from "vue";

import type { TourProps } from "../types";

const props = withDefaults(defineProps<TourProps>(), {
  modal: true,
  dismissible: true,
  autoScroll: true,
  spotlightPadding: 10,
});
const open = ref(false);
const current = ref(0);

const steps = [
  {
    target: "#spotlight-a",
    title: "Glow",
    text: "A thick ring with a soft glow.",
    ring: "ring-4 ring-primary/60 shadow-[0_0_24px_4px] shadow-primary/40",
  },
  {
    target: "#spotlight-b",
    title: "Pulse",
    text: "The ring pulses to draw the eye.",
    ring: "ring-2 ring-primary",
    pulse: true,
  },
];
</script>

<template>
  <div class="flex min-h-72 flex-col items-center justify-center gap-6">
    <div class="grid w-full max-w-lg grid-cols-2 gap-3">
      <div id="spotlight-a" class="rounded-lg border bg-card p-4 text-center text-sm">Glow</div>
      <div id="spotlight-b" class="rounded-lg border bg-card p-4 text-center text-sm">Pulse</div>
    </div>
    <Button @click="open = true">Start tour</Button>
    <Tour v-bind="props" v-model:open="open" v-model:value="current">
      <TourSpotlight class="bg-black/70 backdrop-blur-[2px]" />
      <TourSpotlightRing
        :class="[
          'rounded-xl',
          steps[current]?.ring,
          steps[current]?.pulse && !props.disableAnimation && 'motion-safe:animate-pulse',
        ]"
      />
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
