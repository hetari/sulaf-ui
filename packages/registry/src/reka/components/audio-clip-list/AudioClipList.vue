<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";

import { AudioPlayer } from "../audio-player";
import AudioClip from "./AudioClip.vue";
import type { AudioClipListEmits, AudioClipListProps } from "./types";

const props = withDefaults(defineProps<AudioClipListProps>(), { as: "ul", label: "Clips" });
const emit = defineEmits<AudioClipListEmits>();
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :aria-label="label"
    data-slot="audio-clip-list"
    :class="cn('flex w-full flex-col gap-1 empty:hidden', props.class)"
  >
    <li v-for="clip in clips" :key="clip.id ?? clip.title">
      <AudioPlayer
        :src="clip.src"
        :title="clip.title"
        :disable-animation="disableAnimation"
        class="flex-row flex-wrap items-center bg-transparent p-2"
        @play="emit('play', clip)"
      >
        <AudioClip :clip="clip" :analyze="analyze" />
      </AudioPlayer>
    </li>
  </Primitive>
</template>
