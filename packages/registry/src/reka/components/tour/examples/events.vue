<script setup lang="ts">
import { ref } from "vue";

import type { TourProps } from "../types";

const props = withDefaults(defineProps<TourProps>(), {
  modal: true,
  dismissible: true,
  autoScroll: true,
});
const open = ref(false);
const log = ref<string[]>([]);

const steps = [
  { target: "#events-a", title: "One" },
  { target: "#events-b", title: "Two" },
  { target: "#events-c", title: "Three" },
];

function add(message: string) {
  log.value = [message, ...log.value].slice(0, 5);
}
</script>

<template>
  <div class="flex min-h-72 flex-col items-center justify-center gap-6">
    <div class="grid w-full max-w-lg grid-cols-3 gap-3">
      <div
        v-for="step in steps"
        :id="step.target.slice(1)"
        :key="step.target"
        class="rounded-lg border bg-card p-4 text-center text-sm"
      >
        {{ step.title }}
      </div>
    </div>
    <Button @click="open = true">Start tour</Button>
    <ul class="min-h-24 w-full max-w-lg text-sm text-muted-foreground" aria-live="polite">
      <li v-for="(entry, index) in log" :key="index">{{ entry }}</li>
    </ul>
    <Tour v-bind="props" v-model:open="open" @complete="add('complete')" @skip="add('skip')">
      <TourSpotlight />
      <TourSpotlightRing />
      <TourStep
        v-for="step in steps"
        :key="step.target"
        :target="step.target"
        @enter="add(`enter ${step.title}`)"
        @leave="add(`leave ${step.title}`)"
      >
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>{{ step.title }}</TourTitle>
          <TourDescription>Watch the log under the button.</TourDescription>
        </TourHeader>
        <TourFooter>
          <TourSkip />
          <div class="flex gap-2">
            <TourPrev />
            <TourNext />
          </div>
        </TourFooter>
      </TourStep>
    </Tour>
  </div>
</template>
