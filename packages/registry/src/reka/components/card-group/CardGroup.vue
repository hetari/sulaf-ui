<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, useVModel } from "@vueuse/core";
import { Primitive, useForwardExpose, useForwardProps } from "reka-ui";
import { reactive, ref, toRef } from "vue";

import CardGroupItems from "./CardGroupItems";
import { provideCardGroupContext } from "./context";
import type { CardGroupProps } from "./types";

const props = withDefaults(defineProps<CardGroupProps>(), {
  variant: "isometric",
  active: undefined,
  selectable: true,
  gap: 20,
  expandedGap: 56,
  tilt: 55,
  rotate: -45,
  expanded: false,
  expandOnHover: true,
  disableAnimation: false,
  as: "div",
});
const emit = defineEmits<{
  /** A card was brought to the top. The value is the index of that child. */
  "update:active": [value: number];
}>();
defineSlots<{
  /** The cards. Each child is one layer, and the last one is on top. */
  default?: () => unknown;
}>();

const forwarded = useForwardProps(
  reactiveOmit(
    props,
    "variant",
    "active",
    "selectable",
    "gap",
    "expandedGap",
    "tilt",
    "rotate",
    "expanded",
    "expandOnHover",
    "disableAnimation",
    "class",
  ),
);
const { forwardRef } = useForwardExpose();

const active = useVModel(props, "active", emit, { passive: true });
const instant = ref<number>();

const context = reactive({
  variant: toRef(props, "variant"),
  active,
  selectable: toRef(props, "selectable"),
  instant,
  select: (index: number, byKeyboard = false) => {
    instant.value = byKeyboard ? index : undefined;
    active.value = index;
  },
  expanded: toRef(props, "expanded"),
  expandOnHover: toRef(props, "expandOnHover"),
  disableAnimation: toRef(props, "disableAnimation"),
});
provideCardGroupContext(context);
</script>

<template>
  <Primitive
    :ref="forwardRef"
    v-bind="forwarded"
    data-slot="card-group"
    :data-variant="variant"
    :data-state="expanded ? 'expanded' : 'collapsed'"
    :class="
      cn(
        'group/card-group grid grid-cols-[minmax(0,20rem)] justify-center px-8 py-24',
        // A fan swings far to the sides, so its cards are narrower.
        variant === 'fan' && 'grid-cols-[minmax(0,12rem)]',
        props.class,
      )
    "
    :style="{
      '--gap': gap,
      '--expanded-gap': expandedGap,
      '--tilt': `${tilt}deg`,
      '--rotate': `${rotate}deg`,
    }"
  >
    <CardGroupItems><slot /></CardGroupItems>
  </Primitive>
</template>
