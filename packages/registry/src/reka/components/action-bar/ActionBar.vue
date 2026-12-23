<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, unrefElement, useLiveAnnouncer, useMounted } from "@vueuse/core";
import { motion } from "motion-v";
import { ToolbarRoot, injectConfigProviderContext, useForwardProps } from "reka-ui";
import { computed, toRef, useTemplateRef } from "vue";

import { provideActionBar } from "./context";
import type { ActionBarEmits, ActionBarProps } from "./types";
import { useActionBarDismiss } from "./useActionBarDismiss";
import { useActionBarMotion } from "./useActionBarMotion";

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
    "as",
    "asChild",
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

const { present, hidden, target, onAnimationComplete } = useActionBarMotion(
  open,
  () => props.side,
  () => props.disableAnimation,
);
// A bar that the server renders open shows at once, or it would stay hidden until hydration.
const serverRendered = props.disablePortal && open.value;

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
    <ToolbarRoot
      v-if="present"
      ref="bar"
      aria-label="Actions"
      v-bind="{ ...$attrs, ...forwarded }"
      as-child
      @focusin="onFocusin"
    >
      <motion.div
        :as="props.as"
        :as-child="props.asChild"
        data-slot="action-bar"
        :data-state="open ? 'open' : 'closed'"
        :data-side="props.side"
        :data-align="props.align"
        :data-orientation="props.orientation"
        :inert="!open || undefined"
        :style="position"
        :initial="props.disableAnimation || serverRendered ? false : hidden"
        :animate="target"
        :class="
          cn(
            'fixed z-50 flex w-max max-w-[calc(100%-2rem)] gap-2 rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/10 outline-none forced-colors:outline-1 forced-colors:outline-solid',
            // A closing bar must not take clicks.
            'data-[state=closed]:pointer-events-none',
            props.side === 'top' ? 'origin-top' : 'origin-bottom',
            props.orientation === 'vertical'
              ? 'flex-col items-stretch p-2'
              : 'flex-row flex-wrap items-center p-2',
            props.class,
          )
        "
        @animation-complete="onAnimationComplete"
      >
        <slot />
      </motion.div>
    </ToolbarRoot>
  </Teleport>
</template>
