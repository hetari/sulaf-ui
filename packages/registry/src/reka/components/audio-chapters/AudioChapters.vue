<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { tryOnBeforeUnmount, watchImmediate } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import { formatAudioTime, injectAudioPlayerContext } from "../audio-player";
import type { AudioChaptersEmits, AudioChaptersProps } from "./types";

const props = withDefaults(defineProps<AudioChaptersProps>(), { as: "ol", label: "Chapters" });
const emit = defineEmits<AudioChaptersEmits>();
const player = injectAudioPlayerContext();

const sorted = computed(() => [...props.chapters].sort((a, b) => a.start - b.start));
watchImmediate(sorted, (chapters) => (player.markers.value = chapters));
tryOnBeforeUnmount(() => (player.markers.value = []));

const current = computed(
  () =>
    sorted.value.filter((chapter) => chapter.start <= player.currentTime.value + 0.01).length - 1,
);

function select(start: number) {
  if (player.status.value !== "ready") return;
  player.seek(start);
  player.play();
  emit("select", start);
}
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :aria-label="label"
    data-slot="audio-chapters"
    :class="cn('flex flex-col gap-1 empty:hidden', props.class)"
  >
    <li v-for="(chapter, index) in sorted" :key="chapter.start">
      <Button
        type="button"
        variant="ghost"
        :aria-disabled="player.status.value !== 'ready' || undefined"
        :aria-current="index === current ? 'true' : undefined"
        data-slot="audio-chapter"
        class="text-muted-foreground aria-[current]:bg-muted aria-[current]:text-foreground h-auto min-h-9 pointer-coarse:min-h-11 aria-disabled:opacity-50 w-full justify-start gap-3 py-2 text-start font-normal whitespace-normal"
        @click="select(chapter.start)"
      >
        <span class="min-w-12 shrink-0 tabular-nums" dir="ltr">
          {{ formatAudioTime(chapter.start) }}
        </span>
        <span class="min-w-0 flex-1 wrap-anywhere">{{ chapter.title }}</span>
      </Button>
    </li>
  </Primitive>
</template>
