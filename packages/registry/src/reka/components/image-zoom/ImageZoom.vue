<script setup lang="ts">
import { X } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { motion } from "motion-v";
import { FocusScope, injectConfigProviderContext } from "reka-ui";
import { computed, useTemplateRef } from "vue";

import { FADE_IN, FADE_OUT } from "./motion";
import type { ImageZoomEmits, ImageZoomProps } from "./types";
import { useImageZoom } from "./useImageZoom";

const props = withDefaults(defineProps<ImageZoomProps>(), {
  label: "Enlarged image",
  closeLabel: "Close",
});
const emit = defineEmits<ImageZoomEmits>();

defineSlots<{
  /** The image, SVG or diagram to show. It is this element that moves. */
  default?: () => unknown;
}>();

// `default: undefined` stops Vue from turning an absent boolean into `false`.
const model = defineModel<boolean | undefined>("open", { default: undefined });
// Without `v-model:open`, `defineModel` keeps the value itself.
const isOpen = computed({
  get: () => model.value ?? props.defaultOpen ?? false,
  set: (value) => (model.value = value),
});

function onEscape(event: KeyboardEvent) {
  emit("escapeKeyDown", event);
  if (event.defaultPrevented) return;
  event.preventDefault();
  isOpen.value = false;
}

const fade = computed(() => {
  if (props.disableAnimation) return { duration: 0 };
  return isOpen.value ? FADE_IN : FADE_OUT;
});

const config = injectConfigProviderContext(null);
const frame = useTemplateRef("frame");
const place = useTemplateRef("place");
const stage = useTemplateRef("stage");

const { mounted, lifted, gap } = useImageZoom({
  open: isOpen,
  frame,
  place,
  disableAnimation: () => props.disableAnimation,
});
</script>

<template>
  <button
    type="button"
    data-slot="image-zoom"
    :data-state="isOpen ? 'open' : 'closed'"
    aria-haspopup="dialog"
    :aria-expanded="isOpen"
    :class="
      cn(
        'block w-full cursor-zoom-in rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        props.class,
      )
    "
    @click="isOpen = true"
  >
    <span ref="place" data-slot="image-zoom-place" class="block" :style="gap">
      <!-- The same element moves into the view and back, so the image is never loaded twice. -->
      <Teleport :to="stage ?? 'body'" :disabled="!lifted || !stage">
        <span
          ref="frame"
          data-slot="image-zoom-frame"
          :class="
            cn('block *:block', lifted && 'absolute *:size-full! *:max-h-none! *:max-w-none!')
          "
        >
          <slot />
        </span>
      </Teleport>
    </span>
  </button>

  <Teleport v-if="mounted" :to="props.to ?? config?.teleportTo?.value ?? 'body'">
    <FocusScope trapped loop as-child>
      <!-- A click anywhere closes. The events stop here, so a dialog around the image stays. -->
      <div
        role="dialog"
        aria-modal="true"
        :aria-label="label"
        tabindex="-1"
        data-slot="image-zoom-content"
        :data-state="isOpen ? 'open' : 'closed'"
        :class="
          cn(
            'pointer-events-auto fixed inset-0 z-50 cursor-zoom-out outline-none',
            // While it leaves, clicks reach the page, so the image can be opened again.
            'data-[state=closed]:pointer-events-none',
            props.contentClass,
          )
        "
        @click.stop="isOpen = false"
        @pointerdown.stop
        @keydown.esc.stop="onEscape"
      >
        <motion.div
          data-slot="image-zoom-backdrop"
          class="absolute inset-0 bg-background/95"
          :initial="{ opacity: 0 }"
          :animate="{ opacity: isOpen ? 1 : 0 }"
          :transition="fade"
        />
        <div ref="stage" data-slot="image-zoom-stage" class="absolute inset-0" />
        <motion.div
          class="absolute end-4 top-4"
          :initial="{ opacity: 0 }"
          :animate="{ opacity: isOpen ? 1 : 0 }"
          :transition="fade"
        >
          <Button
            variant="secondary"
            size="icon"
            data-slot="image-zoom-close"
            :aria-label="closeLabel"
            class="rounded-full pointer-coarse:size-11"
          >
            <X />
          </Button>
        </motion.div>
      </div>
    </FocusScope>
  </Teleport>
</template>
