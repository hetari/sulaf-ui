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
  { target: "#progress-a", title: "Profile", text: "Add a photo and a name." },
  { target: "#progress-b", title: "Billing", text: "Choose a plan." },
  { target: "#progress-c", title: "Invite", text: "Add your team." },
];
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
    <Tour v-slot="{ value, total }" v-bind="props" v-model:open="open">
      <TourSpotlight />
      <TourSpotlightRing />
      <TourStep v-for="step in steps" :key="step.target" :target="step.target">
        <TourArrow />
        <TourClose />
        <TourHeader>
          <Badge variant="secondary" class="w-fit">Setup</Badge>
          <TourTitle>{{ step.title }}</TourTitle>
          <TourDescription>{{ step.text }}</TourDescription>
        </TourHeader>
        <Progress :model-value="((value + 1) / total) * 100" class="h-1" />
        <TourFooter>
          <TourStepCounter v-slot="{ current, total: count }">
            Step {{ current }} of {{ count }}
          </TourStepCounter>
          <div class="flex gap-2">
            <TourPrev />
            <TourNext />
          </div>
        </TourFooter>
      </TourStep>
    </Tour>
  </div>
</template>
