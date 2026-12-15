<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { EditableArea, useForwardProps } from "reka-ui";

import type { EditableAreaProps } from "./types";

const props = defineProps<EditableAreaProps>();
const forwarded = useForwardProps(reactiveOmit(props, "class"));
</script>

<template>
  <EditableArea v-bind="forwarded" data-slot="editable-area" :class="cn('w-full', props.class)">
    <slot />
  </EditableArea>
</template>
