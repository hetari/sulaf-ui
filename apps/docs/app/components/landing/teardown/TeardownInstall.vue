<script setup lang="ts">
import { useIntersectionObserver, usePreferredReducedMotion } from "@vueuse/core";

import LandingCommand from "../LandingCommand.vue";
import TeardownDial from "./TeardownDial.vue";
import type { SourceFile } from "./types";

const props = defineProps<{ files: SourceFile[] }>();
const model = defineModel<number[]>({ required: true });

const rtl = shallowRef(false);
const dir = computed(() => (rtl.value ? "rtl" : "ltr"));
const switchId = useId();

/*
 * `idle` shows everything, which is what the server, reduced motion and an old browser keep.
 * `waiting` hides the files until the reader arrives, then `run` drops them in.
 */
const state = shallowRef<"idle" | "waiting" | "run">("idle");
const stage = useTemplateRef<HTMLElement>("stage");
const reducedMotion = usePreferredReducedMotion();

onMounted(() => {
  const below = (stage.value?.getBoundingClientRect().top ?? 0) > window.innerHeight;
  if (below && reducedMotion.value !== "reduce" && "IntersectionObserver" in window) {
    state.value = "waiting";
  }
});

// The top margin also catches a jump that goes past the files.
useIntersectionObserver(
  stage,
  ([entry]) => {
    if (entry?.isIntersecting && state.value === "waiting") state.value = "run";
  },
  { rootMargin: "100000px 0px -30% 0px" },
);
</script>

<template>
  <section aria-labelledby="take-apart-install" class="flex flex-col gap-10">
    <div class="flex flex-col gap-3">
      <h2
        id="take-apart-install"
        class="text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-balance"
      >
        Now put it in your project
      </h2>
      <p class="max-w-[46ch] text-lg leading-[1.55] text-pretty text-muted-foreground">
        One command writes the files into your repo. After that,
        <span class="text-foreground">you edit them like any other component</span>.
      </p>
    </div>

    <div class="site-card min-w-0 p-3 lg:max-w-[48rem]">
      <LandingCommand item="reka/angle-slider" />
    </div>

    <div
      ref="stage"
      :data-state="state"
      :style="{ '--count': props.files.length }"
      class="stage grid items-start gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
    >
      <div v-if="props.files.length" class="site-card min-w-0 p-3">
        <div dir="ltr" class="rounded-2xl bg-muted/60 p-4 font-mono text-sm">
          <p class="text-muted-foreground">components/</p>
          <p class="ps-4">angle-slider/</p>
          <ul aria-label="Files that the command adds" class="ps-8">
            <li
              v-for="(file, index) in props.files"
              :key="file.name"
              :style="{ '--index': index }"
              class="file truncate py-0.5 text-muted-foreground"
            >
              {{ file.name }}
            </li>
          </ul>
        </div>
      </div>

      <div class="site-card min-w-0 p-3 md:mt-16">
        <div
          :dir="dir"
          class="flex min-h-88 flex-col items-center justify-center gap-4 rounded-2xl bg-muted/40 py-6"
        >
          <div class="dial">
            <TeardownDial v-model="model" :dir="dir" />
          </div>
          <p :lang="rtl ? 'ar' : 'en'" class="text-sm text-muted-foreground">
            {{ rtl ? "اسحب المقبض" : "Drag the thumb" }}
          </p>
        </div>
        <div class="flex items-center gap-2 px-2 pt-3 pb-1">
          <Switch :id="switchId" v-model="rtl" />
          <Label :for="switchId">Right to left</Label>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage[data-state="waiting"] .file,
.stage[data-state="waiting"] .dial :deep([data-slot^="angle-slider-"]) {
  opacity: 0;
}

/* Files first, one by one. Then the rail, the arc, the thumb and the number. */
.stage[data-state="run"] .file {
  animation: drop 240ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
  animation-delay: calc(var(--index) * 60ms);
}

.stage[data-state="run"] .dial :deep([data-slot^="angle-slider-"]) {
  animation: appear 240ms ease-out backwards;
  animation-delay: calc(var(--count) * 60ms);
}

.stage[data-state="run"] .dial :deep([data-slot="angle-slider-range"]) {
  animation-delay: calc(var(--count) * 60ms + 140ms);
}

.stage[data-state="run"] .dial :deep([data-slot="angle-slider-thumb"]) {
  animation-delay: calc(var(--count) * 60ms + 280ms);
}

.stage[data-state="run"] .dial :deep([data-slot="angle-slider-value"]) {
  animation-delay: calc(var(--count) * 60ms + 420ms);
}

@keyframes drop {
  from {
    opacity: 0;
    transform: translateY(-0.5rem);
  }
}

@keyframes appear {
  from {
    opacity: 0;
  }
}
</style>
