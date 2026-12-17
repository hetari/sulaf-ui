<script setup lang="ts">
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
  { target: "#controlled-analytics", title: "Analytics", text: "Track your numbers in real time." },
  { target: "#controlled-projects", title: "Projects", text: "Plan work and follow deadlines." },
  { target: "#controlled-team", title: "Team", text: "Invite people and set their roles." },
];

function start(index: number) {
  step.value = index;
  open.value = true;
}
</script>

<template>
  <div class="flex min-h-72 flex-col items-center justify-center gap-6">
    <div class="flex flex-col items-center gap-2 text-center">
      <h3 id="controlled-title" class="text-lg font-semibold">Your dashboard</h3>
      <p class="text-sm text-muted-foreground">Take a short tour of the main areas.</p>
    </div>
    <div class="grid w-full max-w-lg grid-cols-3 gap-3">
      <div id="controlled-analytics" class="rounded-lg border bg-card p-4 text-center text-sm">
        Analytics
      </div>
      <div id="controlled-projects" class="rounded-lg border bg-card p-4 text-center text-sm">
        Projects
      </div>
      <div id="controlled-team" class="rounded-lg border bg-card p-4 text-center text-sm">Team</div>
    </div>
    <div class="flex flex-wrap justify-center gap-2">
      <Button
        v-for="(item, index) in steps"
        :key="item.target"
        variant="outline"
        @click="start(index)"
      >
        Start at {{ item.title }}
      </Button>
    </div>
    <p class="text-sm text-muted-foreground">
      Open: <code>{{ open }}</code
      >. Step: <code>{{ step }}</code
      >.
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
