<script setup lang="ts">
import { RefreshCw, SlidersHorizontal } from "@lucide/vue";
import { useMediaQuery } from "@vueuse/core";
import { cn } from "cn";
import { type Transition, motion, useReducedMotion } from "motion-v";
import type { Component, HTMLAttributes } from "vue";

import type { ControlValue } from "~/lib/preview-controls";

const {
  component,
  componentName,
  resolvedPath,
  class: className,
  hideCode = false,
  chromeLessOnMobile = false,
  align = "center",
  customize = false,
  replay = false,
  values,
} = defineProps<{
  component: Component;
  componentName: string;
  resolvedPath: string | null;
  class?: HTMLAttributes["class"];
  hideCode?: boolean;
  chromeLessOnMobile?: boolean;
  align?: "center" | "start" | "end";
  customize?: boolean;
  replay?: boolean;
  values?: Record<string, ControlValue>;
}>();

const rerunKey = shallowRef(0);
const isMobile = useMediaQuery("(max-width: 767px)");
const reduceMotion = useReducedMotion();
const panelId = useId();
const stageRef = useTemplateRef<HTMLElement>("stage");
useOwnIds(stageRef);

const { usePreviewControls } = await import("~/composables/usePreviewControls");
const {
  controls,
  controlsOpen,
  customized,
  hasControls,
  props,
  resetControls,
  setControl,
  toggleControlsPanel,
} = await usePreviewControls({ enabled: customize, resolvedPath, values });

const showControlsButton = computed(() => customize && hasControls.value);
const showToolbar = computed(() => replay || showControlsButton.value);

const PANEL_WIDTH_PX = 250;

/** Enter 200ms, leave 140ms, both ease out. */
const PANEL_OPEN_TRANSITION: Transition = { duration: 0.2, ease: "easeOut" };

const PANEL_CLOSE_TRANSITION: Transition = { duration: 0.14, ease: "easeOut" };

const PANEL_REDUCE_TRANSITION: Transition = { duration: 0.2, ease: "easeOut" };

const panelShellAnimate = computed(() => {
  const open = controlsOpen.value;

  // Desktop: flex `md:self-stretch` owns height — % height on the shell resolves to 0 here,
  // and animating height to 0 on close would stick as inline style when opening.
  return {
    width: open ? PANEL_WIDTH_PX : 0,
    opacity: open ? 1 : 0,
  };
});

const panelShellTransition = computed(() => {
  if (reduceMotion.value) {
    return { ...PANEL_REDUCE_TRANSITION, duration: 0 };
  }
  return controlsOpen.value ? PANEL_OPEN_TRANSITION : PANEL_CLOSE_TRANSITION;
});

const panelBodyAnimate = computed(() => {
  const open = controlsOpen.value;
  if (reduceMotion.value) {
    return { opacity: open ? 1 : 0, x: 0 };
  }
  return {
    opacity: open ? 1 : 0,
    x: open ? 0 : 10,
  };
});

const panelBodyTransition = computed(() =>
  reduceMotion.value ? PANEL_REDUCE_TRANSITION : panelShellTransition.value,
);

const controlsButton = useTemplateRef("controlsButton");

// The drawer covers the bottom half, so the demo moves to the top to stay in view.
watch(controlsOpen, (open) => {
  if (!open || !isMobile.value) return;
  stageRef.value?.scrollIntoView({
    block: "start",
    behavior: reduceMotion.value ? "auto" : "smooth",
  });
});

// The demo stays usable while the drawer is open. Only another preview closes it.
function keepDrawerOpen(event: CustomEvent<{ originalEvent: Event }>) {
  const preview = (event.detail.originalEvent.target as Element).closest('[data-slot="preview"]');
  if (!preview || preview.contains(stageRef.value)) event.preventDefault();
}

// The button is not a `DrawerTrigger`, so the drawer cannot return focus to it.
function focusControlsButton(event: Event) {
  event.preventDefault();
  controlsButton.value?.$el.focus({ preventScroll: true });
}

function replayPreview() {
  rerunKey.value += 1;
}
</script>

