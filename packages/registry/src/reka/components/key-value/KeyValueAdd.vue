<script setup lang="ts">
import { PlusIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { injectKeyValueContext } from "./context";
import type { KeyValueButtonProps } from "./types";

const props = withDefaults(defineProps<KeyValueButtonProps>(), {
  variant: "outline",
  size: "sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = injectKeyValueContext();
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="key-value-add"
    :class="props.class"
    :disabled="!context.canAdd.value"
    @click="context.add()"
  >
    <slot><PlusIcon aria-hidden="true" />Add pair</slot>
  </Button>
</template>
