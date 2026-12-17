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
  <div class="flex flex-col items-center gap-6">
    <div id="scroll-top" class="rounded-lg border bg-card p-4 text-center text-sm">
      Top of the page
    </div>
    <Button @click="open = true">Start tour</Button>
    <div class="h-[110vh] w-px bg-border" aria-hidden="true" />
    <div id="scroll-bottom" class="rounded-lg border bg-card p-4 text-center text-sm">
      Far below the fold
    </div>
    <Tour v-bind="props" v-model:open="open">
      <TourSpotlight />
      <TourSpotlightRing />
      <TourStep target="#scroll-top">
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>Top</TourTitle>
          <TourDescription>The next target is far below. The page scrolls to it.</TourDescription>
        </TourHeader>
        <TourFooter>
          <TourStepCounter class="sm:me-auto sm:self-center" />
          <div class="flex gap-2">
            <TourPrev />
            <TourNext />
          </div>
        </TourFooter>
      </TourStep>
      <TourStep target="#scroll-bottom" side="top">
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>Bottom</TourTitle>
          <TourDescription
            >With reduced motion on, the page jumps instead of gliding.</TourDescription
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
    </Tour>
  </div>
</template>
