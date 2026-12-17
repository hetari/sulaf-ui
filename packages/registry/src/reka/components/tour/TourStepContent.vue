<script setup lang="ts">
import {
  arrow,
  autoUpdate,
  flip,
  hide,
  limitShift,
  offset,
  shift,
  useFloating,
} from "@floating-ui/vue";
import type { Middleware, Placement } from "@floating-ui/vue";
import { cn } from "@sulaf/ui/lib/utils";
import {
  isClient,
  onClickOutside,
  onKeyStroke,
  useEventListener,
  useTimeoutFn,
} from "@vueuse/core";
import { FocusScope, useId } from "reka-ui";
import type { FocusOutsideEvent, PointerDownOutsideEvent } from "reka-ui";
import { computed, shallowRef, useTemplateRef } from "vue";
import type { CSSProperties } from "vue";

import { provideTourStepContext, useTourContext } from "./context";
import type { TourAlign, TourSide, TourStepProps } from "./types";

// The part of a step that is on screen. `TourStep` mounts it only while the step is current,
// so Floating UI and the listeners below exist for one step at a time, not for all of them.
defineOptions({ inheritAttrs: false });

const props = defineProps<TourStepProps & { index: number }>();

const root = useTourContext();

// A step with no element sits in the middle of the screen.
const centered = computed(() => !root.targetElement.value);

const floating = useTemplateRef<HTMLElement>("floating");
const arrowEl = shallowRef<HTMLElement | null>(null);

const side = computed<TourSide>(() => props.side ?? root.side.value);
const align = computed<TourAlign>(() => props.align ?? root.align.value);
const placement = computed<Placement>(() =>
  align.value === "center" ? side.value : `${side.value}-${align.value}`,
);

const middleware = computed(() => {
  const boundary = ([] as (Element | null | undefined)[])
    .concat(props.collisionBoundary)
    .filter((item): item is Element => Boolean(item));
  const detectOverflow = {
    padding: props.collisionPadding,
    ...(boundary.length && { boundary, altBoundary: true }),
  };

  return [
    offset({
      mainAxis: props.sideOffset ?? root.sideOffset.value,
      alignmentAxis: props.alignOffset ?? root.alignOffset.value,
    }),
    props.avoidCollisions &&
      shift({
        mainAxis: true,
        crossAxis: false,
        limiter: props.sticky === "partial" ? limitShift() : undefined,
        ...detectOverflow,
      }),
    props.avoidCollisions && flip(detectOverflow),
    arrowEl.value && arrow({ element: arrowEl.value, padding: props.arrowPadding }),
    props.hideWhenDetached && hide({ strategy: "referenceHidden", ...detectOverflow }),
  ].filter(Boolean) as Middleware[];
});

const {
  floatingStyles,
  placement: placed,
  middlewareData,
  isPositioned,
} = useFloating(root.targetElement, floating, {
  placement,
  middleware,
  strategy: "fixed",
  whileElementsMounted: autoUpdate,
});

const placedSide = computed(() => placed.value.split("-")[0] as TourSide);
const placedAlign = computed(() => (placed.value.split("-")[1] ?? "center") as TourAlign);
const isHidden = computed(
  () => props.hideWhenDetached && middlewareData.value.hide?.referenceHidden,
);

const style = computed<CSSProperties>(() => ({
  ...(centered.value
    ? { position: "fixed" as const, top: "50%", left: "50%", transform: "translate(-50%, -50%)" }
    : floatingStyles.value),
  // Hidden until the first position, so the step never flashes in the corner.
  opacity: !centered.value && !isPositioned.value ? 0 : undefined,
  visibility: isHidden.value ? ("hidden" as const) : undefined,
  pointerEvents: isHidden.value ? ("none" as const) : undefined,
}));

const titleId = useId(undefined, "tour-title");
const descriptionId = useId(undefined, "tour-description");
provideTourStepContext({
  index: computed(() => props.index),
  centered,
  titleId,
  descriptionId,
  arrowEl,
  side: placedSide,
  arrowX: computed(() => middlewareData.value.arrow?.x),
  arrowY: computed(() => middlewareData.value.arrow?.y),
  // The arrow hides when it cannot point at the middle of the target.
  hideArrow: computed(() => middlewareData.value.arrow?.centerOffset !== 0),
});

// Dismissal. A click or focus on the target belongs to the page, not outside the step.
const ignore = computed(() => [floating.value, root.targetElement.value]);

// The click that opened the step must not close it, so outside clicks count from the next tick.
const { isPending: starting } = useTimeoutFn(() => {}, 0);

onKeyStroke(
  "Escape",
  (event) => {
    root.contentHandlers.onEscapeKeyDown(event);
    if (!event.defaultPrevented) root.close();
  },
  { target: isClient ? document : undefined },
);

// The click that started the tour must not end it, so listening starts after it.
onClickOutside(
  floating,
  (originalEvent) => {
    if (starting.value) return;
    const event = new CustomEvent("tour.pointerDownOutside", {
      cancelable: true,
      detail: { originalEvent },
    }) as PointerDownOutsideEvent;
    root.contentHandlers.onPointerDownOutside(event);
    root.contentHandlers.onInteractOutside(event);
    if (!event.defaultPrevented) root.close();
  },
  { ignore: [root.targetElement], detectIframe: true },
);

useEventListener(isClient ? document : undefined, "focusin", (originalEvent: FocusEvent) => {
  const element = originalEvent.target;
  if (!(element instanceof Node) || ignore.value.some((item) => item?.contains(element))) return;
  const event = new CustomEvent("tour.focusOutside", {
    cancelable: true,
    detail: { originalEvent },
  }) as FocusOutsideEvent;
  root.contentHandlers.onFocusOutside(event);
  root.contentHandlers.onInteractOutside(event);
  if (!event.defaultPrevented) root.close();
});
</script>

<template>
  <Teleport :to="props.to ?? 'body'">
    <div ref="floating" class="z-[60]" :style="style">
      <FocusScope
        as-child
        loop
        :trapped="root.modal.value"
        @mount-auto-focus="root.contentHandlers.onOpenAutoFocus"
        @unmount-auto-focus="root.contentHandlers.onCloseAutoFocus"
      >
        <div
          v-bind="$attrs"
          role="dialog"
          data-slot="tour-step"
          data-state="open"
          :data-side="placedSide"
          :data-align="placedAlign"
          :aria-modal="root.modal.value || undefined"
          :aria-labelledby="titleId"
          :aria-describedby="descriptionId"
          :class="
            cn(
              'relative flex w-80 origin-center flex-col gap-4 rounded-lg border bg-popover p-2.5 text-popover-foreground shadow-md outline-none',
              'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
              'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2', // rtl-ok
              props.class,
            )
          "
        >
          <slot />
        </div>
      </FocusScope>
    </div>
  </Teleport>
</template>
