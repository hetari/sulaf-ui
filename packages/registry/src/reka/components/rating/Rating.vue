<script setup lang="ts">
import { StarIcon } from "@lucide/vue";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, usePreferredReducedMotion } from "@vueuse/core";
import { RatingItem, RatingItemIndicator, RatingRoot, useForwardPropsEmits } from "reka-ui";
import { nextTick } from "vue";

import { popRating } from "./motion";
import type { RatingEmits, RatingProps } from "./types";

const props = withDefaults(defineProps<RatingProps>(), {
  hoverable: true,
  // Reka's rating passes `false` to its radio group when this is absent, so the arrows would not wrap.
  loop: true,
  itemLabel: (value: number, length: number) => `${value} of ${length}`,
});
const emits = defineEmits<RatingEmits>();
defineSlots<{
  /** The icon at this position. A star by default. */
  icon?: (props: { item: number }) => unknown;
}>();

const forwarded = useForwardPropsEmits(
  reactiveOmit(props, "itemLabel", "disableAnimation", "class"),
  emits,
);

const reducedMotion = usePreferredReducedMotion();

async function onClick(event: MouseEvent, count: number) {
  // Arrow keys and Space click with no `detail`. Keyboard changes do not pop.
  if (!event.detail || props.disableAnimation || reducedMotion.value === "reduce") return;
  const step = event.currentTarget as HTMLElement;
  // The items are the first children of the root.
  const items = step.parentElement!.parentElement!.children;
  await nextTick();
  // A click that cleared the rating leaves the step empty.
  if (step.dataset.state === "active") popRating(Array.from(items).slice(0, count));
}
</script>

<template>
  <RatingRoot
    v-slot="{ items }"
    aria-label="Rating"
    v-bind="forwarded"
    data-slot="rating"
    :class="
      cn(
        'isolate flex w-fit items-center gap-1 text-3xl text-primary data-disabled:opacity-50',
        props.class,
      )
    "
  >
    <RatingItem
      v-for="item in items"
      :key="item"
      v-slot="{ steps }"
      :item="item"
      as="span"
      data-slot="rating-item"
      class="relative inline-flex size-[1em] [&_svg]:size-[1em]"
    >
      <span aria-hidden="true" class="inline-flex text-muted-foreground">
        <slot name="icon" :item="item"><StarIcon /></slot>
      </span>

      <RatingItemIndicator
        v-for="step in steps"
        :key="step"
        :step="step"
        :aria-label="itemLabel(step, items.length)"
        data-slot="rating-step"
        class="group/step absolute inset-y-0 inset-s-0 z-(--reka-rating-item-step-z-index) flex w-(--reka-rating-item-step-width) cursor-pointer overflow-hidden rounded-sm opacity-(--reka-rating-item-step-opacity) outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed"
        @click="onClick($event, item)"
      >
        <span
          aria-hidden="true"
          :class="
            cn(
              'inline-flex size-[1em] shrink-0 opacity-0 group-data-[state=active]/step:opacity-100 [&_svg]:fill-current',
              !disableAnimation &&
                'motion-safe:scale-75 motion-safe:transition-[opacity,scale] motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-data-[state=active]/step:scale-100',
            )
          "
        >
          <slot name="icon" :item="item"><StarIcon /></slot>
        </span>
      </RatingItemIndicator>
    </RatingItem>
  </RatingRoot>
</template>
