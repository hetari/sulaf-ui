<script setup lang="ts">
import { Loader2 } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { injectMediaPlayerContext } from "./context";
import type { MediaPlayerOverlayProps } from "./types";

const props = withDefaults(defineProps<MediaPlayerOverlayProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));
const player = injectMediaPlayerContext();
</script>

<template>
  <Primitive
    v-if="player.waiting.value && !player.error.value"
    v-bind="forwarded"
    role="status"
    aria-label="Loading"
    data-slot="media-player-loading"
    :class="
      cn('pointer-events-none absolute inset-0 z-[5] flex items-center justify-center', props.class)
    "
  >
    <slot>
      <span class="bg-background/75 rounded-full p-3 backdrop-blur-md">
        <Loader2 class="size-6 animate-spin motion-reduce:animate-none" />
      </span>
    </slot>
  </Primitive>
</template>
