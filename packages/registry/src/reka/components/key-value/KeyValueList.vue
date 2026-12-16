<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import { injectKeyValueContext } from "./context";
import type { KeyValueListProps } from "./types";

const props = withDefaults(defineProps<KeyValueListProps>(), { as: "div" });
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const { pairs } = injectKeyValueContext();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    role="list"
    data-slot="key-value-list"
    :class="cn('flex flex-col gap-2', props.class)"
  >
    <slot :pairs="pairs" />
  </Primitive>
</template>
