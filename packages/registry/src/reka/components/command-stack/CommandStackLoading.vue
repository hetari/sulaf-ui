<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit, tryOnScopeDispose } from "@vueuse/core";
import type { PrimitiveProps } from "reka-ui";
import { Primitive, useForwardProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import { injectCommandStackContext } from "./context";

const props = defineProps<PrimitiveProps & { class?: HTMLAttributes["class"] }>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));

// While this part is on screen, `CommandStackEmpty` stays hidden.
const { registerLoading } = injectCommandStackContext();
tryOnScopeDispose(registerLoading());
</script>

<template>
  <Primitive
    v-bind="forwarded"
    role="status"
    data-slot="command-stack-loading"
    :class="
      cn('text-muted-foreground flex items-center justify-center gap-1.5 py-6 text-sm', props.class)
    "
  >
    <slot>Loading...</slot>
  </Primitive>
</template>
