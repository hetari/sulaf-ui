<script setup lang="ts">
import { Popover, PopoverAnchor, PopoverContent } from "@sulaf/ui/components/ui/popover";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnMounted, tryOnScopeDispose, useElementSize } from "@vueuse/core";
import { useForwardProps, useId } from "reka-ui";
import { computed, getCurrentInstance, useTemplateRef, watch } from "vue";

import { provideTourStepContext, useTourContext } from "./context";
import type { TourStepEmits, TourStepProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<TourStepProps>(), { avoidCollisions: true });
const emit = defineEmits<TourStepEmits>();
const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "class",
    "target",
    "required",
    "side",
    "sideOffset",
    "align",
    "alignOffset",
    "avoidCollisions",
  ),
);

const root = useTourContext();

const instance = getCurrentInstance();
const step = {
  target: () => props.target,
  required: () => props.required,
  node: () => instance?.proxy?.$el as Node | undefined,
};
tryOnScopeDispose(root.registerStep(step));

const index = computed(() => root.steps.value.indexOf(step));
const isCurrent = computed(() => index.value === root.value.value);
const active = computed(() => isCurrent.value && root.open.value);

watch(active, (now) => (now ? emit("enter") : emit("leave")));
tryOnMounted(() => {
  if (active.value) emit("enter");
  // After the check, so a step that the sort makes current enters once, through the watch.
  root.sortSteps();
});

// A step with no element sits in the middle of the screen.
const centered = computed(() => !root.targetElement.value);
const body = useTemplateRef<HTMLElement>("body");
const { height } = useElementSize(() => body.value?.parentElement);
const reference = computed(
  () =>
    root.targetElement.value ?? {
      getBoundingClientRect: () =>
        DOMRect.fromRect({ x: window.innerWidth / 2, y: window.innerHeight / 2 }),
    },
);

const titleId = useId(undefined, "tour-title");
const descriptionId = useId(undefined, "tour-description");
provideTourStepContext({ index, centered, titleId, descriptionId });

const placement = computed(() =>
  centered.value
    ? {
        side: "bottom" as const,
        align: "center" as const,
        sideOffset: -height.value / 2,
        alignOffset: 0,
      }
    : {
        side: props.side ?? root.side.value,
        align: props.align ?? root.align.value,
        sideOffset: props.sideOffset ?? root.sideOffset.value,
        alignOffset: props.alignOffset ?? root.alignOffset.value,
      },
);
</script>

<template>
  <Popover
    v-if="isCurrent"
    :open="root.open.value"
    :modal="root.modal.value"
    @update:open="(open) => !open && root.close()"
  >
    <PopoverAnchor :reference="reference" />
    <PopoverContent
      data-slot="tour-step"
      v-bind="{ ...$attrs, ...forwarded, ...placement }"
      :avoid-collisions="!centered && props.avoidCollisions"
      :aria-labelledby="titleId"
      :aria-describedby="descriptionId"
      :class="cn('relative flex w-80 flex-col gap-3', props.class)"
      @escape-key-down="root.contentHandlers.onEscapeKeyDown"
      @pointer-down-outside="root.contentHandlers.onPointerDownOutside"
      @focus-outside="root.contentHandlers.onFocusOutside"
      @interact-outside="root.contentHandlers.onInteractOutside"
      @open-auto-focus="root.contentHandlers.onOpenAutoFocus"
      @close-auto-focus="root.contentHandlers.onCloseAutoFocus"
    >
      <div ref="body" class="contents">
        <slot :index="index" :total="root.total.value" />
      </div>
    </PopoverContent>
  </Popover>
</template>
