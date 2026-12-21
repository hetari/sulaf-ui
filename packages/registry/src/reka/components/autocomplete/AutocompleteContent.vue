<script setup lang="ts">
import { ComboboxList } from "@sulaf/ui/components/ui/combobox";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import {
  type ComboboxContentEmits,
  type ComboboxContentProps,
  useForwardPropsEmits,
} from "reka-ui";
import type { HTMLAttributes } from "vue";
import { useTemplateRef } from "vue";

import { useAutocompleteContext } from "./context";
import { useSmoothHeight } from "./motion";

// `sticky` is left out: with it, `vue-tsc` in a Nuxt app types the component's props as `never`.
const props = withDefaults(
  defineProps<Omit<ComboboxContentProps, "sticky"> & { class?: HTMLAttributes["class"] }>(),
  {
    position: "popper",
    align: "start",
    sideOffset: 8,
  },
);
const emits = defineEmits<ComboboxContentEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);

const { disableAnimation, ignoreFilter } = useAutocompleteContext();

// Only when the server filters: a client-side filter changes the height on each key press.
const outer = useTemplateRef("outer");
const inner = useTemplateRef("inner");
useSmoothHeight(
  inner,
  () => outer.value,
  () => !disableAnimation.value && ignoreFilter.value,
);
</script>

<template>
  <ComboboxList
    v-bind="forwarded"
    data-slot="autocomplete-content"
    :class="
      cn(
        'w-(--reka-combobox-trigger-width) data-[state=closed]:pointer-events-none',
        disableAnimation
          ? 'animate-none!'
          : [
              'animation-duration-180 data-[state=closed]:animation-duration-130 ease-[cubic-bezier(0.16,1,0.3,1)]',
              // The list goes back toward the input, the way it came.
              'data-[side=bottom]:slide-out-to-top-2 data-[side=left]:slide-out-to-right-2 data-[side=right]:slide-out-to-left-2 data-[side=top]:slide-out-to-bottom-2' /* rtl-ok: follows the physical side */,
              'motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-enter-translate-x:0]! motion-reduce:[--tw-enter-translate-y:0]!',
              'motion-reduce:[--tw-exit-scale:1]! motion-reduce:[--tw-exit-translate-x:0]! motion-reduce:[--tw-exit-translate-y:0]!',
            ],
        props.class,
      )
    "
  >
    <div ref="outer" class="overflow-clip">
      <div ref="inner" class="flow-root">
        <slot />
      </div>
    </div>
  </ComboboxList>
</template>
