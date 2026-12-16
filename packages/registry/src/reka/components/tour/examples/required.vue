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
    <div class="grid w-full max-w-lg grid-cols-2 gap-3">
      <div id="required-terms" class="rounded-lg border bg-card p-4 text-center text-sm">Terms</div>
      <div id="required-privacy" class="rounded-lg border bg-card p-4 text-center text-sm">
        Privacy
      </div>
    </div>
    <Button @click="open = true">Start tour</Button>
    <Tour v-bind="props" v-model:open="open">
      <TourSpotlight />
      <TourSpotlightRing />
      <TourStep target="#required-terms" required>
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>Read the terms</TourTitle>
          <TourDescription
            >This step is required. Skip, close, Escape and a click outside do
            nothing.</TourDescription
          >
        </TourHeader>
        <TourFooter>
          <TourSkip />
          <TourNext />
        </TourFooter>
      </TourStep>
      <TourStep target="#required-privacy">
        <TourArrow />
        <TourClose />
        <TourHeader>
          <TourTitle>Privacy</TourTitle>
          <TourDescription>This step is optional. You can skip it.</TourDescription>
        </TourHeader>
        <TourFooter>
          <TourSkip />
          <TourNext />
        </TourFooter>
      </TourStep>
    </Tour>
  </div>
</template>
