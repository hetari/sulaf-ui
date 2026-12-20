<script setup lang="ts">
import { ref } from "vue";

import type { TourProps } from "../types";

const props = withDefaults(defineProps<TourProps>(), {
  modal: true,
  dismissible: true,
  autoScroll: true,
});
const open = ref(false);
</script>

<template>
  <div class="flex min-h-72 flex-col items-center justify-center gap-6">
    <div class="flex flex-col items-center gap-2 text-center">
      <h2 id="centered-title" class="text-lg font-semibold">Your dashboard</h2>
      <p class="text-sm text-muted-foreground">
        Steps with no target open in the middle of the screen.
      </p>
    </div>
    <Button @click="open = true">Start tour</Button>
    <Tour v-bind="props" v-model:open="open">
      <TourSpotlight />
      <TourSpotlightRing />
      <TourStep>
        <TourClose />
        <TourHeader>
          <TourTitle>Welcome</TourTitle>
          <TourDescription
            >This tour takes one minute. It shows you where things are.</TourDescription
          >
        </TourHeader>
        <TourFooter>
          <TourStepCounter class="sm:me-auto sm:self-center" />
          <div class="flex gap-2">
            <TourPrev />
            <TourNext />
          </div>
        </TourFooter>
      </TourStep>
      <TourStep target="#centered-title">
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>Your title</TourTitle>
          <TourDescription>This step points at an element.</TourDescription>
        </TourHeader>
        <TourFooter>
          <TourStepCounter class="sm:me-auto sm:self-center" />
          <div class="flex gap-2">
            <TourPrev />
            <TourNext />
          </div>
        </TourFooter>
      </TourStep>
      <TourStep>
        <TourClose />
        <TourHeader>
          <TourTitle>You are ready</TourTitle>
          <TourDescription>Press Finish to close the tour.</TourDescription>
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
