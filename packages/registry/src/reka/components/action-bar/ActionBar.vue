<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, unrefElement, useEventListener, useMounted, useVModel } from "@vueuse/core";
import { Presence, ToolbarRoot, useForwardProps } from "reka-ui";
import { computed, provide, toRef, useTemplateRef } from "vue";
import type { Ref } from "vue";

import { ACTION_BAR_KEY } from "./context";
import type { ActionBarEmits, ActionBarProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<ActionBarProps>(), {
  open: undefined,
  defaultOpen: false,
  side: "bottom",
  align: "center",
  sideOffset: 16,
  alignOffset: 0,
  orientation: "horizontal",
  loop: true,
  to: "body",
});
const emit = defineEmits<ActionBarEmits>();

const open = useVModel(props, "open", emit, {
  passive: (props.open === undefined) as false,
  defaultValue: props.defaultOpen,
}) as Ref<boolean>;

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "class",
    "open",
    "defaultOpen",
    "side",
    "align",
    "sideOffset",
    "alignOffset",
    "to",
    "disablePortal",
  ),
);

provide(ACTION_BAR_KEY, {
  orientation: toRef(() => props.orientation),
  close: () => (open.value = false),
});

// The server has no element to move the bar to.
const mounted = useMounted();
const bar = useTemplateRef("bar");

useEventListener("keydown", (event: KeyboardEvent) => {
  if (!open.value || event.key !== "Escape" || event.defaultPrevented) return;
  // A menu or dialog above the bar takes Escape first.
  const layer = (event.target as Element).closest?.(
    '[role="menu"], [role="listbox"], [role="dialog"], [role="alertdialog"]',
  );
  if (layer && !layer.contains(unrefElement(bar) ?? null)) return;
  emit("escapeKeyDown", event);
  if (!event.defaultPrevented) open.value = false;
});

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
  <Teleport v-if="mounted" :to="props.to" :disabled="props.disablePortal">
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
