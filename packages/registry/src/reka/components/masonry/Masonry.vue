<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { unrefElement } from "@vueuse/core";
import { Primitive } from "reka-ui";
import { computed, useTemplateRef } from "vue";

import { provideMasonryContext } from "./context";
import MasonryViewport from "./MasonryViewport";
import type { MasonryProps } from "./types";
import { useMasonry } from "./useMasonry";

const props = withDefaults(defineProps<MasonryProps>(), {
  columnWidth: 200,
  gap: 0,
  linear: false,
  itemHeight: 300,
  overscan: 2,
  disableAnimation: false,
  columnCount: undefined,
  maxColumnCount: undefined,
  defaultWidth: undefined,
});
defineSlots<{
  /** The `MasonryItem` parts. They must be direct children. */
  default?: () => unknown;
  /** What the server renders. The items replace it when the page loads. */
  fallback?: () => unknown;
}>();

const primitive = useTemplateRef("primitive");
const root = computed(() => unrefElement(primitive) as HTMLElement | undefined);

provideMasonryContext(useMasonry(props, root));
</script>

<template>
  <Primitive
    ref="primitive"
    :as="as"
    data-slot="masonry"
    :class="cn('relative size-full', props.class)"
  >
    <MasonryViewport>
      <slot />
      <template v-if="$slots.fallback" #fallback>
        <slot name="fallback" />
      </template>
    </MasonryViewport>
  </Primitive>
</template>
