<script setup lang="ts">
import { XIcon } from "@lucide/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";

import { injectKeyValueContext, injectKeyValueItemContext } from "./context";
import type { KeyValueButtonProps } from "./types";

const props = withDefaults(defineProps<KeyValueButtonProps>(), {
  variant: "ghost",
  size: "icon-sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class"));

const context = injectKeyValueContext();
const item = injectKeyValueItemContext();
</script>

<template>
  <Button
    v-bind="forwarded"
    type="button"
    data-slot="key-value-remove"
    :class="cn('mt-0.5', props.class)"
    :disabled="!context.canRemove.value"
    :aria-label="`Remove pair ${item.index.value + 1}`"
    @click="context.remove(item.pair.value.id)"
  >
    <slot><XIcon aria-hidden="true" /></slot>
  </Button>
</template>
