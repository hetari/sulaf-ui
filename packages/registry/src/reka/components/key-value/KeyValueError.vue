<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectKeyValueContext, injectKeyValueItemContext } from "./context";
import type { KeyValueErrorProps } from "./types";

const props = withDefaults(defineProps<KeyValueErrorProps>(), { as: "p" });
const forwarded = useForwardProps(reactiveOmit(props, "class", "field"));

const context = injectKeyValueContext();
const item = injectKeyValueItemContext();
const message = computed(() => item.errors.value[props.field]);
</script>

<template>
  <Primitive
    v-if="message"
    :id="item.errorIds[props.field]"
    v-bind="forwarded"
    role="alert"
    data-slot="key-value-error"
    :class="
      cn(
        'text-destructive basis-full text-xs',
        !context.disableAnimation.value && 'animate-in fade-in-0 duration-150 ease-out',
        props.class,
      )
    "
  >
    <slot :message="message">{{ message }}</slot>
  </Primitive>
</template>
