<script setup lang="ts">
import { Star } from "@lucide/vue";
import { useLocalStorage, useTimeoutFn } from "@vueuse/core";

import { siteConfig } from "~/lib/siteConfig";

/** Time on the site before the dialog shows. */
const SHOW_AFTER = 30_000;
const HOUR = 60 * 60 * 1000;
/** How long "Maybe later" hides it. */
const LATER = HOUR;
/** How long the close button, Escape or a click outside hides it. */
const CLOSED = 7 * 24 * HOUR;
/** Lets the dialog land before the bar fills. */
const FILL_AFTER = 300;

/** `done` is set by the star link, and never asks again. */
const answer = useLocalStorage(
  "sulaf:star-prompt",
  { done: false, hiddenUntil: 0 },
  { mergeDefaults: true },
);

const { stars } = useRepoStars();
const due = shallowRef(false);

const delay = shallowRef(SHOW_AFTER);
const { start } = useTimeoutFn(() => (due.value = true), delay, { immediate: false });

function schedule() {
  if (answer.value.done) return;
  delay.value = Math.max(SHOW_AFTER, answer.value.hiddenUntil - Date.now());
  start();
}
onMounted(schedule);

const open = shallowRef(false);
const progress = shallowRef(0);
/** The next 100 up to 1,000, then the next 1,000. */
const goal = computed(() => {
  const count = stars.value ?? 0;
  const step = count < 1000 ? 100 : 1000;
  return (Math.floor(count / step) + 1) * step;
});

const { start: fill } = useTimeoutFn(
  () => (progress.value = ((stars.value ?? 0) / goal.value) * 100),
  FILL_AFTER,
  { immediate: false },
);

// A failed request leaves `stars` empty, so the dialog waits for another visit.
watch([due, stars], ([isDue, count]) => {
  if (!isDue || count === null) return;
  open.value = true;
  fill();
});

function hide(duration: number) {
  answer.value = { ...answer.value, hiddenUntil: Date.now() + duration };
  due.value = false;
  open.value = false;
  schedule();
}

function starred() {
  answer.value = { ...answer.value, done: true };
  open.value = false;
}
</script>

<template>
  <Dialog :open="open" @update:open="(value) => !value && hide(CLOSED)">
    <DialogContent class="gap-0 overflow-hidden p-0 sm:max-w-md">
      <div class="flex flex-col gap-5 p-6">
        <DialogHeader class="text-start">
          <DialogTitle class="text-xl text-balance">
            Help us reach {{ goal.toLocaleString("en") }} stars
          </DialogTitle>
          <DialogDescription class="text-pretty">
            If Sulaf saved you time, a star on GitHub only takes a moment and helps other developers
            find it.
          </DialogDescription>
        </DialogHeader>

        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2 text-sm">
            <GitHubStars
              :value="stars ?? 0"
              :delay="0.3"
              class="flex items-center gap-2 font-semibold"
            >
              <GitHubStarsParticles class="overflow-visible">
                <GitHubStarsIcon color="var(--warning)" />
              </GitHubStarsParticles>
              <GitHubStarsNumber :format="{}" />
            </GitHubStars>
            <span class="text-muted-foreground tabular-nums">
              {{ (goal - (stars ?? 0)).toLocaleString("en") }} to go
            </span>
          </div>
          <div class="relative">
            <Progress
              :model-value="progress"
              aria-label="Stars toward the goal"
              class="bg-muted *:data-[slot=progress-indicator]:hidden"
            />
            <div
              aria-hidden="true"
              class="absolute inset-y-0 inset-s-0 overflow-hidden rounded-full bg-linear-to-r from-amber-500 to-yellow-400 transition-[width] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              :style="{ width: `${progress}%` }"
            >
              <span
                class="fill-shine absolute inset-y-0 inset-s-0 w-1/3 bg-linear-to-r from-transparent via-white/60 to-transparent motion-reduce:hidden"
              />
            </div>
            <Star
              aria-hidden="true"
              class="absolute top-1/2 size-4.5 -translate-x-1/2 -translate-y-1/2 fill-yellow-400 text-amber-500 drop-shadow-[0_0_6px_var(--color-yellow-400)] transition-[inset-inline-start] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              :style="{ insetInlineStart: `${progress}%` }"
            />
          </div>
        </div>
      </div>

      <DialogFooter class="flex-row justify-end bg-muted/60 px-6 py-4">
        <Button variant="ghost" @click="hide(LATER)">Maybe later</Button>
        <Button as-child>
          <a :href="siteConfig.links.github" target="_blank" rel="noreferrer" @click="starred">
            <GitHubStarsLogo class="size-4" />
            Star on GitHub
          </a>
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

<style scoped>
/* Timed from the reference: a 1.2s pass across the fill, then a 1.2s rest. */
.fill-shine {
  animation: fill-shine 2.4s ease-in-out 0.4s infinite both;
}

/* The band is a third of the fill, so 300% carries it just past the end. */
@keyframes fill-shine {
  from {
    transform: translateX(-100%);
  }
  50%,
  to {
    transform: translateX(300%);
  }
}
</style>
