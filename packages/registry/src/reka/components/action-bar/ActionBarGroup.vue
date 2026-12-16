<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive } from "reka-ui";

import type { ActionBarGroupProps } from "./types";
import { useActionBar } from "./useActionBar";

const props = defineProps<ActionBarGroupProps>();
const forwarded = reactiveOmit(props, "class");
const { orientation } = useActionBar();
</script>

<template>
  <Primitive
    v-bind="forwarded"
    role="group"
    data-slot="action-bar-group"
    :data-orientation="orientation"
    :class="
      cn(
        'flex gap-2',
        orientation === 'vertical' ? 'flex-col items-stretch' : 'flex-wrap items-center',
        props.class,
      )
    "
  >
    <slot />
  </Primitive>
</template>
