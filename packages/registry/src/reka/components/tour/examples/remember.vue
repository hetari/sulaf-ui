<script setup lang="ts">
import { useStorage } from "@vueuse/core";
import { ref } from "vue";

import type { TourProps } from "../types";

const props = withDefaults(defineProps<TourProps>(), {
  modal: true,
  dismissible: true,
  autoScroll: true,
});
const open = ref(false);
// Store a flag, so the tour shows only once for each user.
const seen = useStorage("sulaf-tour-demo-seen", false);

const steps = [
  { target: "#remember-a", title: "One" },
  { target: "#remember-b", title: "Two" },
];

function finish() {
  seen.value = true;
}
</script>

<template>
  <div class="flex min-h-72 flex-col items-center justify-center gap-6">
    <div class="grid w-full max-w-lg grid-cols-2 gap-3">
      <div
        v-for="step in steps"
        :id="step.target.slice(1)"
        :key="step.target"
        class="rounded-lg border bg-card p-4 text-center text-sm"
      >
        {{ step.title }}
      </div>
    </div>
    <p class="text-sm text-muted-foreground">
      {{ seen ? "The tour is done. It will not show again." : "You have not seen the tour yet." }}
    </p>
    <div class="flex gap-2">
      <Button :disabled="seen" @click="open = true">Start tour</Button>
      <Button variant="outline" :disabled="!seen" @click="seen = false">Reset</Button>
    </div>
    <Tour v-bind="props" v-model:open="open" @complete="finish" @skip="finish">
      <TourSpotlight />
      <TourSpotlightRing />
      <TourStep v-for="step in steps" :key="step.target" :target="step.target">
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>{{ step.title }}</TourTitle>
          <TourDescription>The flag is saved with <code>useStorage</code>.</TourDescription>
        </TourHeader>
        <TourFooter>
          <TourSkip />
          <TourNext />
        </TourFooter>
      </TourStep>
    </Tour>
  </div>
</template>
