<script setup lang="ts">
import { ref } from "vue";

import type { TourProps } from "../types";

const props = withDefaults(defineProps<TourProps>(), {
  modal: true,
  dismissible: true,
  autoScroll: true,
  disableAnimation: true,
});
const open = ref(false);

const steps = [
  {
    target: "#no-animation-analytics",
    title: "Analytics",
    text: "Track your numbers in real time.",
  },
  { target: "#no-animation-projects", title: "Projects", text: "Plan work and follow deadlines." },
  { target: "#no-animation-team", title: "Team", text: "Invite people and set their roles." },
];
</script>

<template>
  <div class="flex min-h-72 flex-col items-center justify-center gap-6">
    <div class="flex flex-col items-center gap-2 text-center">
      <h3 class="text-lg font-semibold">Your dashboard</h3>
      <p class="text-sm text-muted-foreground">Take a short tour of the main areas.</p>
    </div>
    <div class="grid w-full max-w-lg grid-cols-3 gap-3">
      <div id="no-animation-analytics" class="rounded-lg border bg-card p-4 text-center text-sm">
        Analytics
      </div>
      <div id="no-animation-projects" class="rounded-lg border bg-card p-4 text-center text-sm">
        Projects
      </div>
      <div id="no-animation-team" class="rounded-lg border bg-card p-4 text-center text-sm">
        Team
      </div>
    </div>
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
