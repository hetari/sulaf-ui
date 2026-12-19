<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, unrefElement, useLiveAnnouncer, useMounted } from "@vueuse/core";
import { Presence, ToolbarRoot, injectConfigProviderContext, useForwardProps } from "reka-ui";
import { computed, toRef, useTemplateRef } from "vue";

import { provideActionBar } from "./context";
import type { ActionBarEmits, ActionBarProps } from "./types";
import { useActionBarDismiss } from "./useActionBarDismiss";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ActionBarProps>(), {
  side: "bottom",
  align: "center",
  sideOffset: 16,
  alignOffset: 16,
  orientation: "horizontal",
  loop: true,
});
const emit = defineEmits<ActionBarEmits>();

const open = defineModel<boolean>("open", { default: false });

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "class",
    "open",
    "side",
    "align",
    "sideOffset",
    "alignOffset",
    "to",
    "disablePortal",
    "disableAnimation",
  ),
);

provideActionBar({
  orientation: toRef(() => props.orientation),
  close: () => (open.value = false),
});

// Same target as Reka portals.
const config = injectConfigProviderContext(null);
// The server has no element to move the bar to.
const mounted = useMounted();
const bar = useTemplateRef("bar");

const { onFocusin } = useActionBarDismiss(bar, open, (event) => {
  emit("escapeKeyDown", event);
  if (!event.defaultPrevented) open.value = false;
});

// Creates the live region early, so `ActionBarSelection` can announce as soon as it shows.
useLiveAnnouncer();

const position = computed(() => ({
  [props.side]: `calc(${props.sideOffset}px + env(safe-area-inset-${props.side}, 0px))`,
  ...(props.align === "center"
    ? { left: "50%", translate: "-50% 0" }
    : {
        [props.align === "start" ? "insetInlineStart" : "insetInlineEnd"]: `${props.alignOffset}px`,
      }),
}));
</script>

<template>
  <Teleport
    v-if="mounted || props.disablePortal"
    :to="props.to ?? config?.teleportTo?.value ?? 'body'"
    :disabled="props.disablePortal"
  >
    <Presence :present="open">
      <ToolbarRoot
        ref="bar"
        aria-label="Actions"
        v-bind="{ ...$attrs, ...forwarded }"
        data-slot="action-bar"
        :data-state="open ? 'open' : 'closed'"
        :data-side="props.side"
        :data-align="props.align"
        :data-orientation="props.orientation"
        :style="position"
        @focusin="onFocusin"
        :class="
          cn(
            'fixed z-50 flex w-max max-w-[calc(100%-2rem)] gap-2 rounded-xl border bg-popover text-popover-foreground shadow-lg outline-none',
            // A closing bar must not take clicks.
            'data-[state=closed]:pointer-events-none',
            !props.disableAnimation && [
              // Transitions, not keyframes: a bar that reopens while it leaves turns around in place.
              // With reduced motion only the fade stays.
              'transition-opacity duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:transition-[opacity,transform] motion-safe:duration-[150ms,240ms]',
              'starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150',
              // `Presence` waits only for keyframes. `step-end` holds these still, so they only time the exit.
              'data-[state=closed]:animate-[exit_150ms_step-end] data-[state=closed]:fade-out-0',
              props.side === 'top'
                ? 'origin-top motion-safe:starting:transform-[translateY(-1rem)_scale(0.97)] motion-safe:data-[state=closed]:transform-[translateY(-1rem)_scale(0.97)]'
                : 'origin-bottom motion-safe:starting:transform-[translateY(1rem)_scale(0.97)] motion-safe:data-[state=closed]:transform-[translateY(1rem)_scale(0.97)]',
            ],
            props.orientation === 'vertical'
              ? 'flex-col items-stretch p-2'
              : 'flex-row flex-wrap items-center p-2',
            props.class,
          )
        "
      >
        <slot />
      </ToolbarRoot>
    </Presence>
  </Teleport>
</template>
