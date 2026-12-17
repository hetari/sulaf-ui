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
            'fixed z-50 flex w-max max-w-[calc(100%-2rem)] gap-2 rounded-lg border bg-popover text-popover-foreground shadow-lg outline-none',
            'motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0',
            'motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0',
            props.side === 'top'
              ? 'data-[state=closed]:slide-out-to-top-4 data-[state=open]:slide-in-from-top-4'
              : 'data-[state=closed]:slide-out-to-bottom-4 data-[state=open]:slide-in-from-bottom-4',
            props.orientation === 'vertical'
              ? 'flex-col items-stretch px-1.5 py-2'
              : 'flex-row flex-wrap items-center px-2 py-1.5',
            props.class,
          )
        "
      >
        <slot />
      </ToolbarRoot>
    </Presence>
  </Teleport>
</template>