<template>
  <div
    ref="previewFrame"
    :class="
      cn(
        'not-prose my-6 flex flex-col rounded-xl border bg-background text-foreground first:mt-0',
        className,
      )
    "
  >
    <div data-slot="preview" class="relative flex min-w-0 flex-col md:flex-row md:items-stretch">
      <div
        ref="stage"
        data-slot="preview-stage"
        :class="
          cn(
            'relative flex min-w-0 scroll-mt-(--header-height) flex-col md:flex-1',
            chromeLessOnMobile && 'max-sm:min-h-0',
          )
        "
      >
        <div
          :key="rerunKey"
          :class="
            cn(
              'flex min-h-100 w-full min-w-0 justify-center px-6 py-14 sm:p-10',
              align === 'end' ? 'items-end' : align === 'start' ? 'items-start' : 'items-center',
              chromeLessOnMobile && 'max-sm:min-h-0 max-sm:py-8',
            )
          "
        >
          <component :is="component" v-bind="props" />
        </div>

        <div v-if="showToolbar" class="absolute top-3 right-3 z-10 flex items-center gap-2">
          <Button
            v-if="replay"
            type="button"
            variant="ghost"
            size="icon"
            class="size-8 rounded-lg bg-accent text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Replay"
            title="Replay"
            @click="replayPreview"
          >
            <RefreshCw class="size-3.5" />
          </Button>
          <Button
            v-if="showControlsButton"
            ref="controlsButton"
            type="button"
            variant="ghost"
            size="icon"
            :class="
              cn(
                'size-8 rounded-lg bg-accent text-muted-foreground hover:bg-accent hover:text-foreground',
                controlsOpen && 'text-foreground',
              )
            "
            :aria-expanded="controlsOpen"
            :aria-controls="panelId"
            aria-label="Controls"
            title="Controls"
            @click="toggleControlsPanel()"
          >
            <SlidersHorizontal class="size-3.5" />
          </Button>
        </div>
      </div>

      <Drawer v-if="showControlsButton && isMobile" v-model:open="controlsOpen" :modal="false">
        <DrawerContent
          class="border-t pb-[env(safe-area-inset-bottom)] shadow-lg data-[swipe-direction=down]:h-[50dvh]"
          @interact-outside="keepDrawerOpen"
          @close-auto-focus="focusControlsButton"
        >
          <DrawerTitle class="sr-only">Controls</DrawerTitle>
          <DrawerDescription class="sr-only">Change the props of the demo.</DrawerDescription>
          <div :id="panelId" class="flex min-h-0 flex-1 flex-col p-1.5">
            <PreviewControlsPanel
              v-if="controls"
              :panel-id="panelId"
              :controls="controls"
              show-reset
              @change="setControl"
              @reset="resetControls"
            />
          </div>
        </DrawerContent>
      </Drawer>

      <motion.div
        v-else-if="showControlsButton"
        :id="panelId"
        data-slot="preview-controls"
        :data-state="controlsOpen ? 'open' : 'closed'"
        :class="cn('relative w-0 shrink-0 overflow-hidden opacity-0 md:min-h-0 md:self-stretch')"
        :initial="false"
        :animate="panelShellAnimate"
        :transition="panelShellTransition"
        :inert="!controlsOpen"
      >
        <motion.div
          class="absolute inset-0 left-0 flex min-h-0 flex-col p-1.5 md:w-62.5 md:pl-0"
          :initial="false"
          :animate="panelBodyAnimate"
          :transition="panelBodyTransition"
        >
          <PreviewControlsPanel
            v-if="controls"
            :panel-id="panelId"
            :controls="controls"
            show-reset
            @change="setControl"
            @reset="resetControls"
          />
        </motion.div>
      </motion.div>
    </div>

    <div
      v-if="!hideCode"
      data-slot="preview-code"
      class="overflow-hidden rounded-b-[calc(var(--radius-xl)-1px)] border-t bg-code **:data-docs-code:m-0! **:data-docs-code:rounded-none **:data-docs-code:border-0 **:data-docs-code:bg-code"
    >
      <slot :customized="customized" />
    </div>
  </div>
</template>
