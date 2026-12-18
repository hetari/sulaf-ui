<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { injectKeyValueContext } from "./context";
import type { KeyValueListProps } from "./types";
import { useRowMotion } from "./useRowMotion";

const props = withDefaults(defineProps<KeyValueListProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { pairs, disableAnimation } = injectKeyValueContext();
// Not used with `asChild`: the rows then sit inside your own element, out of reach of the group.
const { enter, leave } = useRowMotion(disableAnimation);
</script>

<template>
  <Primitive
    v-bind="forwarded"
    role="list"
    data-slot="key-value-list"
    :class="cn('flex flex-col gap-2', props.class)"
  >
    <slot v-if="asChild" :pairs="pairs" />
    <TransitionGroup v-else name="key-value" :css="false" @enter="enter" @leave="leave">
      <slot :pairs="pairs" />
    </TransitionGroup>
  </Primitive>
</template>
