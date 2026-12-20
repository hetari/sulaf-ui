<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { useElementSize } from "@vueuse/core";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();

const expanded = ref(false);

/** The first lines of the code, enough to recognise it. Matches Tailwind `max-h-28` (7rem). */
const collapsedHeightPx = 112;

const contentRef = useTemplateRef<HTMLElement>("content");
const { height: contentHeight } = useElementSize(contentRef);
const measureLayout = ref(import.meta.server);

onMounted(() => {
  measureLayout.value = true;
});

const clipMaxHeightPx = computed(() => {
  if (!measureLayout.value) return collapsedHeightPx;
  const full = Math.max(contentHeight.value, collapsedHeightPx);
  return expanded.value ? full : collapsedHeightPx;
});

function focusRevealedContent(root: HTMLElement) {
  const codeContent = root.querySelector<HTMLElement>('[data-slot="code-block-content"]');
  if (codeContent) {
    codeContent.focus();
    return;
  }
  const focusable = root.querySelector<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  );
  focusable?.focus();
}

function showCode() {
  expanded.value = true;
  nextTick(() => {
    const root = contentRef.value;
    if (root) focusRevealedContent(root);
  });
}
</script>

<template>
  <div :class="cn('relative', props.class)">
    <div
      :data-expanded="expanded ? 'true' : 'false'"
      :class="
        cn(
          'group/reveal relative overflow-hidden',
          'transition-[max-height] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
        )
      "
      :style="{ maxHeight: `${clipMaxHeightPx}px` }"
    >
      <div
        ref="content"
        tabindex="-1"
        :inert="!expanded"
        :class="
          !expanded &&
          'pointer-events-none select-none [&_[data-slot=code-block-copy-button]]:invisible'
        "
      >
        <slot />
      </div>

      <div
        :class="
          cn(
            'absolute inset-0 z-10 flex items-center justify-center',
            'bg-linear-to-t from-code via-code/60 to-transparent',
            'transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
            'group-data-[expanded=true]/reveal:delay-50',
            'group-data-[expanded=false]/reveal:delay-100',
            expanded ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100',
          )
        "
        :aria-hidden="expanded"
      >
        <Button
          variant="outline"
          size="sm"
          class="bg-background transition-[background-color,scale] duration-150 active:scale-[0.97] dark:bg-background dark:hover:bg-accent"
          :tabindex="expanded ? -1 : undefined"
          @click="showCode"
        >
          View code
        </Button>
      </div>
    </div>

    <div
      :class="
        cn(
          'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
          expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )
      "
    >
      <div class="min-h-0 overflow-hidden">
        <div
          :class="
            cn(
              'flex justify-center py-1',
              'transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none',
              expanded
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none -translate-y-1.5 opacity-0',
            )
          "
        >
          <Button
            variant="link"
            size="sm"
            class="text-muted-foreground"
            :tabindex="expanded ? 0 : -1"
            @click="expanded = false"
          >
            Hide code
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
:deep([data-docs-code]) {
  margin-top: 0;
}

:deep([data-docs-code] [data-reka-scroll-area-viewport]) {
  height: auto !important;
  max-height: inherit;
  min-width: 0;
}

@media (min-width: 768px) {
  :deep([data-docs-code]) {
    margin-left: 0 !important;
    margin-right: 0 !important;
  }
}
</style>
